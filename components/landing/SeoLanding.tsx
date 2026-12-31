import { TOGETHER } from "@/lib/home";
import { JOBS, SEO_DEFINITION, SEO_PAGE, SEO_QUESTIONS } from "@/lib/seo-page";
import { WA } from "@/lib/site";
import AuditCta from "@/components/v2/AuditCta";
import { RevenueLadder, SearchPath, SiteTree, TypedQuery } from "@/components/v2/SeoArt";
import Kept from "./Kept";
import AuditForm, { OrMessage } from "./AuditForm";
import Headline from "./Headline";
import Reports from "./Reports";
import SearchDemo from "./SearchDemo";
import { Close, Hero, Page, Questions } from "./Service";
import { Chat } from "./Shell";

/**
 * The Google SEO page, in the home page's look. One dot is one search or one
 * visit: searches fill "customers", and four clients' first month of visits
 * grows into their last. Words in lib/seo-page.ts, notes in DESIGN.landing.md.
 */
const SEARCHES: { who: string; query: string; body: string; you?: boolean }[] = [
  {
    who: "Knows you",
    query: "your name bangsar",
    body: "A returning customer, or someone a friend sent. They would have found you anyway.",
    you: true,
  },
  {
    who: "Does not know you",
    query: "facial bangsar",
    body: "Somebody nearby who wants it this week and has not picked a place. Whoever Google shows first gets the first look.",
  },
  {
    who: "Does not know you",
    query: "facial spa near me",
    body: "Somebody ready to book, choosing between whatever is on the screen. No page for the service, no place on it.",
  },
];

const BUILT: { kind: string; body: string }[] = [
  {
    kind: "Services",
    body: "One page for each thing you sell. The gap we look for first: a business that sells seven services and has a page for none of them.",
  },
  {
    kind: "Branches",
    body: "One page per outlet: address, hours, prices, who is there and how to get there.",
  },
  {
    kind: "Nearby towns",
    body: "Pages for the areas your customers come from where you have no branch.",
  },
  {
    kind: "Guides",
    body: "The questions people ask before they choose, answered, and linked to the page that books them.",
  },
  {
    kind: "Every language",
    body: "Malay customers type urut, not massage. Keyword research is done separately for English, Malay and Chinese, and every page is written for that searcher rather than translated.",
  },
];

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

<Kept id="revenue" ground="white">
<div className="seo-split">
            <div>
              <h2 className="hp-h2 blue">We track the hardest number: revenue</h2>
              <p className="prose kept-lead">
                Rankings, traffic and clicks are easy to report and easy to
                make look good. None of them pays your rent. An SEO report that
                stops there cannot tell you whether the work is worth what it
                costs.
              </p>
              <p className="prose" style={{ marginTop: 16 }}>
                So we keep going. Every tap on your site is tracked to the page
                it came from, and every month we sit with your team and match
                those leads to real bookings. Our success is measured on the
                revenue that search brings you, not on a position in Google.
              </p>
            </div>
            <RevenueLadder />
</div>
</Kept>

<section id="results">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">Google’s own reports</h2>
          <Reports />
          <p className="hp-honest">We do not guarantee rankings. We report the numbers every month.</p>
        </div>
      </section>

<AuditCta />

<Kept ground="white">
            <h2 className="hp-h2 blue">Three searches. Your name is in only the first</h2>
            <div className="seo-searches">
              {SEARCHES.map((s, i) => (
                <div
                  className={`note seo-search ${s.you ? "" : "is-new"}`}
                  key={i}
                >
                  <p className="eyebrow seo-who">{s.who}</p>
                  <TypedQuery query={s.query} />
                  <p className="prose" style={{ marginTop: 16 }}>
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
            <p className="prose" style={{ marginTop: 34, maxWidth: "62ch" }}>
              The first thing we check is how your Google visitors split
              between the first search and the other two, and which competitors
              are collecting the other two in your area. That gap is where the
              new revenue is.
            </p>
</Kept>

<Kept>
            <h2 className="hp-h2 blue">From a search to money in the bank</h2>
            <p className="prose kept-lead">
              Ranking covers the first two steps. The other four decide
              whether it turns into revenue, so the work covers all six.
            </p>
            <SearchPath />
</Kept>

<section className="hp-white">
<div className="hp-wrap hp-band">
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
      </div>
</section>

<Kept ground="pale">
            <h2 className="hp-h2 blue">A page for every reason someone would search</h2>
            <SiteTree />
            <dl className="seo-pages">
              {BUILT.map((p) => (
                <div className="seo-page" key={p.kind}>
                  <dt className="h3">{p.kind}</dt>
                  <dd className="prose">{p.body}</dd>
                </div>
              ))}
            </dl>
</Kept>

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
