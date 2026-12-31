import type { Viewport } from "next";
import AuditForm, { OrMessage } from "@/components/landing/AuditForm";
import Headline from "@/components/landing/Headline";
import { Close, Hero, Page, Points, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import SiteDemo, { type SiteExample } from "@/components/landing/SiteDemo";
import Sites from "@/components/landing/Sites";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { WA } from "@/lib/site";

/**
 * Web design. The proof is three rebuilds shown whole (lib/rebuilds.ts). There is
 * no figure for what they brought in, so the page does not suggest one.
 */

const DEFINITION = "Blueprint is a web design agency in Malaysia.";
/* "web design malaysia" and "website design malaysia" are each searched about
   3,600 times a month, more than any other service here (Ubersuggest, December 2026). */
const PAGE: ServicePage = {
  path: "/services/web-design",
  name: "Web Design",
  type: "Website design and development",
  title: "Web Design Malaysia: Websites That Bring Enquiries | Blueprint",
  description:
    "Blueprint is a web design agency in Malaysia. We design, write and build websites that get found on Google and bring in enquiries. See three rebuilds, before and after.",
  definition: DEFINITION,
  questions: [
    {
      q: "What does a web design agency do?",
      a: `It plans, designs and builds your website. ${DEFINITION} We also write the words, prepare the pages for Google and connect WhatsApp and booking.`,
    },
    {
      q: "How much does a website cost in Malaysia?",
      a: "It depends on the number of pages and what they need to do. We review your business first, then send a quote.",
    },
    {
      q: "Will I lose my Google rankings if I rebuild?",
      a: "We keep your page addresses where we can and redirect the ones that change, so Google can follow.",
      more: ["See Google SEO", "/seo-for-local-businesses"],
    },
    {
      q: "Do you write the content?",
      a: "Yes. We rewrite it when it needs work and keep it when it already does its job.",
    },
    {
      q: "Do you design logos too?",
      a: "Yes. We design the logo, colours and brand rules, so your website, ads and shop all match.",
    },
    {
      q: "What happens after the website is live?",
      a: "We can run the SEO and ads that send people to it. The same team does both.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

/** Examples. The page labels them as such. */
const EXAMPLES: SiteExample[] = [
  {
    kind: "clinic",
    url: "yourclinic.com.my",
    parts: ["Acne treatment in Bangsar", "Jalan Telawi. Open until 8pm", "Your doctors, with their registration numbers"],
  },
  {
    kind: "studio",
    url: "yourstudio.com.my",
    parts: ["Beginner Pilates in Subang", "SS15. First class at 7am", "Your instructors, with their certificates"],
  },
  {
    kind: "product brand",
    url: "yourbrand.com.my",
    parts: ["Cooker hoods for a 90cm hob", "Find your nearest showroom", "Airflow and noise for every model"],
  },
  {
    kind: "local service",
    url: "yourcompany.com.my",
    parts: ["Aircon service in Cheras", "Cheras, Ampang and Kajang", "Prices for every unit size"],
  },
];

export default function WebDesignPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="Web Design"
        headline={<Headline tone={1} before="Web design that turns" from="visitors" between="into" to="enquiries" />}
        lead={`${DEFINITION} We design, write and build websites that get found on Google and make it easy to contact you.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.rebuild}>
              WhatsApp us
            </Chat>
            <a className="hp-ghost" href="#contact">
              Get a free website audit
            </a>
          </>
        }
        claim={
          <>
            Three businesses, four full pages, <a href="#rebuilds">before and after</a>
          </>
        }
      >
        <SiteDemo examples={EXAMPLES} />
      </Hero>

      <section id="rebuilds" className="hp-night">
        <div className="hp-wrap hp-band">
          <Sites
            notes={{
              "persistence-chiropractic-home":
                "Chiropractic and physiotherapy clinic, Cheras. New words and design, with the location, hours and practitioners up front.",
              "vatti-malaysia-home": "Kitchen appliance brand. New design on the same page addresses and titles.",
              "vatti-malaysia-kitchen-hood": "Kitchen appliance brand. Airflow, pressure and noise shown for every model.",
              "kaiteki-home": "Skin and aesthetic clinic with nine branches. Organised by the concern a patient arrives with.",
            }}
          />
        </div>
      </section>

      <section className="hp-wrap hp-band">
        <h2 className="hp-h2 blue hp-solo">Three things every website needs</h2>
        <Points
          items={[
            ["To be found", "Pages built around what people search for, fast enough for Google and phones."],
            ["To be trusted", "Real photos, real people, prices and reviews, where visitors look for them."],
            ["To be easy to contact", "One clear next step on every page, usually WhatsApp or booking."],
          ]}
        />
      </section>

      <section className="hp-white">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">What our web design service covers</h2>
          <Points
            items={[
              ["Design", "Made for your business, for phones and computers."],
              ["Writing", "What you do, in plain words."],
              ["Google", "Page titles, structure and redirects, so you keep your rankings."],
              ["WhatsApp and booking", "Connected and tracked, so you know which page each enquiry came from."],
              ["Logo and brand", "Logo, colours and rules for your website, ads and shop."],
              ["Marketing", "The same team can run the SEO and ads that bring visitors in."],
            ]}
          />
        </div>
      </section>

      <Questions title="Web design questions" items={PAGE.questions} href={WA.rebuild} />

      <Close
        title="Get a free website audit"
        lead="We check how your website looks to Google, how it reads on a phone, and where visitors leave."
      >
        <AuditForm />
        <OrMessage href={WA.rebuild} />
      </Close>
    </Page>
  );
}
