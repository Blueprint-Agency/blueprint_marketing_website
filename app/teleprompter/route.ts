import { standalone } from "@/lib/standalone";

/**
 * /teleprompter: an internal tool, not a page of the site, so it is noindexed
 * and left out of the sitemap. /studio opens episodes in it.
 */
export const dynamic = "force-static";

export const GET = () => standalone("teleprompter/teleprompter.html");
