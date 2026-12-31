import type { Viewport } from "next";
import Link from "next/link";
import Headline from "@/components/landing/Headline";
import Industries, { type Industry } from "@/components/landing/Industries";
import { Close, Hero, Page, Points, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import ToolsDemo, { type ToolsExample } from "@/components/landing/ToolsDemo";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { SITE, WA } from "@/lib/site";

/**
 * CRM, apps, AI agents and internal tools. Everything here is something we CAN
 * build: no project may be shown or implied (user, 2026-10-08). Ownership is
 * agreed per project, and there is a monthly maintenance plan after launch.
 */

const DEFINITION = "Blueprint builds custom CRMs, apps and AI agents for businesses in Malaysia.";
/* "crm malaysia" 210 searches a month, "software development company malaysia"
   110 (Ubersuggest, December 2026). */
const PAGE: ServicePage = {
  path: "/custom-solutions",
  name: "Custom Solutions",
  type: "Custom software development",
  title: "Custom CRM and Software Development in Malaysia | Blueprint",
  description:
    "Blueprint builds custom CRMs, apps and AI agents for businesses in Malaysia that have outgrown spreadsheets. Start with a free consultation.",
  definition: DEFINITION,
  questions: [
    {
      q: "What can you build?",
      a: `${DEFINITION} We also build customer portals, dashboards and tools for your staff.`,
    },
    {
      q: "Do you build everything from scratch?",
      a: "No. We write custom code where your business needs it and use existing software where it already works well.",
    },
    {
      q: "My industry is not listed. Can you help?",
      a: "Very likely. Tell us how your business runs today and we will tell you what is worth building.",
    },
    {
      q: "Who owns the system?",
      a: "It depends on the project. We agree with you who holds the code, data and accounts before we start.",
    },
    {
      q: "What happens after launch?",
      a: "A monthly maintenance plan covers support, fixes and small changes.",
    },
    {
      q: "Can it connect to what we already use?",
      a: "In most cases, yes: WhatsApp, calendars, spreadsheets, payment and accounting tools. We check each one before we quote.",
      more: ["See WhatsApp automation", "/whatsapp-automation-for-local-businesses"],
    },
    {
      q: "How much does it cost and how long does it take?",
      a: "Both depend on what we build. You get a scope and a quote before any work starts.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

const EXAMPLES: ToolsExample[] = [
  {
    kind: "clinic",
    pairs: [
      ["WhatsApp chats", "Patient records"],
      ["Punch cards", "Packages and credits"],
      ["Paper forms", "Digital consent forms"],
      ["Reports by message", "Daily report by branch"],
    ],
  },
  {
    kind: "product brand",
    pairs: [
      ["Orders by phone", "Dealer orders"],
      ["Warranty cards", "Warranty registration"],
      ["A repair whiteboard", "Repair tracking"],
      ["Stock spreadsheets", "Stock by showroom"],
    ],
  },
  {
    kind: "sales team",
    pairs: [
      ["A lead spreadsheet", "Sales pipeline"],
      ["Quotes in Word", "Quotation builder"],
      ["A shared calendar", "Site visits"],
      ["Follow-up by memory", "Automatic follow-ups"],
    ],
  },
  {
    kind: "studio",
    pairs: [
      ["Another platform", "Your own member app"],
      ["Stamp cards", "Loyalty and referrals"],
      ["Payroll spreadsheets", "Instructor pay"],
      ["Reports by message", "Reports by studio"],
    ],
  },
];

const INDUSTRIES: Industry[] = [
  {
    name: "Clinics and wellness",
    modules: [
      ["Patient CRM", "Every enquiry, visit and follow-up in one place.", "WhatsApp chats and a front desk notebook"],
      ["Packages and credits", "Sessions sold, used and left, at every branch.", "punch cards and spreadsheets"],
      ["Digital records", "Forms, consent and photos filled in on a tablet.", "paper forms"],
      ["Visit reminders", "Patients hear from you when the next visit is due.", "staff remembering to follow up"],
      ["Branch dashboard", "Revenue, bookings and schedules by outlet.", "end-of-day WhatsApp reports"],
      ["AI enquiry assistant", "Answers from your approved information and books consultations.", "the same questions answered by hand"],
    ],
  },
  {
    name: "Retail and product brands",
    modules: [
      ["Dealer portal", "Dealers check stock and order at any hour.", "phone calls and emailed price lists"],
      ["Warranty registration", "Customers scan a QR code to register.", "paper warranty cards"],
      ["Repair tracking", "Each job assigned, tracked and updated.", "a whiteboard and phone calls"],
      ["Stock and orders", "Warehouse, showrooms and dealers in one view.", "separate spreadsheets"],
      ["Sales CRM", "Showroom, event and online leads given to the right person.", "leads written on brochures"],
      ["AI product assistant", "Answers questions on specifications and stock from your catalogue.", "sales staff repeating the same answers"],
    ],
  },
  {
    name: "Property and big-ticket sales",
    modules: [
      ["Sales pipeline", "Every lead, its owner and the next step.", "a spreadsheet one person understands"],
      ["Quotation builder", "Branded quotes from your own price list.", "quotes rebuilt in Word"],
      ["Site visits", "Booked and assigned, with photos and notes attached.", "a shared calendar and a camera roll"],
      ["Follow-up messages", "Sent over weeks, to match each customer’s stage.", "remembering to call back"],
      ["AI lead check", "Asks budget, timing and location before your team calls.", "calls with people who will not buy"],
      ["Customer portal", "Customers see their project’s progress.", "weekly messages asking for updates"],
    ],
  },
  {
    name: "Studios and memberships",
    modules: [
      ["Member app", "Members book and pay under your name.", "another company’s platform"],
      ["Loyalty and referrals", "Points and rewards for members and their friends.", "stamp cards"],
      ["Renewals", "Reminders before a membership ends.", "finding out months later"],
      ["Instructor dashboard", "Schedules, class sizes and pay.", "a month-end spreadsheet"],
      ["Reports by studio", "Members, classes and revenue side by side.", "reports collected one by one"],
      ["AI front desk", "Answers class and price questions and books trials.", "staff replying after closing"],
    ],
    note: (
      <>
        Need class booking, credits and QR check-in? Our <Link href="/services/booking-system">booking system</Link> already
        does that.
      </>
    ),
  },
];

const STEPS: [string, string, string][] = [
  ["Audit", "We sit with your team and map how work flows today.", "A map of how you work"],
  ["Plan", "We decide what to build and what existing software can do.", "A scope and a quote"],
  ["Build", "We build in stages, so your team can start using it early.", "A working system"],
  ["Maintain", "A monthly plan covers support, fixes and changes.", "A system that keeps up"],
];

export default function CustomSolutionsPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="Custom Solutions"
        headline={
          <Headline tone={1} before="Custom software that turns" from="spreadsheets" between="into" to="systems" />
        }
        lead={`${DEFINITION} One system for the work now spread across chats, paper and Excel.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.customConsult}>
              Book a free consultation
            </Chat>
            <a className="hp-ghost" href="#industries">
              See examples
            </a>
          </>
        }
      >
        <ToolsDemo examples={EXAMPLES} />
      </Hero>

      <section id="industries" className="hp-white">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2 blue">What we can build for you</h2>
            <p>Choose one, or join several into one system.</p>
          </div>
          <Industries items={INDUSTRIES} />
        </div>
      </section>

      <section className="hp-wrap hp-band">
        <h2 className="hp-h2 blue hp-solo">Four kinds of system</h2>
        <Points
          across={4}
          items={[
            ["CRM", "Every lead, its stage and the next follow-up."],
            ["Web and mobile apps", "For customers to book and buy, or for staff on the move."],
            ["AI agents", "For repeated work, with a person where it matters."],
            ["Internal tools", "Operations, stock, branches and reports."],
          ]}
        />
      </section>

      <section className="hp-pale">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">How a project runs</h2>
          <ol className="sp-points" data-across={4}>
            {STEPS.map(([name, line, get], i) => (
              <li key={name}>
                <h3 className="hp-h3">
                  {i + 1}. {name}
                </h3>
                <p>{line}</p>
                <p className="sp-was">You get: {get}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Questions title="Custom software questions" items={PAGE.questions} href={WA.customConsult} />

      <Close
        title="Start with a free consultation"
        lead="Tell us how your business runs today. We will tell you what is worth building and what is not."
      >
        <div className="hp-actions">
          <Chat className="hp-wa" href={WA.customConsult}>
            WhatsApp us
          </Chat>
          <Chat className="hp-number" href={WA.customConsult}>
            {SITE.whatsappDisplay}
          </Chat>
        </div>
      </Close>
    </Page>
  );
}
