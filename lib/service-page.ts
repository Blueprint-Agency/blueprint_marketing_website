import type { Metadata } from "next";
import { SITE } from "./site";

/** What every service page tells Google and AI tools about itself. The words on
    each page live in that page's own file under app/ (Google SEO: lib/seo-page.ts). */
export type Question = { q: string; a: string; more?: [string, string] };
export type ServicePage = {
  path: string;
  /** In the breadcrumb and the structured data. */
  name: string;
  type: string;
  title: string;
  description: string;
  /** One sentence: what it is. Repeated in the hero, the first answer and here. */
  definition: string;
  questions: Question[];
};

/* A page that writes its own openGraph loses the site's share image, so name it. */
const IMAGE = {
  url: "/opengraph-image.jpg",
  width: 1200,
  height: 630,
  alt: "Blueprint. We turn traffic into revenue for Malaysian businesses. Digital marketing agency in Malaysia.",
};

export function serviceMetadata({ path, title, description }: ServicePage): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "en_MY",
      url: path,
      siteName: "Blueprint",
      title,
      description,
      images: [IMAGE],
    },
    twitter: { card: "summary_large_image", title, description, images: [IMAGE] },
  };
}

export function structured(page: ServicePage) {
  const url = `${SITE.url}${page.path}`;
  const top = page.path === "/services";
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: page.name,
        serviceType: page.type,
        description: page.definition,
        url,
        areaServed: ["Malaysia", "Singapore"].map((name) => ({ "@type": "Country", name })),
        provider: { "@type": "Organization", "@id": `${SITE.url}/#organization`, name: SITE.name, url: SITE.url },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          ["Home", SITE.url],
          ["Services", `${SITE.url}/services`],
          ...(top ? [] : [[page.name, url]]),
        ].map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: page.questions.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
