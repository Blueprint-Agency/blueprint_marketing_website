import { createHash, timingSafeEqual } from "node:crypto";

const digest = (s: string) => createHash("sha256").update(s).digest();

/**
 * The one passcode behind /studio: it opens the synced episodes and the AI
 * assistant. STUDIO_PASSCODE has no fallback on purpose, because this
 * repository is public. Returns an error code, or null when it matches.
 */
export async function passcodeError(req: Request): Promise<"not_set_up" | "wrong_passcode" | null> {
  const passcode = process.env.STUDIO_PASSCODE;
  if (!passcode) return "not_set_up";
  /* The page percent-encodes it, because a header cannot carry Chinese. */
  const given = req.headers.get("x-studio-passcode") ?? "";
  if (timingSafeEqual(digest(given), digest(encodeURIComponent(passcode)))) return null;
  await new Promise((r) => setTimeout(r, 1000));
  return "wrong_passcode";
}
