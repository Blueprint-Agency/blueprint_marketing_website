import { createHash, timingSafeEqual } from "node:crypto";
import Anthropic from "@anthropic-ai/sdk";

/**
 * The AI assistant behind /studio.
 *
 * The episodes live in the browser, so the browser runs the tools: this route
 * only holds the API key, streams one model turn, and returns the finished
 * message. The page runs any tool calls and posts the conversation back.
 *
 * Off unless both variables are set. STUDIO_PASSCODE has no fallback on
 * purpose: this repository is public, and every message costs money.
 */
export const dynamic = "force-dynamic";

const str = { type: "string" as const };
const date = { type: "string" as const, description: "YYYY-MM-DD" };
const text = {
  title: str, dept: str, script: str, prompt: str, caption: str,
  scriptEn: str, promptEn: str, captionEn: str,
  hookResult: str, hookTime: str, hookWho: str, hookLevel: str,
  hookResultEn: str, hookTimeEn: str, hookWhoEn: str, hookLevelEn: str,
  hookP: str, hookA: str, hookS: str, hookE: str,
  hookPEn: str, hookAEn: str, hookSEn: str, hookEEn: str,
};

/* Inputs are left on the API's default buffering, which validates them before
   they reach the page, because the page writes them straight into the episodes. */
const TOOLS: Anthropic.Beta.BetaTool[] = [
  {
    name: "update_episode",
    description: "Change text fields or the posting date of one episode. Send only the fields that change, each with its complete new value. Saves at once; the person can undo.",
    input_schema: { type: "object", properties: { id: str, date, ...text, pase: { type: "string", enum: ["P", "A", "S", "E"] }, materials: str, notes: str, url: str }, required: ["id"] },
  },
  {
    name: "set_step",
    description: "Mark a production step of an episode done or not done.",
    input_schema: { type: "object", properties: { id: str, step: { type: "string", enum: ["script", "film", "screen", "edit", "cover", "post"] }, done: { type: "boolean" } }, required: ["id", "step", "done"] },
  },
  {
    name: "set_results",
    description: "Record numbers the person gives for an episode. Never estimate them.",
    input_schema: { type: "object", properties: { id: str, views: { type: "number" }, saves: { type: "number" }, shares: { type: "number" }, follows: { type: "number" }, leads: { type: "number" } }, required: ["id"] },
  },
  {
    name: "add_episode",
    description: "Add a new episode at the end of the series. Use only when the person asks to add it. Returns its id.",
    input_schema: { type: "object", properties: { date, ...text }, required: ["dept"] },
  },
  {
    name: "add_task",
    description: "Add a to-do item, with an optional due date.",
    input_schema: { type: "object", properties: { text: str, due: date }, required: ["text"] },
  },
  {
    name: "set_task_done",
    description: "Mark a to-do item done or not done, by id.",
    input_schema: { type: "object", properties: { id: str, done: { type: "boolean" } }, required: ["id", "done"] },
  },
];

const fail = (code: string, status: number) => Response.json({ code }, { status });
const digest = (s: string) => createHash("sha256").update(s).digest();

function codeOf(e: unknown): string {
  if (e instanceof Anthropic.RateLimitError) return "rate_limited";
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return "bad_key";
  if (e instanceof Anthropic.APIError && e.status === 413) return "prompt_too_large";
  if (e instanceof Anthropic.APIError && e.status === 529) return "rate_limited";
  return "failed";
}

export async function POST(req: Request) {
  const passcode = process.env.STUDIO_PASSCODE;
  if (!passcode || !process.env.ANTHROPIC_API_KEY) return fail("not_set_up", 503);

  /* The page percent-encodes it, because a header cannot carry Chinese. */
  const given = req.headers.get("x-studio-passcode") ?? "";
  if (!timingSafeEqual(digest(given), digest(encodeURIComponent(passcode)))) {
    await new Promise((r) => setTimeout(r, 1000));
    return fail("wrong_passcode", 401);
  }

  const raw = await req.text();
  if (raw.length > 1_500_000) return fail("prompt_too_large", 413);
  let body: { system?: unknown; messages?: unknown };
  try { body = JSON.parse(raw); } catch { return fail("failed", 400); }
  if (typeof body.system !== "string" || !Array.isArray(body.messages)) return fail("failed", 400);

  const stream = new Anthropic().beta.messages.stream(
    {
      model: "claude-opus-5-6",
      max_tokens: 32000,
      output_config: { effort: "medium" },
      cache_control: { type: "ephemeral" },
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      system: body.system,
      messages: body.messages as Anthropic.Beta.BetaMessageParam[],
      tools: TOOLS,
    },
    { signal: req.signal },
  );

  /* One JSON object per line: {text} as it is written, then {message} or {code}. */
  const enc = new TextEncoder();
  return new Response(
    new ReadableStream({
      async start(out) {
        const send = (o: unknown) => out.enqueue(enc.encode(JSON.stringify(o) + "\n"));
        try {
          stream.on("text", (t) => send({ text: t }));
          const m = await stream.finalMessage();
          send({ message: { content: m.content, stop_reason: m.stop_reason } });
        } catch (e) {
          if (!req.signal.aborted) {
            console.error("studio chat:", e instanceof Error ? e.message : e);
            send({ code: codeOf(e) });
          }
        }
        try { out.close(); } catch {}
      },
      cancel() { stream.abort(); },
    }),
    { headers: { "content-type": "application/x-ndjson; charset=utf-8", "cache-control": "no-store", "x-robots-tag": "noindex" } },
  );
}
