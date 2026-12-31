import type { Viewport } from "next";
import Kept from "@/components/landing/Kept";
import {
  DayRibbon,
  LeakCalc,
  WaStory,
  type StoryStep,
} from "@/components/v2/WaArt";
import Headline from "@/components/landing/Headline";
import LanguageDemo, { type Talk } from "@/components/landing/LanguageDemo";
import { Close, Hero, Page, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { SITE, WA } from "@/lib/site";

/**
 * WhatsApp automation. What it does was confirmed by the user, 2026-10-08: the
 * official platform, three languages, set flows plus AI plus a person, calendars,
 * CRMs and Google Sheets, and Blueprint's own number running it. No client
 * figures were supplied, so the proof is the demo and the reader's own estimate.
 */

const DEFINITION =
  "Blueprint sets up WhatsApp automation for businesses in Malaysia.";
/* "whatsapp business api malaysia" 50 searches a month, "whatsapp chatbot
   malaysia" 40, "whatsapp automation malaysia" 30 (Ubersuggest, December 2026). */
const PAGE: ServicePage = {
  path: "/whatsapp-automation-for-local-businesses",
  name: "WhatsApp Automation",
  type: "WhatsApp Business automation",
  title: "WhatsApp Automation and Chatbots in Malaysia | Blueprint",
  description:
    "Blueprint sets up WhatsApp automation for businesses in Malaysia. Instant replies, booking and follow-ups in English, Malay and Chinese. Try it on our own number.",
  definition: DEFINITION,
  questions: [
    {
      q: "What is WhatsApp automation?",
      a: `It answers your customers on WhatsApp, books them in and follows up, at any hour. ${DEFINITION} Your team can join any chat.`,
    },
    {
      q: "Will it sound like a robot?",
      a: "We write it in your voice, in short messages. When it cannot answer well, it passes the chat to your team.",
    },
    {
      q: "Can the AI give wrong answers?",
      a: "Prices and bookings follow fixed steps without AI. AI answers open questions only from information you approve, and anything else goes to a person.",
    },
    {
      q: "Can my staff still reply?",
      a: "Yes. Your team shares one inbox, and whoever is on duty gets an alert when a chat needs a person.",
    },
    {
      q: "Can I keep my WhatsApp number?",
      a: "Often, yes. Meta decides whether a number can move to the WhatsApp Business Platform, so we check that first.",
    },
    {
      q: "What does it connect to?",
      a: "Your calendar or booking system, your CRM and Google Sheets.",
      more: ["See booking systems", "/services/booking-system"],
    },
    {
      q: "How much does it cost?",
      a: "It depends on what you want it to do. We talk first, then send a quote. Meta charges its own message fees separately.",
    },
    {
      q: "How long does setup take?",
      a: "It depends on how many tasks it handles and what it connects to. We plan it with you first, then give you a date.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = {
  themeColor: "#EEF1F3",
  colorScheme: "light",
};

/** One example, three languages. The price belongs to the example. */
const TALKS: Talk[] = [
  {
    lang: "en",
    name: "English",
    first: "Hi, how much is a facial? Any slot tomorrow?",
    reply:
      "Hi! It is RM168 for 60 minutes. Tomorrow in Bangsar we have 11:00am, 2:30pm or 6:00pm. Which suits you?",
    then: "6pm please",
    done: "Booked: facial, tomorrow 6:00pm",
  },
  {
    lang: "ms",
    name: "Bahasa Melayu",
    first: "Hai, berapa harga facial? Ada slot esok?",
    reply:
      "Hai! RM168 untuk 60 minit. Esok di Bangsar ada slot 11:00 pagi, 2:30 petang atau 6:00 petang. Pukul berapa yang sesuai?",
    then: "6 petang ya",
    done: "Ditempah: facial, esok 6:00 petang",
  },
  {
    lang: "zh-Hans",
    name: "中文",
    first: "你好，面部护理多少钱？明天有位吗？",
    reply:
      "你好！60 分钟 RM168。明天 Bangsar 分行有上午 11:00、下午 2:30 和傍晚 6:00。您方便哪个时间？",
    then: "6 点，谢谢",
    done: "已预约：面部护理，明天傍晚 6:00",
  },
];

const STEPS: StoryStep[] = [
  {
    time: "11:42 PM",
    title: "She messages, late",
    body: "She asks the price and whether there is a slot tomorrow, half in Malay. Nobody at the business is awake.",
  },
  {
    time: "11:42 PM",
    title: "It answers in seconds, in her language",
    body: "The price and a straight answer, in the language she wrote in. English, Malay or Chinese.",
  },
  {
    time: "11:42 PM",
    title: "It asks what it needs to know",
    body: "Which branch, which service. A couple of taps, so the booking lands in the right place.",
  },
  {
    time: "11:43 PM",
    title: "It offers real slots and books one",
    body: "Slots come from your actual calendar. She taps one and it is confirmed inside the chat.",
  },
  {
    time: "11:43 PM",
    title: "It writes everything down",
    body: "The booking goes into your calendar, the contact into your CRM, a row into your Google Sheet. Nobody types it up the next morning.",
  },
  {
    time: "9:00 AM",
    title: "It follows up",
    body: "A reminder before the visit with the things people ask on the day. The ones who went quiet get a nudge instead.",
  },
  {
    time: "Any time",
    title: "A person takes over when it matters",
    body: "When a question needs judgement, it says so and hands the chat to whoever is on duty, with the whole conversation in front of them.",
  },
];

const TILES: {
  title: string;
  body: string;
  cls: string;
  demo: React.ReactNode;
}[] = [
  {
    title: "Instant replies and FAQs",
    body: "Prices, hours, location, parking, what to bring. Answered the moment she asks, at any hour.",
    cls: "t-faq",
    demo: (
      <span className="tile-chips">
        <i>Price list</i>
        <i>Opening hours</i>
        <i>How to get there</i>
      </span>
    ),
  },
  {
    title: "Qualifies and routes",
    body: "A few questions, then the lead goes to the right branch or the right person.",
    cls: "t-route",
    demo: (
      <span className="tile-route">
        <i>New enquiry</i>
        <b />
        <span>
          <i>Bangsar</i>
          <i>Puchong</i>
        </span>
      </span>
    ),
  },
  {
    title: "Books in the chat",
    body: "Real slots from your calendar, confirmed inside WhatsApp.",
    cls: "t-book",
    demo: (
      <span className="tile-chips is-slots">
        <i>11:00am</i>
        <i>2:30pm</i>
        <i className="is-on">6:00pm</i>
      </span>
    ),
  },
  {
    title: "Follow-ups and broadcasts",
    body: "Reminders before the visit, a nudge for the ones who went quiet, and campaigns to past customers.",
    cls: "t-follow",
    demo: (
      <span className="tile-queue">
        <i>
          <b>Tomorrow 9am</b> Reminder
        </i>
        <i>
          <b>In 3 days</b> Still interested?
        </i>
        <i>
          <b>Next month</b> New treatment
        </i>
      </span>
    ),
  },
  {
    title: "Speaks her language",
    body: "English, Malay and Chinese, and it replies in whichever one she writes in.",
    cls: "t-lang",
    demo: (
      <span className="tile-langs">
        <i>Ada slot esok?</i>
        <i>明天有位吗？</i>
        <i>Any slot tomorrow?</i>
      </span>
    ),
  },
  {
    title: "Connects to what you run",
    body: "Your calendar or booking system, your CRM, and Google Sheets.",
    cls: "t-connect",
    demo: (
      <span className="tile-chips">
        <i>Calendar</i>
        <i>CRM</i>
        <i>Google Sheets</i>
      </span>
    ),
  },
  {
    title: "Hands over to a person",
    body: "A shared inbox your whole team can answer from, and an alert to whoever is on duty.",
    cls: "t-hand",
    demo: (
      <span className="tile-chips">
        <i>Shared inbox</i>
        <i>Staff alert</i>
      </span>
    ),
  },
];

export default function WhatsAppAutomationPage() {
  return (
    <Page page={PAGE} accent="acc-wa">
      <Hero
        name="WhatsApp Automation"
        headline={
          <Headline
            tone={4}
            before="WhatsApp automation that turns"
            from="messages"
            between="into"
            to="bookings"
          />
        }
        lead={`${DEFINITION} It replies in seconds, books real slots and follows up, day and night.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.waDemo}>
              Try it on WhatsApp
            </Chat>
            <a className="hp-ghost" href="#story">
              See how it works
            </a>
          </>
        }
        claim="Our own number runs on it, so messaging us is the demo"
      >
        <LanguageDemo
          talks={TALKS}
          saved={["Calendar", "CRM", "Google Sheets"]}
        />
      </Hero>

      <Kept ground="white">
        <h2 className="hp-h2 blue">
          Can you reply your leads within seconds, at all times?
        </h2>
        <p className="prose kept-lead">
          Lunch breaks, the ride home, 11pm in bed. A message that waits until
          morning gives her all night to book somewhere else.
        </p>
        <DayRibbon />
      </Kept>

      <Kept id="story">
        <h2 className="hp-h2 blue">Watch one message become a visit</h2>
        <WaStory steps={STEPS} />
      </Kept>

      <Kept id="calculator" ground="pale">
        <h2 className="hp-h2 blue">Work out the revenue you could win back</h2>
        <p className="prose kept-lead">
          Move the sliders to match your business. It works out how many
          bookings go elsewhere while a message waits for a reply.
        </p>
        <LeakCalc
          cta={
            <a
              className="btn btn-act"
              href={WA.waDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              See how fast ours answers
            </a>
          }
        />
      </Kept>

      <Kept ground="white">
        <h2 className="hp-h2 blue">
          Your front desk&rsquo;s favourite new hire
        </h2>
        <div className="tiles">
          {TILES.map((t) => (
            <div className={`tile ${t.cls}`} key={t.title}>
              <div className="tile-demo" aria-hidden="true">
                {t.demo}
              </div>
              <h3 className="h3">{t.title}</h3>
              <p className="prose">{t.body}</p>
            </div>
          ))}
        </div>
      </Kept>

      <Kept>
        <div className="wa-official">
          <div>
            <h2 className="hp-h2 blue">
              Built on the official WhatsApp Business Platform
            </h2>
          </div>
          <ul className="wa-official-list">
            <li>
              <b>Meta&rsquo;s own API.</b> Not an unofficial tool that puts your
              number at risk of being banned.
            </li>
            <li>
              <b>One number, the whole team.</b> A shared inbox instead of one
              phone passed around the front desk.
            </li>
            <li>
              <b>Room to grow.</b> Broadcasts, templates and integrations that
              the WhatsApp Business app on a phone cannot do.
            </li>
          </ul>
        </div>
      </Kept>

      <Kept ground="blue">
        <div className="wa-demo-grid">
          <div>
            <p className="wa-demo-kicker">
              <span className="audit-dot" aria-hidden="true" />
              Live, any hour
            </p>
            <h2 className="hp-h2">The demo is our own number</h2>
            <p className="wa-demo-lead">
              Blueprint&rsquo;s WhatsApp runs on the same automation. Message it
              now, at any hour, ask it anything, and see how it answers and when
              it hands you to a person.
            </p>
            <a
              className="btn btn-act wa-demo-btn"
              href={WA.waDemo}
              target="_blank"
              rel="noopener noreferrer"
            >
              Message {SITE.whatsappDisplay}
            </a>
          </div>
          <ol className="wa-demo-try">
            <li>Ask what we do and what it costs</li>
            <li>Ask in Malay or Chinese</li>
            <li>Ask something only a person could answer</li>
          </ol>
        </div>
      </Kept>

      <Questions
        title="WhatsApp automation questions"
        items={PAGE.questions}
        href={WA.waDemo}
      />

      <Close
        title="Message us and try it"
        lead="Ask what we do, write in Malay or Chinese, or ask something only a person can answer."
      >
        <div className="hp-actions">
          <Chat className="hp-wa" href={WA.waDemo}>
            Try it on WhatsApp
          </Chat>
          <Chat className="hp-number" href={WA.waDemo}>
            {SITE.whatsappDisplay}
          </Chat>
        </div>
      </Close>
    </Page>
  );
}
