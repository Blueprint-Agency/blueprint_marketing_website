import type { Viewport } from "next";
import Kept from "@/components/landing/Kept";
import { FatigueChart } from "@/components/v2/AdsDiagrams";
import AuditCta from "@/components/v2/AuditCta";
import {
  RevenueLadder,
  SearchPath,
  SeoJobArt,
  SiteTree,
  TypedQuery,
} from "@/components/v2/SeoArt";
import AuditForm, { OrMessage } from "@/components/landing/AuditForm";
import DotChart from "@/components/landing/DotChart";
import FeedDemo, { type FeedExample } from "@/components/landing/FeedDemo";
import Headline from "@/components/landing/Headline";
import Money from "@/components/landing/Money";
import { Close, Hero, Page, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { SPENT_AND_BACK } from "@/lib/landing";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { WA } from "@/lib/site";

/**
 * Meta Ads (Facebook and Instagram). The result is the user's own figure
 * (2026-12-30), by industry and never by name. The free audit was confirmed
 * 2026-10-07, and so was this: making the videos is a separate charge.
 */

const DEFINITION =
  "Blueprint is a Facebook and Instagram ads agency in Malaysia.";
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
      q: "How do you know which bookings came from Meta?",
      a: "Every message and every tap on the site is tracked back to the ad that started it, so each lead arrives labelled with its campaign and creative. Then once a month we sit with whoever answers your WhatsApp and match those leads against the bookings. That match is what turns a like count into a revenue figure.",
    },
    {
      q: "Should I run Meta ads or Google Ads?",
      a: "They do different jobs. Google catches people who already know they want what you sell. Meta creates the want, in someone who was not looking: it is where a treatment, a product or a studio gets discovered. Running both covers the people already looking and creates more of them.",
      more: ["See Google Ads", "/google-ads-for-local-businesses"],
    },
    {
      q: "Do you make the videos?",
      a: "We can, and it is charged separately from running the ads. Or we work with your own content team: we brief what each ad needs, they shoot it, and we test what they make. Either way, good footage of the real place, the real people and the real work does more than anything stock.",
      more: ["See our videos", "/services/video-production"],
    },
    {
      q: "How much should I spend?",
      a: "There is no figure that suits every business. We look at your area and your audience before suggesting where to start, and the ad budget is paid to Meta separately from our fee.",
    },
    {
      q: "Do you guarantee results?",
      a: "No. Nobody controls the auction. What we commit to is reporting honestly every month, in revenue as well as in reach, so you can see whether the spend is paying for itself.",
    },
    {
      q: "What do you need from me?",
      a: "Access to your Facebook page and ad account, your website, and someone on your side who can sit with us once a month to match leads to bookings.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = {
  themeColor: "#EEF1F3",
  colorScheme: "light",
};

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

const AUDIENCES: { who: string; query: string; body: string; hot?: boolean }[] =
  [
    {
      who: "Never heard of you",
      query: "into skincare",
      body: "Gets the video of the real room and the real people. That is what earns a second look from a stranger.",
    },
    {
      who: "Has seen you",
      query: "watched your video",
      body: "Watched most of a video or visited the site. Gets the price, the first-visit offer and a reason to book this week.",
    },
    {
      who: "Nearly booked",
      query: "messaged, not booked",
      body: "Started a conversation and went quiet. Gets reminded, with the answer to whatever stopped her.",
      hot: true,
    },
  ];

const JOBS: { id: string; tag: string; title: string; body: string }[] = [
  {
    id: "m-creative",
    tag: "01",
    title: "Creative made for the feed",
    body: "On a feed, the creative is the ad, so it is made for the platform rather than resized from a poster: short video of the real place and the real people, cut for feed, stories and reels. We can make it, or brief your own content team.",
  },
  {
    id: "m-audience",
    tag: "02",
    title: "The right people, then again",
    body: "Interest, behaviour and lookalike audiences reach people who have never heard of you. Retargeting follows up the ones who watched, visited or messaged. One structure from first view to enquiry.",
  },
  {
    id: "m-opt",
    tag: "03",
    title: "Tested against bookings",
    body: "Creative tires, so it is tested continuously. Each ad is judged on the bookings it brings rather than the likes, and replaced when it starts to tire.",
  },
];

const BUILT: { kind: string; body: string }[] = [
  {
    kind: "Cold campaigns",
    body: "Interest, behaviour and lookalike audiences around your outlets, shown the creative that introduces you.",
  },
  {
    kind: "Retargeting",
    body: "Video viewers, site visitors and people who messaged without booking, each shown something different.",
  },
  {
    kind: "Creative",
    body: "Video and photo for each placement, made by us or by your content team, with new versions ready before the current ones tire.",
  },
  {
    kind: "Message flow",
    body: "Ads that open WhatsApp or Messenger with a first message ready, so tapping the ad starts a conversation.",
  },
  {
    kind: "Tracking",
    body: "The Meta pixel and conversion tracking set up properly, and every message matched back to the ad it came from.",
  },
];

export default function MetaAdsPage() {
  return (
    <Page page={PAGE} accent="acc-meta">
      <Hero
        name="Meta Ads"
        headline={
          <Headline
            tone={3}
            before="Facebook and Instagram ads that turn"
            from="views"
            between="into"
            to="bookings"
          />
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
            <strong>{rm(CENTRE.back)} in 6 months</strong>.{" "}
            <a href="#results">See results</a>
          </>
        }
      >
        <FeedDemo examples={EXAMPLES} />
      </Hero>

      <Kept id="revenue" ground="white">
        <div className="seo-split">
          <div>
            <h2 className="hp-h2 blue">We track the hardest number: revenue</h2>
            <p className="prose kept-lead">
              Reach, likes and engagement are what Ads Manager puts on the front
              page, and they are easy to make look good. None of them tells you
              whether the money you spent came back.
            </p>
            <p className="prose" style={{ marginTop: 16 }}>
              So we keep going. Every message is tracked to the ad that started
              it, and every month we sit with your team and match those leads to
              real bookings. Our success is measured on the revenue your ad
              spend brings back.
            </p>
          </div>
          <RevenueLadder
            them="Where most Meta reports stop"
            rungs={[
              { name: "Reach", note: "Who saw it" },
              { name: "Engagement", note: "Likes, comments, shares" },
              { name: "Clicks", note: "Who tapped through" },
              { name: "Leads", note: "Messages and enquiries" },
              { name: "Bookings", note: "Matched with your team" },
              { name: "Revenue", note: "Against what you spent" },
            ]}
          />
        </div>
      </Kept>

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
          <p className="hp-small">
            Client name withheld. Results vary by business.
          </p>
        </div>
      </section>

      <Kept>
        <h2 className="hp-h2 blue">Three audiences, three different ads</h2>
        <div className="seo-searches is-funnel">
          {AUDIENCES.map((s, i) => (
            <div className={`note seo-search ${s.hot ? "is-new" : ""}`} key={i}>
              <p className="eyebrow seo-who">{s.who}</p>
              <TypedQuery query={s.query} icon="meta" />
              <p className="prose" style={{ marginTop: 16 }}>
                {s.body}
              </p>
            </div>
          ))}
        </div>
        <p className="prose" style={{ marginTop: 34, maxWidth: "62ch" }}>
          One ad shown to everyone talks to none of them properly. The first
          thing we check is whether your ads speak to these three people
          differently, and whether anyone is following up the ones who already
          messaged.
        </p>
      </Kept>

      <Kept ground="white">
        <div className="col">
          <h2 className="hp-h2 blue">Every ad tires. We plan for it</h2>
          <p className="prose kept-lead">
            The same people see the same ad, and each time it does a little
            less. Left alone, the budget keeps going to it after it has stopped
            bringing bookings.
          </p>
          <p className="prose" style={{ marginTop: 16 }}>
            So the next version is made before the current one tires, and
            swapped in when its bookings start to slide, not after they have
            gone.
          </p>
        </div>
        <FatigueChart />
      </Kept>

      <AuditCta
        heading="Get a free Meta Ads audit now"
        lead="Send us your website or your Facebook page. We will look at what your ads are paying for, and whether any of it is turning into bookings."
        checks={[
          "Which ads bring messages, not just likes",
          "Whether your audiences overlap and bid against each other",
          "Which creative has tired out",
          "Whether messages are tracked through to bookings",
        ]}
        form={{
          what: "a free Meta Ads audit",
          label: "Your website or Facebook page",
          placeholder: "facebook.com/yourbusiness",
          address: "website or page",
        }}
      />

      <Kept>
        <h2 className="hp-h2 blue">From a scroll to money in the bank</h2>
        <p className="prose kept-lead">
          The ad covers the first two steps. The other four decide whether the
          attention turns into revenue, so the work covers all six.
        </p>
        <SearchPath
          steps={[
            {
              title: "She scrolls",
              body: "Instagram, at night. She is not looking for anything.",
            },
            {
              title: "Your ad stops her",
              body: "The real room and the real people, cut for the feed.",
            },
            {
              title: "She taps Send message",
              body: "WhatsApp opens with a first message ready.",
            },
            {
              title: "She gets an answer",
              body: "Quickly, while she is still interested.",
            },
            {
              title: "You book her",
              body: "Your team closes and fixes the slot.",
            },
            {
              title: "It shows as revenue",
              body: "Matched back to the ad that started it.",
            },
          ]}
          owners={[
            "Creative and targeting: stopping her",
            "The message: turning interest into a lead",
            "Your team",
            "We report it",
          ]}
        />
      </Kept>

      <Kept ground="white">
        <h2 className="hp-h2 blue">Reach is one of three jobs</h2>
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
        <h2 className="hp-h2 blue">
          A campaign for every stage of the decision
        </h2>
        <SiteTree
          root="Your Meta ad account"
          tags={["Facebook", "Instagram"]}
          branches={[
            { name: "Cold", pages: ["Interests", "Lookalikes", "Broad"] },
            {
              name: "Warm",
              pages: ["Video viewers", "Site visitors", "Page engagers"],
            },
            {
              name: "Hot",
              pages: [
                "Messaged, not booked",
                "Past customers",
                "Booking page visitors",
              ],
            },
            {
              name: "Creative",
              pages: ["Feed video", "Stories and reels", "Carousel"],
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
        title="Questions owners ask"
        items={PAGE.questions}
        href={WA.metaAds}
      />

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
