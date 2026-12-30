import type { Metadata, Viewport } from "next";
import Landing from "@/components/landing/Landing";
import { archivo } from "@/lib/fonts";
import { BRING_IN, DEFINITION, QUESTIONS, TURN_INTO_BOOKINGS } from "@/lib/landing";
import { SITE } from "@/lib/site";

const TITLE = "Digital Marketing Agency in Malaysia | Blueprint";
const DESCRIPTION =
  "Blueprint is a digital marketing agency in Malaysia: SEO, Google Ads and Meta Ads, plus the website, booking and WhatsApp systems that turn enquiries into bookings.";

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

/**
 * Who Blueprint is, in the form search engines and AI tools read. Only facts
 * that are on the page or in lib/site.ts. No address, because none has been
 * supplied, which is also why this is an Organization and not a LocalBusiness.
 * No ratings and no results: neither belongs in markup.
 */
const org = `${SITE.url}/#organization`;
const STRUCTURED = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": org,
      name: SITE.name,
      legalName: SITE.legalName,
      identifier: {
        "@type": "PropertyValue",
        name: "Company registration number",
        value: SITE.registration,
      },
      url: SITE.url,
      logo: `${SITE.url}/landing/blueprint-logo.png`,
      description: `${DEFINITION} It also builds websites, booking systems, WhatsApp automation and custom software.`,
      areaServed: ["Malaysia", "Singapore"].map((name) => ({ "@type": "Country", name })),
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: `+${SITE.whatsappNumber}`,
        url: `https://wa.me/${SITE.whatsappNumber}`,
      },
      makesOffer: [...BRING_IN, ...TURN_INTO_BOOKINGS].map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.line, url: `${SITE.url}${s.href}` },
      })),
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      inLanguage: "en-MY",
      publisher: { "@id": org },
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE.url}/#faq`,
      mainEntity: QUESTIONS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <div className={archivo.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED).replace(/</g, "\\u003c") }}
      />
      <Landing />
    </div>
  );
}
