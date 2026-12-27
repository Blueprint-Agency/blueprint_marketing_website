import { standalone } from "@/lib/standalone";

/**
 * /studio: an internal production desk for a video series. Not a page of the
 * site, so it is noindexed and left out of the sitemap.
 */
export const dynamic = "force-static";

export const GET = () => standalone("studio/studio.html");
