import type { Viewport } from "next";
import SeoLanding from "@/components/landing/SeoLanding";
import { SEO_PAGE } from "@/lib/seo-page";
import { serviceMetadata } from "@/lib/service-page";

export const metadata = serviceMetadata(SEO_PAGE);
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

export default SeoLanding;
