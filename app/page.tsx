import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import Home from "@/components/home/Home";

/* The width axis is the voice of the page: headlines are set wide. Loaded
   here rather than in the layout so no other page pays for it. */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const TITLE = "Blueprint | Digital marketing and business systems in Malaysia";
const DESCRIPTION =
  "Blueprint plans and builds how a business is found, chosen and remembered: Google SEO, Google Ads, Facebook Ads, websites, film, booking and WhatsApp systems.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: "/",
    siteName: "Blueprint",
    title: TITLE,
    description: DESCRIPTION,
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
};

export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

export default function HomePage() {
  return (
    <div className={archivo.variable}>
      <Home />
    </div>
  );
}
