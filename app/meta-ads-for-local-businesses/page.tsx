import type { Viewport } from "next";
import AuditForm, { OrMessage } from "@/components/landing/AuditForm";
import DotChart from "@/components/landing/DotChart";
import FeedDemo, { type FeedExample } from "@/components/landing/FeedDemo";
import Headline from "@/components/landing/Headline";
import Money from "@/components/landing/Money";
import { Close, Hero, Ladder, Page, Points, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { SPENT_AND_BACK } from "@/lib/landing";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { WA } from "@/lib/site";

/**
 * Meta Ads (Facebook and Instagram). The result is the user's own figure
 * (2026-12-30), by industry and never by name. The free audit was confirmed
 * 2026-10-07, and so was this: making the videos is a separate charge.
 */

const DEFINITION = "Blueprint is a Facebook and Instagram ads agency in Malaysia.";
/* "facebook ads malaysia" 90 searches a month, "facebook ads agency malaysia" 50,
   "meta ads malaysia" none (Ubersuggest, December 2026). */
const PAGE: ServicePage = {
  path: "/meta-ads-for-local-businesses",
  name: "Meta Ads",
  type: "Facebook and Instagram advertising",
  title: "Facebook and Instagram Ads Agency in Malaysia | Blueprint",
  description:
    "Blueprint is a Facebook and Instagram ads agency in Malaysia. We plan, test and run your Meta Ads and track each message through to the sale. Free Meta Ads audit.",
  definition: DEFINITION,
  questions: [
    {
      q: "What does a Meta Ads agency do?",
      a: `It runs your ads on Facebook and Instagram. ${DEFINITION} We choose the audiences, plan the videos and photos, test the ads and report what the spend brings in.`,
    },
    {
      q: "Should I choose Meta Ads or Google Ads?",
      a: "Google Ads reaches people who are already searching. Meta Ads reaches people who have not thought of you yet. Run both if you can.",
      more: ["See Google Ads", "/google-ads-for-local-businesses"],
    },
    {
      q: "Do you make the videos?",
      a: "Yes, as a separate charge. We can also plan what each ad needs and let your own team film it.",
      more: ["See our videos", "/services/video-production"],
    },
    {
      q: "How much should I spend on Meta Ads?",
      a: "It depends on your area and audience. We check both first, then suggest a starting budget. You pay the ad budget to Meta, separately from our fee.",
    },
    {
      q: "How do you know which sales came from Meta?",
      a: "We track every message to the ad that started it. Once a month, we match those enquiries to bookings with your team.",
    },
    {
      q: "Do you guarantee results?",
      a: "No. Nobody controls the ad auction. We report spend, enquiries and revenue every month, so you can see if it pays for itself.",
    },
    {
      q: "What do you need from me?",
      a: "Access to your Facebook page and ad account, your website, and one person to go through the enquiries with us each month.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

/** Examples. The page labels them as such. */
const EXAMPLES: FeedExample[] = [
  {
    kind: "clinic",
    who: "Your clinic",
    video: "Your first facial, step by step",
    line: "First visit in Bangsar",
    first: "Hi, I saw your facial video. Is there a slot on Saturday?",
  },
  {
    kind: "studio",
    who: "Your studio",
    video: "Inside a beginner Pilates class",
    line: "Trial class in Subang",
    first: "Hi, I saw your class video. Can a beginner join this week?",
  },
  {
    kind: "product brand",
    who: "Your brand",
    video: "How quiet is this cooker hood?",
    line: "See it at a showroom",
    first: "Hi, I saw your hood video. Where can I see one?",
  },
  {
    kind: "local service",
    who: "Your company",
    video: "What a full aircon service includes",
    line: "Service in Cheras",
    first: "Hi, I saw your aircon video. How much for three units?",
  },
];

const CENTRE = SPENT_AND_BACK[0];
const DOT = 1000;
const rm = (n: number) => `RM${n.toLocaleString("en-MY")}`;

/** Bookings each week from the ad that is running. Only the shape is real. */
const WEEKS: [string, string, number[]][] = [
  ["Ad 1", "#7B4BC2", [3, 6, 8, 9, 8, 6]],
  ["Ad 2", "#4B2787", [5, 8, 9, 9, 8, 6]],
  ["Ad 3", "#7B4BC2", [5, 8, 10, 10, 9, 9]],
];

export default function MetaAdsPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="Meta Ads"
        headline={
          <Headline tone={3} before="Facebook and Instagram ads that turn" from="views" between="into" to="bookings" />
        }
        lead={`${DEFINITION} We plan, test and run your ads, and track each message through to the sale.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.metaAds}>
              WhatsApp us
            </Chat>
            <a className="hp-ghost" href="#contact">
              Get a free Meta Ads audit
            </a>
          </>
        }
        claim={
          <>
            A confinement centre spent {rm(CENTRE.spent)} on Meta Ads and made{" "}
            <strong>{rm(CENTRE.back)} in 6 months</strong>. <a href="#results">See results</a>
          </>
        }
      >
        <FeedDemo examples={EXAMPLES} />
      </Hero>

      <section id="results" className="hp-night">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2">Fully booked for 6 months</h2>
            <p>Confinement centre. Each dot is {rm(DOT)}.</p>
          </div>
          <Money spent={CENTRE.spent / DOT} back={CENTRE.back / DOT}>
            <div className="hp-two">
              <div>
                <h3 className="soft">Meta Ads spend</h3>
                <p className="hp-money big">{rm(CENTRE.spent)}</p>
                <DotChart count={CENTRE.spent / DOT} colour="#EE6A3C" />
              </div>
              <div>
                <h3 className="soft">Revenue</h3>
                <p className="hp-money big">{rm(CENTRE.back)}</p>
                <DotChart back count={CENTRE.back / DOT} colour="#5C8DE8" />
              </div>
            </div>
          </Money>
          <p className="hp-small">Client name withheld. Results vary by business.</p>
        </div>
      </section>

      <section className="hp-wrap hp-band">
        <h2 className="hp-h2 blue hp-solo">A different ad for each audience</h2>
        <Points
          items={[
            ["Never heard of you", "A video of your place and your people, so they know who you are."],
            ["Seen you before", "The price, the first-visit offer and a reason to book this week."],
            ["Messaged, not booked", "A reminder, with the answer to what stopped them."],
          ]}
        />
      </section>

      <section className="hp-white">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2 blue">A new ad before the old one slows down</h2>
            <p>Results drop when people see the same ad too often, so the next one is ready in time.</p>
          </div>
          <div className="sp-weeks">
            {WEEKS.map(([name, colour, weeks]) => (
              <div key={name}>
                <h3 className="hp-h3">{name}</h3>
                <svg viewBox="0 0 132 222" aria-hidden="true">
                  {weeks.flatMap((n, x) =>
                    Array.from({ length: n }, (_, y) => <circle key={`${x}-${y}`} cx={x * 22 + 11} cy={211 - y * 22} r="8" fill={colour} />),
                  )}
                </svg>
              </div>
            ))}
          </div>
          <p className="hp-note">Illustration. Each column is one week of bookings.</p>
        </div>
      </section>

      <section className="hp-wrap hp-band">
        <h2 className="hp-h2 blue hp-solo">What our Meta Ads service covers</h2>
        <Points
          items={[
            ["New customers", "Ads to people near your outlets, chosen by interest and behaviour."],
            ["Follow-up ads", "For people who watched, visited or messaged without booking."],
            ["Videos and photos", "We plan them. Your team films, or we do for a separate charge."],
            ["WhatsApp and Messenger", "Ads that open a chat with the first message ready."],
            ["Tracking", "Every message matched to the ad it came from."],
            ["Monthly report", "Spend, enquiries, bookings and revenue in plain words."],
          ]}
        />
      </section>

      <Ladder
        lead="Each month we match your enquiries to bookings with your team."
        them="Most ad reports"
        usual={3}
        steps={[
          ["Reach", "Who saw the ad"],
          ["Engagement", "Likes, comments and shares"],
          ["Clicks", "Who tapped"],
          ["Enquiries", "Messages and forms"],
          ["Bookings", "Matched with your team"],
          ["Revenue", "Compared with your spend"],
        ]}
      />

      <Questions title="Meta Ads questions" items={PAGE.questions} href={WA.metaAds} />

      <Close
        title="Get a free Meta Ads audit"
        lead="We check which ads bring messages, which have slowed down, and whether anyone follows up."
      >
        <AuditForm
          what="a free Meta Ads audit"
          label="Your website or Facebook page"
          placeholder="facebook.com/yourbusiness"
          address="website or page"
        />
        <OrMessage href={WA.metaAds} />
      </Close>
    </Page>
  );
}
