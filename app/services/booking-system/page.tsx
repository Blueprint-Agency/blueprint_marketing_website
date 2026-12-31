import type { Viewport } from "next";
import Headline from "@/components/landing/Headline";
import Plans from "@/components/landing/Plans";
import { Matrix, Rivals } from "@/components/landing/PlanTables";
import SeatDemo from "@/components/landing/SeatDemo";
import { Close, Hero, Page, Points, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { ADDONS, PLANS, ringgit } from "@/lib/pricing";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { SITE, WA } from "@/lib/site";

/**
 * Reserve Today, the booking platform. The one service with published prices: it
 * is a product, the same for everyone (lib/pricing.ts). It has no app in the
 * stores and builds no websites, and the questions say so.
 */

const DEFINITION = "Reserve Today is Blueprint’s online booking system for studios and clinics in Malaysia.";
const LOWEST = `RM${ringgit(PLANS[0].monthly!)}`;
/* Hardly searched: "booking system malaysia" 10 times a month (Ubersuggest,
   December 2026). The title says what it is and who it is for. */
const PAGE: ServicePage = {
  path: "/services/booking-system",
  name: "Booking Systems",
  type: "Online booking system",
  title: "Booking System for Studios and Clinics in Malaysia | Blueprint",
  description: `${DEFINITION} From ${LOWEST} a month, with no fee per booking.`,
  definition: DEFINITION,
  questions: [
    {
      q: "What is Reserve Today?",
      a: `${DEFINITION} Customers book and pay on your own web address, and your team runs classes, staff and payroll behind it.`,
    },
    {
      q: "Are there fees for each booking, member or sale?",
      a: "No. You pay the plan price only. Card and e-wallet fees go to the payment provider.",
    },
    {
      q: "How much does a second location cost?",
      a: "Nothing extra within your plan. Studio covers two locations and Group covers five. Above five, we send a quote.",
    },
    {
      q: "Is there a free trial?",
      a: "No. We give you a demo with your own timetable, so you can see your real week in it before you decide.",
    },
    {
      q: "Is there a mobile app for my members?",
      a: "There is no app in the app stores. Members book on the web and can add it to their phone’s home screen.",
    },
    {
      q: "Does it include a website?",
      a: "No. It covers booking, payment and member accounts. We build websites as a separate service, and the two work together.",
      more: ["See web design", "/services/web-design"],
    },
    {
      q: "Can you move my members from another system?",
      a: `Yes, for a one-time fee of ${ADDONS[0].price.replace("RM ", "RM").replace("to ", "to RM")}. We bring over members, credit balances, active packages and future bookings.`,
    },
    {
      q: "Who owns the data?",
      a: "You do. You can ask for a CSV export on any plan, and we never delete your records because of a plan’s report limit.",
    },
    {
      q: "Can I use my own domain?",
      a: "Every plan has its own address on our domain. Your own domain is included in the Group plan.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

const TRADES = [
  "Yoga studios",
  "Pilates",
  "Group fitness",
  "Strength training",
  "Gyms with classes",
  "Spin and cycling",
  "Bootcamps and HIIT",
  "Personal training",
  "Massage and spa",
  "Wellness centres",
  "Aesthetic clinics",
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="sp-list">
      {items.map((i) => (
        <li key={i}>{i}</li>
      ))}
    </ul>
  );
}

export default function BookingSystemPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="Booking Systems"
        headline={<Headline tone={4} before="A booking system that turns" from="interest" between="into" to="bookings" />}
        lead={`${DEFINITION} It also runs your credits, memberships, staff leave and payroll.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.booking}>
              Book a demo
            </Chat>
            <a className="hp-ghost" href="#pricing">
              See prices
            </a>
          </>
        }
        claim={
          <>
            <strong>From {LOWEST} a month</strong>, with no fee per booking or member
          </>
        }
      >
        <SeatDemo
          credits={8}
          classes={[
            { time: "7:00am", name: "Vinyasa", seats: 10, taken: 6 },
            { time: "9:30am", name: "Reformer", seats: 8, taken: 7 },
            { time: "12:15pm", name: "Hatha", seats: 10, taken: 3 },
            { time: "6:30pm", name: "Flow", seats: 10, taken: 10 },
          ]}
        />
      </Hero>

      <section id="tour" className="hp-white">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">One system, two sides</h2>
          <div className="hp-services">
            <div>
              <h3 className="hp-h3">For your customers</h3>
              <List
                items={[
                  "Book classes at any hour",
                  "Buy credits, packages and memberships",
                  "Pay by card, FPX, DuitNow or Touch ’n Go",
                  "Get confirmations and reminders by email",
                  "Check in with a QR code",
                ]}
              />
            </div>
            <div className="hp-panel">
              <h3 className="hp-h3">For your team</h3>
              <List
                items={[
                  "Every class, room and teacher in one schedule",
                  "Customers and their balances",
                  "Staff leave that blocks the timetable",
                  "Payroll and commission from attendance",
                  "Retail products and sales reports",
                ]}
              />
            </div>
          </div>
          <p className="hp-note">Leave, payroll and retail start from the Studio plan.</p>
        </div>
      </section>

      <section className="hp-wrap hp-band">
        <h2 className="hp-h2 blue hp-solo">The manual work it takes over</h2>
        <Points
          items={[
            ["Timetables", "Update once, and customers see it."],
            ["Packages", "Balances go down by themselves with each booking."],
            ["Expiring credits", "Tracked for every member."],
            ["Teacher leave", "Approved leave closes the class before anyone books."],
            ["Payroll", "Worked out from attendance."],
            ["Second studio", "Add it to the same system, on the same bill."],
          ]}
        />
        <h3 className="hp-h3 sp-trades-head">Made for</h3>
        <ul className="sp-trades">
          {TRADES.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </section>

      <section className="hp-pale">
        <div className="hp-wrap hp-band">
          <div className="hp-head">
            <h2 className="hp-h2 blue">Your second studio is included</h2>
            <p>Studio covers two locations and Group covers five, with no charge for each outlet.</p>
          </div>
          <Rivals />
        </div>
      </section>

      <section id="pricing" className="hp-wrap hp-band">
        <Plans href={WA.booking} />
        <p className="sp-after">
          Payment processing is separate and goes to the card provider. Moving your data from another system is a one-time{" "}
          {ADDONS[0].price.replace("RM ", "RM").replace("to ", "to RM")}.
        </p>
        <Matrix />
      </section>

      <Questions title="Booking system questions" items={PAGE.questions} href={WA.booking} />

      <Close title="See it with your own timetable" lead="We set up the demo with your classes, packages and teachers.">
        <div className="hp-actions">
          <Chat className="hp-wa" href={WA.booking}>
            Book a demo
          </Chat>
          <Chat className="hp-number" href={WA.booking}>
            {SITE.whatsappDisplay}
          </Chat>
        </div>
      </Close>
    </Page>
  );
}
