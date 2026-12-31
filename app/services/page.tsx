import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import Finder, { type Problem } from "@/components/landing/Finder";
import Headline from "@/components/landing/Headline";
import Quiz from "@/components/v2/Diagnostic";
import { Close, Hero, Page, Points, Questions } from "@/components/landing/Service";
import { Chat, Rows } from "@/components/landing/Shell";
import { TOGETHER } from "@/lib/home";
import { BRING_IN, DEFINITION, SPENT_AND_BACK, TURN_INTO_BOOKINGS, WALL, WHO } from "@/lib/landing";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { serviceHref } from "@/lib/services";
import { SITE, WA } from "@/lib/site";

/**
 * Every service on one page, and the quiz that says which to start with
 * (lib/diagnostic.ts). Clients appear only in the logo strip the home page also
 * shows: naming who bought what here would give away who is behind the results.
 */

/* "digital marketing agency malaysia" 720 searches a month belongs to the home
   page; "digital marketing services malaysia" 110 to this one (Ubersuggest,
   December 2026). */
const PAGE: ServicePage = {
  path: "/services",
  name: "Digital marketing services",
  type: "Digital marketing",
  title: "Digital Marketing Services in Malaysia | Blueprint",
  description:
    "SEO, Google Ads, Meta Ads, video and web design, with booking, WhatsApp and CRM systems. Take a 7-question quiz to find where to start.",
  definition: DEFINITION,
  questions: [
    {
      q: "What services does Blueprint offer?",
      a: `${DEFINITION} We run SEO, Google Ads and Meta Ads, produce videos, and build websites, booking systems, WhatsApp automation and custom software.`,
    },
    {
      q: "Can I hire you for just one service?",
      a: "Yes. Many clients start with SEO or WhatsApp automation and add more later.",
    },
    {
      q: "How much do your services cost?",
      a: "It depends on the work and your ad budget. Tell us about your business and we will send a quote. If we are not right for your budget, we will say so.",
    },
    {
      q: "How soon will I see results?",
      a: "Google Ads and WhatsApp automation work soon after we switch them on. SEO takes months.",
    },
    {
      q: "Do you only work with big companies?",
      a: "No. Our clients are owner-run companies in Malaysia and Singapore.",
    },
    {
      q: "Do you publish an average result?",
      a: "No. Every business is different, so we show actual client figures.",
      more: ["See results", "/#results"],
    },
    {
      q: "What happens after I message you?",
      a: "We ask what your business does and where customers drop off. Then we tell you what we would look at first.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

const all = [...BRING_IN, ...TURN_INTO_BOOKINGS];
const start = (id: string): [string, string, string] => {
  const s = all.find((x) => x.id === id)!;
  return [s.name, s.line, s.href];
};
const PROBLEMS: Problem[] = [
  {
    says: "Not enough people find us",
    why: "Start where people are already searching.",
    start: [start("seo"), start("sem")],
  },
  {
    says: "Visitors leave without asking",
    why: "Fix the page before you pay for more visitors.",
    start: [start("web-design"), start("video")],
  },
  {
    says: "We reply too slowly",
    why: "Let customers get an answer and a time straight away.",
    start: [start("whatsapp"), start("booking")],
  },
  {
    says: "Enquiries go quiet",
    why: "Keep every enquiry in one place, with a follow-up.",
    start: [start("custom"), start("whatsapp")],
  },
  {
    says: "Admin takes all our time",
    why: "Hand the repeated work to a system.",
    start: [start("custom"), start("booking")],
  },
];

const rm = (n: number) => `RM${n.toLocaleString("en-MY")}`;
const [CENTRE, CLINIC] = SPENT_AND_BACK;
const PROOF = [
  [rm(CENTRE.back), `in 6 months from ${rm(CENTRE.spent)} of Meta Ads`, CENTRE.who, serviceHref("meta"), "See Meta Ads"],
  [rm(CLINIC.back), `in 14 months from ${rm(CLINIC.spent)} of Google Ads`, CLINIC.who, serviceHref("sem"), "See Google Ads"],
  [`${TOGETHER.to} a day`, `Google visits, up from about ${TOGETHER.from}`, "Four clients combined", serviceHref("seo"), "See Google SEO"],
];

export default function ServicesPage() {
  return (
    <Page page={PAGE}>
      <Hero
        headline={<Headline before="Marketing and systems that turn" from="strangers" between="into" to="customers" />}
        lead={`${DEFINITION} Choose one service, or let us run everything.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.general}>
              WhatsApp us
            </Chat>
            <a className="hp-ghost" href="#fix">
              Take the 7-question quiz
            </a>
          </>
        }
      >
        <Finder problems={PROBLEMS} />
      </Hero>

      <section id="services" className="hp-white">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">Our services</h2>
          <div className="hp-services">
            <div>
              <h3 className="hp-h3">Marketing</h3>
              <Rows items={BRING_IN} />
            </div>
            <div className="hp-panel">
              <h3 className="hp-h3">Systems</h3>
              <Rows items={TURN_INTO_BOOKINGS} />
            </div>
          </div>
        </div>
      </section>

      <section id="results" className="hp-night">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 hp-solo">Client results</h2>
          <ul className="sp-proof">
            {PROOF.map(([figure, line, who, href, more]) => (
              <li key={who}>
                <h3 className="soft">{who}</h3>
                <p className="hp-money">{figure}</p>
                <p className="soft">{line}</p>
                <Link href={href}>{more}</Link>
              </li>
            ))}
          </ul>
          <p className="hp-small">Client names withheld. Results vary by business.</p>
        </div>
      </section>

      <section id="fix" className="hp-pale">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2 blue">Find where you lose customers</h2>
            <p>Seven questions, under a minute. You get what to fix first, whether you hire us or not.</p>
          </div>
          <Quiz />
        </div>
      </section>

      <section id="who" className="hp-wrap hp-band">
        <h2 className="hp-h2 blue hp-solo">Who we help</h2>
        <Points across={4} items={WHO.map(([name, line]): [string, string] => [name, line])} />
      </section>

      <section aria-labelledby="h-logos" className="hp-wrap hp-logos">
        <h2 id="h-logos">Our clients</h2>
        <ul>
          {WALL.map((b) => (
            <li key={b.slug}>
              <Image src={b.logo!} alt={b.name} width={480} height={160} sizes="180px" />
            </li>
          ))}
        </ul>
      </section>

      <section className="hp-white">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">How we work with you</h2>
          <Points
            items={[
              ["We show real figures", "The results on this site are our clients’ own figures."],
              ["We build what we recommend", "The team that advises you also does the work."],
              ["We fix the cheapest problem first", "Often it is a page or a follow-up step you already have."],
            ]}
          />
        </div>
      </section>

      <Questions title="Common questions" items={PAGE.questions} href={WA.general} />

      <Close title="Tell us about your business">
        <div className="hp-actions">
          <Chat className="hp-wa" href={WA.general}>
            WhatsApp us
          </Chat>
          <Chat className="hp-number" href={WA.general}>
            {SITE.whatsappDisplay}
          </Chat>
        </div>
      </Close>
    </Page>
  );
}
