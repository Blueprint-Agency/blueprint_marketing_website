import type { Viewport } from "next";
import Kept from "@/components/landing/Kept";
import { BudgetFlow } from "@/components/v2/AdsDiagrams";
import AuditCta from "@/components/v2/AuditCta";
import {
  RevenueLadder,
  SearchPath,
  SeoJobArt,
  SiteTree,
} from "@/components/v2/SeoArt";
import AdDemo, { type AdExample } from "@/components/landing/AdDemo";
import AuditForm, { OrMessage } from "@/components/landing/AuditForm";
import DotChart from "@/components/landing/DotChart";
import Headline from "@/components/landing/Headline";
import Money from "@/components/landing/Money";
import { Close, Hero, Page, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { SPENT_AND_BACK } from "@/lib/landing";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { WA } from "@/lib/site";

/**
 * Google Ads. Results are the user's own figures (2026-12-30), by industry and
 * never by name. The free audit, the weekly negative keywords and the ad budget
 * going to Google separately were confirmed 2026-10-07.
 */

const DEFINITION = "Blueprint is a Google Ads agency in Malaysia.";
/* "google ads malaysia" 260 searches a month, "google ads agency malaysia" 210
   (Ubersuggest, December 2026). */
const PAGE: ServicePage = {
  path: "/google-ads-for-local-businesses",
  name: "Google Ads",
  type: "Google Ads management",
  title: "Google Ads Agency in Malaysia | Blueprint",
  description:
    "Blueprint is a Google Ads agency in Malaysia. We run your campaigns, build the page behind each ad and track each enquiry through to the sale. Free Google Ads audit.",
  definition: DEFINITION,
  questions: [
    {
      q: "What does a Google Ads agency do?",
      a: `It gets your business in front of people who are searching to buy. ${DEFINITION} We choose the searches, write the ads, build the landing pages and report what the spend brings in.`,
    },
    {
      q: "How much should I spend on Google Ads?",
      a: "It depends on what the searches cost in your area. We check that first, then suggest a starting budget. You pay the ad budget to Google, separately from our fee.",
    },
    {
      q: "Should I start with Google Ads or SEO?",
      a: "Start with Google Ads if you need enquiries now. SEO takes months, but you do not pay for each click. Ads also show which services sell before you build pages for them.",
      more: ["See Google SEO", "/seo-for-local-businesses"],
    },
    {
      q: "How do you know which sales came from ads?",
      a: "We track every WhatsApp, call and form to its campaign and search. Once a month, we match those enquiries to bookings with your team.",
    },
    {
      q: "Do you guarantee results?",
      a: "No. Nobody controls the ad auction. We report spend, enquiries and revenue every month, so you can see if it pays for itself.",
    },
    {
      q: "What do you need from me?",
      a: "Access to your Google Ads account if you have one, your website, and one person to go through the enquiries with us each month.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = {
  themeColor: "#EEF1F3",
  colorScheme: "light",
};

/** Examples. The page labels them as such. */
const EXAMPLES: AdExample[] = [
  {
    kind: "clinic",
    query: "facial bangsar tonight",
    who: "Your clinic",
    ad: "Facial in Bangsar, tonight",
    line: "Open until 9pm. See prices and book on WhatsApp.",
    page: "The same offer, with prices, times and one button.",
  },
  {
    kind: "studio",
    query: "pilates trial class subang",
    who: "Your studio",
    ad: "Pilates trial class in Subang",
    line: "Small classes for beginners. Pick a time on WhatsApp.",
    page: "The same offer, with class times and one button.",
  },
  {
    kind: "product brand",
    query: "buy 90cm cooker hood",
    who: "Your brand",
    ad: "90cm cooker hoods",
    line: "Compare models and prices. Get a quote on WhatsApp.",
    page: "Only the 90cm models, with prices and one button.",
  },
  {
    kind: "local service",
    query: "aircon repair cheras today",
    who: "Your company",
    ad: "Aircon repair in Cheras, today",
    line: "Same-day slots. Send a photo on WhatsApp.",
    page: "The same offer, with prices, areas and one button.",
  },
];

const CLINIC = SPENT_AND_BACK[1];
const DOT = 2000;
const rm = (n: number) => `RM${n.toLocaleString("en-MY")}`;

const JOBS: { id: string; tag: string; title: string; body: string }[] = [
  {
    id: "g-buy",
    tag: "01",
    title: "Buying the right searches",
    body: "Search, Shopping and Performance Max campaigns built around what you actually sell. Keywords chosen for intent, and negative keywords added every week so the budget stops paying for people who were never going to book.",
  },
  {
    id: "g-page",
    tag: "02",
    title: "A page built for the ad",
    body: "An ad that says “facial in Bangsar, book tonight” should land on a page that says the same thing, with the price and a WhatsApp button, not on your homepage. Each campaign gets a landing page built for it.",
  },
  {
    id: "g-opt",
    tag: "03",
    title: "Optimising against bookings",
    body: "Every WhatsApp tap, call and form is sent back to Google as a conversion, so the account learns from leads rather than clicks. Search terms that never turn into bookings are cut, and the budget moves to the ones that do.",
  },
];

const BUILT: { kind: string; body: string }[] = [
  {
    kind: "Search campaigns",
    body: "One ad group per service and area, so the ad someone sees matches the words they typed.",
  },
  {
    kind: "Performance Max and Shopping",
    body: "Where they fit your business: the photos, videos and headlines Google mixes across Search, Maps and YouTube.",
  },
  {
    kind: "Landing pages",
    body: "A page for each campaign, saying what the ad said, with one obvious next step.",
  },
  {
    kind: "Negative keywords",
    body: "The list of searches you will never pay for again, reviewed against the search terms report every week.",
  },
  {
    kind: "Conversion tracking",
    body: "WhatsApp taps, calls and forms counted as leads, and bookings matched back to the campaign they came from.",
  },
];

export default function GoogleAdsPage() {
  return (
    <Page page={PAGE} accent="acc-gads">
      <Hero
        name="Google Ads"
        headline={
          <Headline
            tone={2}
            before="Google Ads that turn"
            from="clicks"
            between="into"
            to="revenue"
          />
        }
        lead={`${DEFINITION} We run your campaigns, build the page behind each ad, and track each enquiry through to the sale.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.googleAds}>
              WhatsApp us
            </Chat>
            <a className="hp-ghost" href="#contact">
              Get a free Google Ads audit
            </a>
          </>
        }
        claim={
          <>
            An aesthetic clinic spent {rm(CLINIC.spent)} on Google Ads and made{" "}
            <strong>{rm(CLINIC.back)} in 14 months</strong>.{" "}
            <a href="#results">See results</a>
          </>
        }
      >
        <AdDemo examples={EXAMPLES} />
      </Hero>

      <Kept id="revenue" ground="white">
        <div className="seo-split">
          <div>
            <h2 className="hp-h2 blue">We track the hardest number: revenue</h2>
            <p className="prose kept-lead">
              Impressions, clicks and cost per click are what Google Ads puts on
              the front page, so they are what most reports send. None of them
              tells you whether the money you spent came back.
            </p>
            <p className="prose" style={{ marginTop: 16 }}>
              So we keep going. Every tap on the landing page is tracked to the
              campaign and search term it came from, and every month we sit with
              your team and match those leads to real bookings. Our success is
              measured on the revenue your ad spend brings back.
            </p>
          </div>
          <RevenueLadder
            them="Where most ad reports stop"
            rungs={[
              { name: "Impressions", note: "Who saw the ad" },
              { name: "Clicks", note: "Who came through" },
              { name: "Cost per click", note: "What each one cost" },
              { name: "Leads", note: "WhatsApp, calls, forms" },
              { name: "Bookings", note: "Matched with your team" },
              { name: "Revenue", note: "Against what you spent" },
            ]}
          />
        </div>
      </Kept>

      <section id="results" className="hp-night">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2">What one clinic spent and made</h2>
            <p>
              Aesthetic clinic, {CLINIC.when}. Each dot is {rm(DOT)}.
            </p>
          </div>
          <Money
            spent={Math.round(CLINIC.spent / DOT)}
            back={Math.round(CLINIC.back / DOT)}
          >
            <div className="hp-two">
              <div>
                <h3 className="soft">Google Ads spend</h3>
                <p className="hp-money big">{rm(CLINIC.spent)}</p>
                <DotChart
                  count={Math.round(CLINIC.spent / DOT)}
                  colour="#EE6A3C"
                />
              </div>
              <div>
                <h3 className="soft">Revenue</h3>
                <p className="hp-money big">{rm(CLINIC.back)}</p>
                <DotChart
                  back
                  count={Math.round(CLINIC.back / DOT)}
                  colour="#5C8DE8"
                />
              </div>
            </div>
          </Money>
          <div className="hp-two hp-more">
            <article>
              <h3 className="hp-h3">Skin clinic</h3>
              <p className="soft">
                134 enquiries and <strong>RM110,103</strong> in sales from one
                treatment, since July 2026
              </p>
            </article>
            <article>
              <h3 className="hp-h3">Yoga studio in Singapore</h3>
              <p className="soft">
                145 trial students and <strong>S$27,736</strong> in revenue from
                S$11,728 of ads, over 11 months
              </p>
            </article>
          </div>
          <p className="hp-small">
            Client names withheld. Results vary by business.
          </p>
        </div>
      </section>

      <AuditCta
        heading="Get a free Google Ads audit now"
        lead="Send us your website. We will look at which searches you are paying for, and where those clicks go after they land."
        checks={[
          "Which searches your budget is actually buying",
          "The search terms that never turn into bookings",
          "Whether each landing page matches its ad",
          "Whether calls and WhatsApp taps count as conversions",
        ]}
        form={{ what: "a free Google Ads audit" }}
      />

      <Kept ground="white">
        <h2 className="hp-h2 blue">
          Three searches. Only one is ready to book
        </h2>
        <BudgetFlow />
        <p className="prose" style={{ marginTop: 34, maxWidth: "62ch" }}>
          The first thing we check is which of these your budget is actually
          buying. The search terms report shows the real words people typed
          before they clicked, and it is where we look for waste first.
        </p>
      </Kept>

      <Kept>
        <h2 className="hp-h2 blue">From an ad click to money in the bank</h2>
        <p className="prose kept-lead">
          The ad covers the first two steps. The other four decide whether the
          click turns into revenue, so the work covers all six.
        </p>
        <SearchPath
          steps={[
            {
              title: "She searches",
              body: "“facial bangsar open now”. She wants it today.",
            },
            {
              title: "She sees your ad",
              body: "At the top of the page, above the free results.",
            },
            {
              title: "She lands on its page",
              body: "Built for that ad, not your homepage.",
            },
            {
              title: "She taps WhatsApp",
              body: "That tap is a lead, and Google is told so.",
            },
            {
              title: "You book her",
              body: "Your team replies and fixes the slot.",
            },
            {
              title: "It shows as revenue",
              body: "Set against what the click cost.",
            },
          ]}
          owners={[
            "Google Ads: being there first",
            "Landing page: turning the click into a tap",
            "Your team",
            "We report it",
          ]}
        />
      </Kept>

      <Kept ground="white">
        <h2 className="hp-h2 blue">Clicks are one of three jobs</h2>
        <div className="jb">
          {JOBS.map((j) => (
            <div className="jb-item" key={j.id}>
              <span className="jb-n mono" aria-hidden="true">
                {j.tag}
              </span>
              <div>
                <h3 className="h3">{j.title}</h3>
                <p className="prose" style={{ marginTop: 8 }}>
                  {j.body}
                </p>
              </div>
              <SeoJobArt id={j.id} />
            </div>
          ))}
        </div>
      </Kept>

      <Kept ground="pale">
        <h2 className="hp-h2 blue">An account built around what you sell</h2>
        <SiteTree
          root="Your Google Ads account"
          tags={["Search", "PMax"]}
          branches={[
            {
              name: "Search",
              pages: ["facial bangsar", "facial near me", "facial puchong"],
            },
            {
              name: "Performance Max",
              pages: ["Photos", "Videos", "Headlines"],
            },
            {
              name: "Landing pages",
              pages: ["/facial-bangsar", "/facial-puchong", "/first-visit"],
            },
            {
              name: "Tracking",
              pages: ["WhatsApp taps", "Calls", "Bookings"],
            },
          ]}
        />
        <dl className="seo-pages">
          {BUILT.map((p) => (
            <div className="seo-page" key={p.kind}>
              <dt className="h3">{p.kind}</dt>
              <dd className="prose">{p.body}</dd>
            </div>
          ))}
        </dl>
      </Kept>

      <Questions
        title="Google Ads questions"
        items={PAGE.questions}
        href={WA.googleAds}
      />

      <Close
        title="Get a free Google Ads audit"
        lead="We check which searches you pay for, which never become bookings, and where the clicks land."
      >
        <AuditForm what="a free Google Ads audit" />
        <OrMessage href={WA.googleAds} />
      </Close>
    </Page>
  );
}
