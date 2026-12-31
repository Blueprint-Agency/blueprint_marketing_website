import type { Metadata, Viewport } from "next";
import SeoLanding from "@/components/landing/SeoLanding";
import { archivo } from "@/lib/fonts";
import { SEO_DEFINITION, SEO_QUESTIONS } from "@/lib/seo-page";
import { SITE } from "@/lib/site";

/* "seo malaysia" is searched about 2,400 times a month here and "seo agency
   malaysia" about 1,300 (Ubersuggest, December 2026), so the title carries both. */
const PATH = "/seo-for-local-businesses";
const TITLE = "SEO Agency in Malaysia: Google and AI Search | Blueprint";
const DESCRIPTION =
  "Blueprint is an SEO agency in Malaysia. We get your business found on Google and in AI answers, and track each enquiry through to the sale. Free website audit.";

/* A page that writes its own openGraph loses the site's share image, so name it. */
const IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Blueprint. We turn traffic into revenue for Malaysian businesses. Digital marketing agency in Malaysia.",
};

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: {
    type: "website",
    locale: "en_MY",
    url: PATH,
    siteName: "Blueprint",
    title: TITLE,
    description: DESCRIPTION,
    images: [IMAGE],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: [IMAGE] },
};

export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

const url = `${SITE.url}${PATH}`;
const STRUCTURED = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Service",
      "@id": `${url}#service`,
      name: "SEO",
      serviceType: "Search engine optimisation",
      description: `${SEO_DEFINITION} It gets businesses found on Google and in AI answers.`,
      url,
      areaServed: ["Malaysia", "Singapore"].map((name) => ({ "@type": "Country", name })),
      provider: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        ["Home", SITE.url],
        ["Services", `${SITE.url}/services`],
        ["Google SEO", url],
      ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
    },
    {
      "@type": "FAQPage",
      "@id": `${url}#faq`,
      mainEntity: SEO_QUESTIONS.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

export default function SeoPage() {
  return (
    <div className={archivo.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED).replace(/</g, "\\u003c") }}
      />
      <SeoLanding />
    </div>
  );
}
