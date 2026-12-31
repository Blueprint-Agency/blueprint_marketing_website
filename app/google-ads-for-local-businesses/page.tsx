import type { Viewport } from "next";
import AdDemo, { type AdExample } from "@/components/landing/AdDemo";
import AuditForm, { OrMessage } from "@/components/landing/AuditForm";
import DotChart from "@/components/landing/DotChart";
import Headline from "@/components/landing/Headline";
import { Glass } from "@/components/landing/Kinds";
import Money from "@/components/landing/Money";
import { Close, Hero, Ladder, Page, Points, Questions } from "@/components/landing/Service";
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
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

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

const SEARCHES = [
  ["Ready to buy", "facial bangsar open now", "Most of your budget goes here"],
  ["Comparing", "best facial bangsar", "Some budget, with a page that helps them compare"],
  ["Only curious", "how does a facial work", "Blocked, so you never pay for it"],
];

const CLINIC = SPENT_AND_BACK[1];
const DOT = 2000;
const rm = (n: number) => `RM${n.toLocaleString("en-MY")}`;

export default function GoogleAdsPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="Google Ads"
        headline={<Headline tone={2} before="Google Ads that turn" from="clicks" between="into" to="revenue" />}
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
            <strong>{rm(CLINIC.back)} in 14 months</strong>. <a href="#results">See results</a>
          </>
        }
      >
        <AdDemo examples={EXAMPLES} />
      </Hero>

      <section id="results" className="hp-night">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2">What one clinic spent and made</h2>
            <p>Aesthetic clinic, {CLINIC.when}. Each dot is {rm(DOT)}.</p>
          </div>
          <Money spent={Math.round(CLINIC.spent / DOT)} back={Math.round(CLINIC.back / DOT)}>
            <div className="hp-two">
              <div>
                <h3 className="soft">Google Ads spend</h3>
                <p className="hp-money big">{rm(CLINIC.spent)}</p>
                <DotChart count={Math.round(CLINIC.spent / DOT)} colour="#EE6A3C" />
              </div>
              <div>
                <h3 className="soft">Revenue</h3>
                <p className="hp-money big">{rm(CLINIC.back)}</p>
                <DotChart back count={Math.round(CLINIC.back / DOT)} colour="#5C8DE8" />
              </div>
            </div>
          </Money>
          <div className="hp-two hp-more">
            <article>
              <h3 className="hp-h3">Skin clinic</h3>
              <p className="soft">
                134 enquiries and <strong>RM110,103</strong> in sales from one treatment, since July 2026
              </p>
            </article>
            <article>
              <h3 className="hp-h3">Yoga studio in Singapore</h3>
              <p className="soft">
                145 trial students and <strong>S$27,736</strong> in revenue from S$11,728 of ads, over 11 months
              </p>
            </article>
          </div>
          <p className="hp-small">Client names withheld. Results vary by business.</p>
        </div>
      </section>

      <section className="hp-wrap hp-band">
        <div className="hp-head">
          <h2 className="hp-h2 blue">We pay for people ready to buy</h2>
          <p>The first thing we check is which searches your budget is buying.</p>
        </div>
        <ul className="sp-pages">
          {SEARCHES.map(([kind, query, line]) => (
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

      <section className="hp-white">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">What our Google Ads service covers</h2>
          <Points
            items={[
              ["Search ads", "Separate ads for each service and area, matched to what people type."],
              ["Shopping and Performance Max", "Your products, photos and videos across Search, Maps and YouTube, where they fit."],
              ["Landing pages", "One page for each campaign, saying what the ad said."],
              ["Blocked searches", "We check what people typed every week and stop paying for the wrong ones."],
              ["Tracking", "WhatsApp, calls and forms counted, then matched to bookings."],
              ["Monthly report", "Spend, enquiries, bookings and revenue in plain words."],
            ]}
          />
        </div>
      </section>

      <Ladder
        lead="Each month we match your enquiries to bookings with your team."
        them="Most ad reports"
        usual={3}
        steps={[
          ["Views", "Who saw the ad"],
          ["Clicks", "Who came through"],
          ["Cost per click", "What each one cost"],
          ["Enquiries", "WhatsApp, calls and forms"],
          ["Bookings", "Matched with your team"],
          ["Revenue", "Compared with your spend"],
        ]}
      />

      <Questions title="Google Ads questions" items={PAGE.questions} href={WA.googleAds} />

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
