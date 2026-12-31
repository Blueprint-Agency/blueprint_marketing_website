import Link from "next/link";
import { TOGETHER } from "@/lib/home";
import { JOBS, LADDER, PAGES, SEO_DEFINITION, SEO_QUESTIONS, USUAL } from "@/lib/seo-page";
import { SITE, WA } from "@/lib/site";
import AuditForm from "./AuditForm";
import Crowd from "./Crowd";
import DotChart from "./DotChart";
import Headline from "./Headline";
import Money from "./Money";
import Reports from "./Reports";
import SearchDemo from "./SearchDemo";
import { Bar, Chat, Foot } from "./Shell";
import "./seo.css";

/**
 * The Google SEO page, in the home page's look. One dot is one search or one
 * visit: searches fill "customers", and four clients' first month of visits
 * grows into their last. Words in lib/seo-page.ts, notes in DESIGN.landing.md.
 */
export default function SeoLanding() {
  return (
    <div className="hp">
      <Bar />

      <main id="main">
        <section className="hp-wrap hp-hero">
          <div>
            <nav aria-label="Breadcrumb" className="sp-crumb">
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">Google SEO</span>
            </nav>
            <Headline search before="SEO that turns Google" from="searches" between="into" to="customers" />
            <p className="hp-lead">
              {SEO_DEFINITION} We get you found on Google and in AI answers, and track each enquiry through to the sale.
            </p>
            <div className="hp-actions">
              <Chat className="hp-wa" href={WA.seo}>
                WhatsApp us
              </Chat>
              <a className="hp-ghost" href="#contact">
                Get a free website audit
              </a>
            </div>
            <p className="hp-claim">
              Four clients went from about {TOGETHER.from} to <strong>{TOGETHER.to} Google visits a day</strong>, combined.{" "}
              <a href="#results">See results</a>
            </p>
          </div>
          <SearchDemo />
        </section>

        <section id="results" className="hp-night">
          <div className="hp-wrap hp-band">
            <div className="hp-head">
              <h2 className="hp-h2">Twice the Google visits across four&nbsp;clients</h2>
              <p>Each dot is one visit a day.</p>
            </div>
            <Money visits spent={TOGETHER.from} back={TOGETHER.to}>
              <div className="hp-two">
                <div>
                  <h3 className="soft">First four weeks</h3>
                  <p className="hp-money big">About {TOGETHER.from}</p>
                  <DotChart count={TOGETHER.from} colour="#98A8C4" />
                </div>
                <div>
                  <h3 className="soft">Last four weeks</h3>
                  <p className="hp-money big">About {TOGETHER.to}</p>
                  <DotChart back count={TOGETHER.to} colour="#5C8DE8" />
                </div>
              </div>
            </Money>
            <p className="hp-small">
              Four clients added together, over 5 to 12 months to 21 December 2026. Client names withheld. Results vary by
              business.
            </p>
          </div>
        </section>

        <section className="hp-white">
          <div className="hp-wrap hp-band">
            <h2 className="hp-h2 blue hp-solo">Google’s own reports</h2>
            <Reports />
            <p className="hp-honest">We do not guarantee rankings. We report the numbers every month.</p>
          </div>
        </section>

        <section className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">What our SEO service covers</h2>
          <div className="hp-three">
            {JOBS.map((j) => (
              <div key={j.name}>
                <h3>{j.name}</h3>
                <p>
                  <strong>{j.title}</strong> {j.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="hp-wrap hp-band hp-line">
          <div className="hp-head">
            <h2 className="hp-h2 blue">Pages we build for you</h2>
            <p>Each one answers a search. These examples are for a skin clinic.</p>
          </div>
          <ul className="sp-pages">
            {PAGES.map(([kind, query, line]) => (
              <li key={kind}>
                <h3 className="hp-h3">{kind}</h3>
                <p className="sp-query">
                  <svg width="16" height="16" viewBox="0 0 20 20" aria-hidden="true">
                    <path d="M8.5 2.5a6 6 0 100 12 6 6 0 000-12zM13 13l5 5" fill="none" stroke="currentColor" strokeWidth="2.4" />
                  </svg>
                  {query}
                </p>
                <p>{line}</p>
              </li>
            ))}
          </ul>
        </section>

        <section id="revenue" className="hp-pale">
          <div className="hp-wrap hp-band">
            <div className="hp-head">
              <h2 className="hp-h2 blue">We report down to revenue</h2>
              <p>Each month we match your enquiries to bookings with your team.</p>
            </div>
            <div className="sp-spans" aria-hidden="true">
              <p>Most SEO reports</p>
              <p>Our reports</p>
            </div>
            <ol className="sp-ladder">
              {LADDER.map(([name, line], i) => (
                <li key={name}>
                  <h3 className="hp-h3">{name}</h3>
                  <p>{line}</p>
                  {i === USUAL - 1 && <p className="sp-stop">Most SEO reports stop here</p>}
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="faq" className="hp-wrap hp-band hp-faq">
          <div>
            <h2 className="hp-h2 blue">SEO questions</h2>
            <Chat className="hp-ghost mid" href={WA.seo}>
              Ask on WhatsApp
            </Chat>
          </div>
          <div>
            {SEO_QUESTIONS.map((f, i) => (
              <details key={f.q} open={i < 1}>
                <summary>
                  <h3>{f.q}</h3>
                  <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
                    <path className="v" d="M9 2v14" />
                    <path d="M2 9h14" />
                  </svg>
                </summary>
                <p>
                  {f.a}
                  {f.more && (
                    <>
                      {" "}
                      <Link href={f.more[1]}>{f.more[0]}</Link>
                    </>
                  )}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section id="contact" className="hp-close">
          <Crowd />
          <div className="hp-wrap hp-band">
            <h2>Get a free website audit</h2>
            <p className="hp-lead">
              We check who finds you now, which competitors appear instead, and which pages you are missing.
            </p>
            <AuditForm />
            <p className="sp-or">
              Opens WhatsApp. Or message{" "}
              <Chat className="hp-number" href={WA.seo}>
                {SITE.whatsappDisplay}
              </Chat>
            </p>
          </div>
        </section>
      </main>

      <Foot />
    </div>
  );
}
