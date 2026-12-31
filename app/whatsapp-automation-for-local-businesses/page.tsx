import type { Viewport } from "next";
import Headline from "@/components/landing/Headline";
import LanguageDemo, { type Talk } from "@/components/landing/LanguageDemo";
import Leak from "@/components/landing/Leak";
import { Close, Hero, Page, Points, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { SITE, WA } from "@/lib/site";

/**
 * WhatsApp automation. What it does was confirmed by the user, 2026-10-08: the
 * official platform, three languages, set flows plus AI plus a person, calendars,
 * CRMs and Google Sheets, and Blueprint's own number running it. No client
 * figures were supplied, so the proof is the demo and the reader's own estimate.
 */

const DEFINITION = "Blueprint sets up WhatsApp automation for businesses in Malaysia.";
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
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

/** One example, three languages. The price belongs to the example. */
const TALKS: Talk[] = [
  {
    lang: "en",
    name: "English",
    first: "Hi, how much is a facial? Any slot tomorrow?",
    reply: "Hi! It is RM168 for 60 minutes. Tomorrow in Bangsar we have 11:00am, 2:30pm or 6:00pm. Which suits you?",
    then: "6pm please",
    done: "Booked: facial, tomorrow 6:00pm",
  },
  {
    lang: "ms",
    name: "Bahasa Melayu",
    first: "Hai, berapa harga facial? Ada slot esok?",
    reply: "Hai! RM168 untuk 60 minit. Esok di Bangsar ada slot 11:00 pagi, 2:30 petang atau 6:00 petang. Pukul berapa yang sesuai?",
    then: "6 petang ya",
    done: "Ditempah: facial, esok 6:00 petang",
  },
  {
    lang: "zh-Hans",
    name: "中文",
    first: "你好，面部护理多少钱？明天有位吗？",
    reply: "你好！60 分钟 RM168。明天 Bangsar 分行有上午 11:00、下午 2:30 和傍晚 6:00。您方便哪个时间？",
    then: "6 点，谢谢",
    done: "已预约：面部护理，明天傍晚 6:00",
  },
];

const STORY = [
  ["11:42 pm", "A customer asks for a price", "It replies in seconds, in the customer’s language."],
  ["11:42 pm", "It asks which branch and service", "The enquiry goes to the right place."],
  ["11:43 pm", "It offers times and books one", "The times come from your real calendar."],
  ["11:43 pm", "It saves the details", "To your calendar, CRM and Google Sheets."],
  ["9:00 am", "It sends a reminder", "Customers who went quiet get a follow-up."],
  ["Any time", "Your team steps in", "Questions that need a person go to whoever is on duty."],
];

export default function WhatsAppAutomationPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="WhatsApp Automation"
        headline={
          <Headline tone={4} before="WhatsApp automation that turns" from="messages" between="into" to="bookings" />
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
        <LanguageDemo talks={TALKS} saved={["Calendar", "CRM", "Google Sheets"]} />
      </Hero>

      <section id="story" className="hp-white">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">One message, start to finish</h2>
          <ol className="sp-pages sp-story">
            {STORY.map(([time, title, line]) => (
              <li key={title}>
                <p>{time}</p>
                <h3 className="hp-h3">{title}</h3>
                <p>{line}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="calculator" className="hp-pale">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2 blue">What slow replies cost you</h2>
            <p>Move the sliders to match your business.</p>
          </div>
          <Leak />
        </div>
      </section>

      <section className="hp-wrap hp-band">
        <h2 className="hp-h2 blue hp-solo">Built on the official WhatsApp Business Platform</h2>
        <Points
          items={[
            ["Meta’s own system", "Unofficial tools can get your number banned."],
            ["One number, whole team", "Everyone replies from a shared inbox."],
            ["Messages to past customers", "Send offers and news to people who have bought from you."],
          ]}
        />
      </section>

      <Questions title="WhatsApp automation questions" items={PAGE.questions} href={WA.waDemo} />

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
