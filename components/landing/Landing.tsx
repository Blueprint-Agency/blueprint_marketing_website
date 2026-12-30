import Image from "next/image";
import Link from "next/link";
import MobileMenu from "@/components/v2/MobileMenu";
import { TOGETHER } from "@/lib/home";
import {
  BRING_IN,
  DOT,
  ENGINES,
  QUESTIONS,
  SPENT_AND_BACK,
  STEPS,
  TURN_INTO_BOOKINGS,
  WALL,
  WHO,
} from "@/lib/landing";
import { SITE, WA } from "@/lib/site";
import HeroDemo from "./HeroDemo";
import OldLinks from "./OldLinks";
import Rebuilds from "./Rebuilds";
import Reports from "./Reports";
import "./landing.css";

/**
 * The home page: it sells. The brand film that used to be here is /our-brand.
 * Design notes in DESIGN.landing.md, words and figures in lib/landing.ts.
 *
 * Every word is in the server's HTML. Only the hero example, the reports and
 * the rebuilds run in the browser, and those only choose what shows.
 */

const ringgit = (n: number) => `RM${n.toLocaleString("en-MY")}`;

function Chat({ href, className, children }: { href: string; className: string; children: React.ReactNode }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

/** Money as dots, 25 to a row. `rows` keeps two charts side by side in step. */
function Dots({ amount, colour, rows = 0 }: { amount: number; colour: string; rows?: number }) {
  const count = Math.round(amount / DOT);
  const full = Math.max(rows, Math.ceil(count / 25));
  return (
    <svg className="hp-dots" viewBox={`0 0 550 ${full * 22}`} aria-hidden="true">
      <g stroke={colour} strokeWidth="14" strokeLinecap="round" strokeDasharray="0 22" fill="none">
        {Array.from({ length: Math.ceil(count / 25) }, (_, i) => (
          <path key={i} d={`M11 ${11 + i * 22}H${(11 + 22 * (Math.min(25, count - i * 25) - 1) + 0.1).toFixed(1)}`} />
        ))}
      </g>
    </svg>
  );
}

function Rows({ items }: { items: typeof BRING_IN }) {
  return (
    <ul className="hp-rows">
      {items.map((s) => (
        <li key={s.id}>
          <Link href={s.href}>
            <span className="name">{s.name}</span>
            <span>{s.line}</span>
            <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
              <path d="M3 9h12M10 4l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Landing() {
  return (
    <div className="hp">
      <OldLinks />
      <header className="hp-bar">
        <div className="hp-wrap">
          <Link className="hp-name" href="/">
            Blueprint
          </Link>
          <nav aria-label="Main">
            <a href="#services">Services</a>
            <a href="#results">Results</a>
            <a href="#who">Who we help</a>
            <a href="#faq">FAQ</a>
            <Link href="/our-brand">Our brand</Link>
          </nav>
          <div className="hp-bar-end">
            <Chat className="hp-wa hp-compact" href={WA.general}>
              WhatsApp us
            </Chat>
            <MobileMenu />
          </div>
        </div>
      </header>

      <main id="main">
        <section id="top" className="hp-wrap hp-hero">
          <div>
            <h1>The digital marketing agency in&nbsp;Malaysia that turns clicks into&nbsp;bookings.</h1>
            <p className="hp-lead">
              Blueprint runs your SEO, Google Ads and Meta Ads to bring in customers from Google, AI answers and
              Facebook. Then we build the website, booking and WhatsApp system that gets them booked.
            </p>
            <div className="hp-actions">
              <Chat className="hp-wa" href={WA.general}>
                WhatsApp us
              </Chat>
              <Chat className="hp-ghost" href={WA.seoAudit}>
                Get a free website audit
              </Chat>
            </div>
            <p className="hp-claim">
              <strong>
                {ringgit(SPENT_AND_BACK[0].spent)} in Meta Ads. {ringgit(SPENT_AND_BACK[0].back)} in revenue.
              </strong>{" "}
              A confinement centre we work with was fully booked in 6 months. <a href="#results">See results</a>
            </p>
          </div>
          <HeroDemo />
        </section>

        <section aria-labelledby="h-logos" className="hp-wrap hp-logos">
          <h2 id="h-logos">The businesses that chose us</h2>
          <ul>
            {WALL.map((b) => (
              <li key={b.slug}>
                <Image src={b.logo!} alt={b.name} width={480} height={160} sizes="180px" />
              </li>
            ))}
          </ul>
        </section>

        <section id="results" className="hp-night">
          <div className="hp-wrap hp-band">
            <div className="hp-head">
              <h2 className="hp-h2">What clients spent. What came&nbsp;back.</h2>
              <p>
                We follow each enquiry through to the sale, so you see ringgit and not only clicks. Each dot is{" "}
                {ringgit(DOT)}.
              </p>
            </div>
            <div className="hp-two">
              {SPENT_AND_BACK.map((c) => (
                <article key={c.who}>
                  <h3 className="hp-h3">{c.who}</h3>
                  <p className="soft">{c.when}</p>
                  <p className="soft gap">Spent on {c.channel}</p>
                  <p className="hp-money">{ringgit(c.spent)}</p>
                  <Dots amount={c.spent} colour="#EE6A3C" rows={2} />
                  <p className="soft gap">Revenue that came back</p>
                  <p className="hp-money big">{ringgit(c.back)}</p>
                  <Dots amount={c.back} colour="#5C8DE8" />
                </article>
              ))}
            </div>
            <div className="hp-two hp-more">
              <article>
                <h3 className="hp-h3">Skin clinic</h3>
                <p className="soft">
                  One treatment on Google Ads, from July 2026. 134 enquiries led to 19 purchases worth{" "}
                  <strong>RM110,103</strong>.
                </p>
              </article>
              <article>
                <h3 className="hp-h3">Yoga studio in Singapore</h3>
                <p className="soft">
                  S$11,728 of Google Ads over 11 months brought 145 trial students and <strong>S$27,736</strong> in
                  revenue.
                </p>
              </article>
            </div>
            <p className="hp-small">
              Client names are withheld. Every business is different, so these are not a promise of what yours will do.
            </p>
          </div>
        </section>

        <section id="services" className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2 blue">
              Marketing brings them&nbsp;in. <br className="hp-br" />
              Systems keep them.
            </h2>
            <p>
              Most agencies stop at the click. We also build what happens after it. Start with one service and add the
              rest when it is working.
            </p>
          </div>
          <div className="hp-services">
            <div>
              <h3 className="hp-h3">Bringing people in</h3>
              <Rows items={BRING_IN} />
            </div>
            <div className="hp-panel">
              <h3 className="hp-h3">Turning enquiries into bookings</h3>
              <Rows items={TURN_INTO_BOOKINGS} />
            </div>
          </div>
        </section>

        <section id="seo" className="hp-white">
          <div className="hp-wrap hp-band">
            <div className="hp-head">
              <h2 className="hp-h2 blue">Customers now ask AI as well as&nbsp;Google.</h2>
              <p>
                We prepare your website for both. The work is the same at heart: clear pages, true facts and direct
                answers.
              </p>
            </div>
            <div className="hp-three">
              {ENGINES.map((e) => (
                <div key={e.name}>
                  <h3>{e.name}</h3>
                  <p>
                    <strong>{e.title}</strong> {e.body}
                  </p>
                </div>
              ))}
            </div>
            <h3 className="hp-h2 hp-twice">Four clients. Twice the visits from&nbsp;Google.</h3>
            <p className="hp-lead">
              Together they went from about {TOGETHER.from} visits a day to about {TOGETHER.to}. These are Google’s own
              reports. Pick one and read it.
            </p>
            <Reports />
            <p className="hp-honest">
              Nobody controls Google or ChatGPT, so we don’t guarantee rankings. We report what moved every month, in
              plain language.
            </p>
          </div>
        </section>

        <section className="hp-wrap hp-band" aria-labelledby="h-rebuilt">
          <Rebuilds />
        </section>

        <section id="who" className="hp-wrap hp-band hp-line">
          <h2 className="hp-h2 blue hp-narrow">Built for owners who run the business themselves.</h2>
          <div className="hp-who">
            {WHO.map((w) => (
              <article key={w.name}>
                <h3 className="hp-h3">{w.name}</h3>
                <p>{w.problem}</p>
                <p>
                  <strong>What we build:</strong> {w.build}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section className="hp-pale">
          <div className="hp-wrap hp-band">
            <h2 className="hp-h2 blue">What happens after you message us.</h2>
            <ol className="hp-steps">
              {STEPS.map(([title, body], i) => (
                <li key={title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <h3 className="hp-h3">{title}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="hp-wrap hp-band hp-faq">
          <div>
            <h2 className="hp-h2 blue">Questions owners ask.</h2>
            <p>Yours is not here? Send it to us.</p>
            <Chat className="hp-ghost mid" href={WA.general}>
              Ask on WhatsApp
            </Chat>
          </div>
          <div>
            {QUESTIONS.map((f, i) => (
              <details key={f.q} open={i < 2}>
                <summary>
                  <h3>{f.q}</h3>
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                    <path className="v" d="M9 2v14" />
                    <path d="M2 9h14" />
                  </svg>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="hp-close">
          <div className="hp-wrap hp-band">
            <h2>Tell us what you run. We’ll tell you what to fix first.</h2>
            <p className="hp-lead">You get a conversation, not a pitch deck, whether or not you hire us.</p>
            <div className="hp-actions">
              <Chat className="hp-wa" href={WA.general}>
                WhatsApp us
              </Chat>
              <Chat className="hp-number" href={WA.general}>
                {SITE.whatsappDisplay}
              </Chat>
            </div>
          </div>
        </section>
      </main>

      <footer className="hp-night hp-foot">
        <div className="hp-wrap">
          <div className="hp-foot-grid">
            <div>
              <p className="hp-foot-name">Blueprint</p>
              <p className="soft">
                A digital marketing agency for clinics, studios, product brands and local services in Malaysia and
                Singapore.
              </p>
            </div>
            {[
              { head: "Marketing", links: BRING_IN.map((s) => [s.name, s.href]) },
              { head: "Systems", links: TURN_INTO_BOOKINGS.map((s) => [s.name, s.href]) },
              {
                head: "Blueprint",
                links: [
                  ["Our brand", "/our-brand"],
                  ["All services", "/services"],
                  ["Results", "#results"],
                  ["FAQ", "#faq"],
                  ["Contact", "#contact"],
                ],
              },
            ].map((g) => (
              <nav key={g.head} aria-label={g.head}>
                <p className="hp-foot-head">{g.head}</p>
                {g.links.map(([name, href]) => (
                  <Link key={name} href={href}>
                    {name}
                  </Link>
                ))}
              </nav>
            ))}
          </div>
          <p className="hp-legal">
            © {new Date().getFullYear()} {SITE.legalName}, company registration number {SITE.registration}. Malaysia and
            Singapore.
          </p>
        </div>
      </footer>
    </div>
  );
}
