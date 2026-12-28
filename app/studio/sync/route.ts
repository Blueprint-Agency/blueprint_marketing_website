import { randomUUID } from "node:crypto";
import { passcodeError } from "@/lib/studio";

/**
 * The shared copy of the Studio, so every device shows the same episodes.
 *
 * One document in Upstash Redis with a version. Devices do the merging
 * (public/studio/sync.js); this route only refuses a write that was not based
 * on the latest version, so two devices can never overwrite each other blindly.
 *
 * GET ?have=<v>       -> { v } when nothing changed, else { v, data }
 * PUT { v, data }     -> { v } with the new version, or 409 when v is stale
 */
export const dynamic = "force-dynamic";

const KEY = "studio";
const EMPTY = "0";
const MAX = 4_000_000; // Vercel refuses request bodies over 4.5 MB

/* The names differ by how the database was connected in Vercel. */
const url = () => process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
const token = () => process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;

async function redis<T>(...command: string[]): Promise<T> {
  const res = await fetch(url()!, {
    method: "POST",
    headers: { authorization: `Bearer ${token()}`, "content-type": "application/json" },
    body: JSON.stringify(command),
    cache: "no-store",
  });
  const out = (await res.json()) as { result: T; error?: string };
  if (!res.ok || out.error) throw new Error(out.error || `Redis answered ${res.status}`);
  return out.result;
}

/* Check and write in one step, so nothing can slip in between. */
const WRITE = `if (redis.call('HGET', KEYS[1], 'v') or '${EMPTY}') ~= ARGV[1] then return 0 end
redis.call('HSET', KEYS[1], 'v', ARGV[2], 'data', ARGV[3])
return 1`;

const reply = (body: unknown, status = 200) =>
  Response.json(body, { status, headers: { "cache-control": "no-store" } });

async function guarded(req: Request, run: () => Promise<Response>): Promise<Response> {
  const code = await passcodeError(req);
  if (code) return reply({ code }, code === "not_set_up" ? 503 : 401);
  if (!url() || !token()) return reply({ code: "not_set_up" }, 503);
  try {
    return await run();
  } catch (e) {
    console.error("studio sync:", e);
    return reply({ code: "failed" }, 502);
  }
}

export const GET = (req: Request) =>
  guarded(req, async () => {
    const have = new URL(req.url).searchParams.get("have");
    const now = (await redis<string | null>("HGET", KEY, "v")) ?? EMPTY;
    if (have === now) return reply({ v: now });
    const [v, data] = await redis<(string | null)[]>("HMGET", KEY, "v", "data");
    return reply({ v: v ?? EMPTY, data: data ? JSON.parse(data) : {} });
  });

export const PUT = (req: Request) =>
  guarded(req, async () => {
    const raw = await req.text();
    if (Buffer.byteLength(raw) > MAX) return reply({ code: "too_large" }, 413);
    let body: { v?: unknown; data?: { episodes?: unknown } };
    try { body = JSON.parse(raw); } catch { return reply({ code: "failed" }, 400); }
    if (typeof body?.v !== "string" || !body.data || typeof body.data.episodes !== "object") return reply({ code: "failed" }, 400);
    const v = randomUUID();
    const ok = await redis<number>("EVAL", WRITE, "1", KEY, body.v, v, JSON.stringify(body.data));
    return ok ? reply({ v }) : reply({ code: "stale" }, 409);
  });
