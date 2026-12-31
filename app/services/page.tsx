import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import Kept from "@/components/landing/Kept";
import { Close, Page, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import Quiz from "@/components/v2/Diagnostic";
import ProcessLoop from "@/components/v2/ProcessLoop";
import ServiceTabs from "@/components/v2/ServiceTabs";
import { DEFINITION, WALL } from "@/lib/landing";
import { SEGMENTS } from "@/lib/segments";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { FAQ, SERVICES, WHY } from "@/lib/services";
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
  questions: FAQ.map((f) => ({ q: f.q, a: f.a.join(" ") })),
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = {
  themeColor: "#EEF1F3",
  colorScheme: "light",
};

const STEPS = [
  [
    "Audit",
    "We look at what you have and find where the customers are actually going missing. Usually it is not where you think.",
  ],
  [
    "Architect",
    "We plan the marketing and the systems together, as one thing, because separately they leak.",
  ],
  [
    "Build",
    "We build it: the pages, the campaigns, the booking, the automation, the follow up.",
  ],
  [
    "Scale",
    "Once it works, we spend more where it works and cut what does not.",
  ],
] as const;

const attract = SERVICES.filter((s) => s.group === "attract");
const build = SERVICES.filter((s) => s.group === "build");

export default function ServicesPage() {
  return (
    <Page page={PAGE}>
      <Kept id="services">
        <h1 className="hp-h1">We get local businesses more customers</h1>
        <p className="prose kept-lead">
          What we can help you with. No buzzwords, and nothing on this list that
          we do not actually build. Start with one, or let us run the whole
          thing.
        </p>

        <ServiceTabs
          groupId="attract"
          eyebrow="Bringing people in"
          services={attract}
        />
        <ServiceTabs
          groupId="build"
          eyebrow="Keeping them once they arrive"
          services={build}
        />

        <p className="small svt-note">
          The screens beside each service are illustrations of the work, drawn
          here. They are not screenshots of a client account, and not a claimed
          result.
        </p>

        <div className="cta-row" style={{ marginTop: 30 }}>
          <Link className="btn btn-line" href="/services/video-production">
            Watch the films we make
          </Link>
          <Link className="btn btn-line" href="/services/web-design">
            See a website before and after
          </Link>
        </div>
      </Kept>

      <Kept ground="white" className="kept-strip">
        <div className="midcta-row">
          <div>
            <h2 className="hp-h3">Not sure which of these you need?</h2>
            <p className="kept-note">
              Tell us what your business does and where it feels like people are
              dropping off. We will tell you what we would look at first.
            </p>
          </div>
          <Chat className="hp-wa" href={WA.audit}>
            Ask us on WhatsApp
          </Chat>
        </div>
      </Kept>

      <section aria-labelledby="h-logos" className="hp-wrap hp-logos">
        <h2 id="h-logos">
          Trusted by clinics, product brands and studios across Malaysia and
          Singapore
        </h2>
        <ul>
          {WALL.map((b) => (
            <li key={b.slug}>
              <Image
                src={b.logo!}
                alt={b.name}
                width={480}
                height={160}
                sizes="180px"
              />
            </li>
          ))}
        </ul>
      </section>

      <Kept id="fix" ground="pale">
        <h2 className="hp-h2 blue">Where is your business losing customers?</h2>
        <p className="prose kept-lead">
          Seven questions, under a minute. At the end you get our honest reading
          of where the money is going, and the three moves we would make, in the
          order we would make them. Whether or not you ever hire us.
        </p>

        <Quiz />
      </Kept>

      <Kept id="who">
        <h2 className="hp-h2 blue">
          Find your business. We&rsquo;ve built this before
        </h2>
        <p className="prose kept-lead">
          The problem is never quite the same. A clinic loses people at 11pm; a
          solar company loses them three weeks into a decision. What we build
          depends on which one you are.
        </p>

        <div className="seg-grid">
          {SEGMENTS.map((s) => (
            <article className="seg" key={s.id}>
              <h3 className="h3">{s.title}</h3>
              <p className="small seg-who">{s.who}</p>
              <p className="seg-pain">{s.pain}</p>
              <ul className="seg-builds">
                {s.builds.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Kept>

      <Kept ground="night">
        <h2 className="hp-h2">Why Blueprint</h2>
        <div className="why">
          {WHY.map((w, i) => (
            <div className="why-item" key={w.title}>
              <span className="why-n mono" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="h3">{w.title}</h3>
                <p className="prose" style={{ marginTop: 8 }}>
                  {w.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Kept>

      <Kept ground="white">
        <div className="col">
          <h2 className="hp-h2 blue">How it runs</h2>
          <p className="prose kept-lead">
            Four stages, each one feeding the next. You are told what is
            happening at every stage, in plain words.
          </p>
        </div>
        <ProcessLoop steps={STEPS} />
      </Kept>

      <Questions
        title="Questions people actually ask"
        items={PAGE.questions}
        href={WA.general}
      />

      <Close
        title="Tell us where you’re losing customers"
        lead="One message. We will tell you what we would do about it, and whether we are the right people to do it."
      >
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
