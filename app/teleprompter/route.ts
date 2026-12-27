import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * /teleprompter: an internal tool, saved to an iPhone home screen. Not a page
 * of the site, so it is noindexed and left out of the sitemap.
 *
 * It is a route handler rather than a page so it skips the site's layout and
 * stylesheets, and rather than a rewrite in next.config.ts because
 * scripts/switch-site.mjs swaps that file and would take the tool offline.
 * The document is read once, at build time.
 */
export const dynamic = "force-static";

export async function GET() {
  const html = await readFile(
    path.join(process.cwd(), "app/teleprompter/teleprompter.html"),
    "utf8",
  );
  return new Response(html, {
    headers: {
      "content-type": "text/html; charset=utf-8",
      "x-robots-tag": "noindex, nofollow",
    },
  });
}
