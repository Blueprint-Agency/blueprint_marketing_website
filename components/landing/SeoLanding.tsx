import { TOGETHER } from "@/lib/home";
import { JOBS, LADDER, PAGES, SEO_DEFINITION, SEO_PAGE, SEO_QUESTIONS, USUAL } from "@/lib/seo-page";
import { WA } from "@/lib/site";
import AuditForm, { OrMessage } from "./AuditForm";
import DotChart from "./DotChart";
import Headline from "./Headline";
import { Glass } from "./Kinds";
import Money from "./Money";
import Reports from "./Reports";
import SearchDemo from "./SearchDemo";
import { Close, Hero, Ladder, Page, Questions } from "./Service";
import { Chat } from "./Shell";

/**
 * The Google SEO page, in the home page's look. One dot is one search or one
 * visit: searches fill "customers", and four clients' first month of visits
 * grows into their last. Words in lib/seo-page.ts, notes in DESIGN.landing.md.
 */
export default function SeoLanding() {
  return (
    <Page page={SEO_PAGE}>
      <Hero
        name="Google SEO"
        headline={<Headline tone={1} before="SEO that turns Google" from="searches" between="into" to="customers" />}
        lead={`${SEO_DEFINITION} We get you found on Google and in AI answers, and track each enquiry through to the sale.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.seo}>
              WhatsApp us
            </Chat>
            <a className="hp-ghost" href="#contact">
              Get a free website audit
            </a>
          </>
        }
        claim={
          <>
            Four clients went from about {TOGETHER.from} to <strong>{TOGETHER.to} Google visits a day</strong>, combined.{" "}
            <a href="#results">See results</a>
          </>
        }
      >
        <SearchDemo />
      </Hero>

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
                <Glass />
                {query}
              </p>
              <p>{line}</p>
            </li>
          ))}
        </ul>
      </section>

      <Ladder
        lead="Each month we match your enquiries to bookings with your team."
        them="Most SEO reports"
        usual={USUAL}
        steps={LADDER}
      />

      <Questions title="SEO questions" items={SEO_QUESTIONS} href={WA.seo} />

      <Close
        title="Get a free website audit"
        lead="We check who finds you now, which competitors appear instead, and which pages you are missing."
      >
        <AuditForm />
        <OrMessage href={WA.seo} />
      </Close>
    </Page>
  );
}
