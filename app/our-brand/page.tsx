import type { Metadata, Viewport } from "next";
import Home from "@/components/home/Home";
import { archivo } from "@/lib/fonts";

/* The brand film, "From plan to skyline". It was the home page until the sales
   page took that address. See DESIGN.home.md. */

const TITLE = "Our brand: Thought through | Blueprint";
const DESCRIPTION =
  "How Blueprint thinks: we plan and build how a business is found, chosen and remembered, and we prove what we say.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/our-brand" },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "/our-brand",
    siteName: "Blueprint",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

export default function OurBrandPage() {
  return (
    <div className={archivo.variable}>
      <Home />
    </div>
  );
}
