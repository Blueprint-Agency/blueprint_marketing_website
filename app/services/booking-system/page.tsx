import type { Viewport } from "next";
import {
  ArrowRight,
  Building2,
  Calculator,
  CalendarDays,
  Check,
  FileSpreadsheet,
  Hourglass,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";
import Kept from "@/components/landing/Kept";
import FeatureCarousel from "@/components/ui/feature-carousel";
import BookingHero from "@/components/v2/BookingHero";
import Compare from "@/components/v2/Compare";
import Pricing from "@/components/v2/Pricing";
import ScrollHighlight from "@/components/v2/ScrollHighlight";
import TwoSystems from "@/components/v2/TwoSystems";
import { PAINS } from "@/lib/booking";
import { Close, Hero, Page, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { ADDONS, PLANS, ringgit } from "@/lib/pricing";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { SITE, WA } from "@/lib/site";

/**
 * Reserve Today, the booking platform. The one service with published prices: it
 * is a product, the same for everyone (lib/pricing.ts). It has no app in the
 * stores and builds no websites, and the questions say so.
 */

const DEFINITION =
  "Reserve Today is Blueprint’s online booking system for studios and clinics in Malaysia.";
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
export const viewport: Viewport = {
  themeColor: "#EEF1F3",
  colorScheme: "light",
};

const PAIN_ART: Record<
  string,
  {
    icon: LucideIcon;
    tilt: number;
    dy: number;
    dur: number;
    delay: number;
    tint: string;
  }
> = {
  timetable: {
    icon: CalendarDays,
    tilt: -4,
    dy: 10,
    dur: 6.2,
    delay: 0,
    tint: "brand",
  },
  packages: {
    icon: FileSpreadsheet,
    tilt: 3,
    dy: -18,
    dur: 7.1,
    delay: -2.4,
    tint: "act",
  },
  expiry: {
    icon: Hourglass,
    tilt: -2,
    dy: 22,
    dur: 5.6,
    delay: -1.1,
    tint: "warm",
  },
  leave: {
    icon: MessageCircle,
    tilt: 5,
    dy: -6,
    dur: 6.8,
    delay: -3.3,
    tint: "act",
  },
  payroll: {
    icon: Calculator,
    tilt: -5,
    dy: 16,
    dur: 7.4,
    delay: -0.6,
    tint: "violet",
  },
  second: {
    icon: Building2,
    tilt: 2,
    dy: -14,
    dur: 6.0,
    delay: -4.2,
    tint: "brand",
  },
};

const ASSURANCES = [
  "One published price list",
  "No per-booking or per-member fee",
  "Runs on your own address",
];

export default function BookingSystemPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="Booking Systems"
        headline={<h1>Your calendar is the business</h1>}
        lead={`${DEFINITION} It runs the classes, the credits, the memberships, the staff leave, the payroll and the shop, at a price you can read before you talk to anybody.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.booking}>
              Book a demo
            </Chat>
            <a className="hp-ghost" href="#pricing">
              See the price
            </a>
          </>
        }
        after={
          <ul className="kept-ticks">
            {ASSURANCES.map((a) => (
              <li key={a}>
                <Check size={18} strokeWidth={3} aria-hidden="true" />
                {a}
              </li>
            ))}
          </ul>
        }
      >
        <div className="kept">
          <BookingHero />
        </div>
      </Hero>

      <Kept ground="white">
        <div className="col">
          <h2 className="hp-h2 blue">
            Tired of doing all{" "}
            <ScrollHighlight>the manual work</ScrollHighlight>?
          </h2>
          <p className="prose kept-lead">
            Every one of these needs a person to remember it, and the person is
            you.
          </p>
        </div>

        <ul className="pn">
          {PAINS.map((p) => {
            const art = PAIN_ART[p.id];
            const Icon = art.icon;
            return (
              <li
                className="pn-item"
                key={p.id}
                data-tint={art.tint}
                style={
                  {
                    "--tilt": `${art.tilt}deg`,
                    "--dy": `${art.dy}px`,
                    "--dur": `${art.dur}s`,
                    "--delay": `${art.delay}s`,
                  } as React.CSSProperties
                }
              >
                <div className="pn-card">
                  <span className="pn-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.75} />
                  </span>
                  <span className="pn-label">{p.label}</span>
                </div>
              </li>
            );
          })}
        </ul>
      </Kept>

      <Kept id="who">
        <div className="col">
          <h2 className="hp-h2 blue">One system for your local business</h2>
          <p className="prose kept-lead">
            Fifteen trades on this list, and one system underneath all of them.
            Classes and appointments on the same schedule. Credits, packages and
            unlimited memberships. A checkout that takes card, FPX, DuitNow and
            Touch &rsquo;n Go, QR check-in at the door, and the whole thing
            running on an address of your own.
          </p>
        </div>
        <FeatureCarousel />
      </Kept>

      <Kept id="tour" ground="pale">
        <div className="col ts-head">
          <h2 className="hp-h2 blue">Built for your members and your team</h2>
          <p className="prose kept-lead">
            Two systems on one platform. Your customers get a booking site of
            their own, and you get the admin system that runs everything behind
            it.
          </p>
        </div>

        <TwoSystems />

        <p className="small svt-note">
          Both screens are drawn here rather than captured from a live account,
          and the names in them are invented. Leave, payroll and some admin
          tools depend on the plan; the price list below shows which.
        </p>
      </Kept>

      <Kept>
        <div className="bkcta">
          <div className="bkcta-copy">
            <h2 className="hp-h2">
              Want to see it against your own timetable?
            </h2>
            <p className="bkcta-p">
              A demo runs on your actual week rather than an empty account, so
              you can see it hold everything you already run.
            </p>
            <ul className="bkcta-checks">
              {["Your class types", "Your packages", "Your teachers"].map(
                (c) => (
                  <li key={c}>
                    <Check size={15} strokeWidth={3} aria-hidden="true" />
                    {c}
                  </li>
                ),
              )}
            </ul>
            <div className="bkcta-actions">
              <a
                className="btn btn-act"
                href={WA.booking}
                target="_blank"
                rel="noopener noreferrer"
              >
                Book a demo
                <ArrowRight size={18} strokeWidth={2.2} aria-hidden="true" />
              </a>
              <a className="btn btn-ghost-dark" href="#pricing">
                See the price
              </a>
            </div>
          </div>

          <div className="bkcta-art" aria-hidden="true">
            <div className="bkcta-week">
              {["Mon", "Tue", "Wed", "Thu", "Fri"].map((d) => (
                <span className="bkcta-day" key={d}>
                  {d}
                </span>
              ))}
              {[
                ["Vinyasa", "07:00", 1],
                ["Reformer", "09:30", 0],
                ["Vinyasa", "07:00", 0],
                ["Reformer", "09:30", 2],
                ["Flow", "07:00", 0],
                ["Hatha", "18:30", 0],
                ["Yin", "19:00", 2],
                ["Private", "12:15", 1],
                ["Barre", "18:30", 0],
                ["Flow", "18:30", 1],
              ].map(([n, t, k], i) => (
                <span className={`bkcta-slot k${k}`} key={i}>
                  <b>{t}</b>
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>
      </Kept>

      <Kept ground="white">
        <div className="col">
          <h2 className="hp-h2 blue">
            Most of them charge you again for the second room
          </h2>
          <p className="prose kept-lead">
            We start lower than every platform in this table. What is different
            is what happens on the day you open the second one: here a location
            is an allowance the plan already covers, and almost everywhere else
            it is a multiplier.
          </p>
        </div>

        <Compare />
      </Kept>

      <Pricing ctaHref={WA.booking} />

      <Questions
        title="Booking system questions"
        items={PAGE.questions}
        href={WA.booking}
      />

      <Close
        title="See it with your own timetable"
        lead="We set up the demo with your classes, packages and teachers."
      >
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
