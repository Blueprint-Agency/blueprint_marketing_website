import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * Serves one of our internal tools (/studio, /teleprompter): a self-contained
 * HTML document that must not pick up the site's layout or stylesheets. Used by
 * route handlers rather than a rewrite in next.config.ts, because
 * scripts/switch-site.mjs swaps that file and would take the tools offline.
 * The routes are force-static, so the file is read once, at build time.
 */
export async function standalone(file: string): Promise<Response> {
  const html = await readFile(path.join(process.cwd(), "app", file), "utf8");
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}
