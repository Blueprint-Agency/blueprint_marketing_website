/**
 * Everything the home page says that is not layout.
 *
 * RULES
 * - Nothing here may be invented. Results are one client at a time, in that
 *   client's own numbers, never added up into an agency-wide figure.
 * - Results name the industry, NEVER the client (user, 2026-12-30). That covers
 *   this file, its comments and commit messages too: the repository is public.
 * - No starting price (user, 2026-12-30).
 * - Few words, plain business English (user, 2026-12-30). One short line per item.
 */
import { REPORTS } from "./home";
import { BRANDS } from "./logos";
import { SERVICES, serviceHref } from "./services";

/** What Blueprint is, in one sentence. Google and AI tools quote this line, so
    the hero, the FAQ and the structured data all start with it. */
export const DEFINITION = "Blueprint is a digital marketing agency in Malaysia.";

export const SOURCES = [
  { name: "Google SEO", colour: "#1D4A94" },
  { name: "Google Ads", colour: "#CF4019" },
  { name: "Meta Ads", colour: "#7B4BC2" },
  { name: "Past customers", colour: "#0E7A5A" },
];

/** Example conversations. The page labels them as illustrations. */
export const CHATS = [
  {
    kind: "clinic",
    who: "Your clinic",
    first: "Hi, can someone look at my acne this week?",
    reply: "Hi! Yes. The doctor is free Thursday 11:00am or Saturday 2:30pm. Which suits you?",
    then: "Thursday please",
    done: "Booked: acne consultation, Thursday 11:00am",
  },
  {
    kind: "studio",
    who: "Your studio",
    first: "Is there a beginner class this week?",
    reply: "Yes! Wednesday 7:00pm or Saturday 9:00am. Shall I save you a spot?",
    then: "Saturday please",
    done: "Booked: beginner class, Saturday 9:00am",
  },
  {
    kind: "product brand",
    who: "Your brand",
    first: "Which hood fits a 90cm hob?",
    reply: "Two of ours do. Would you like a quote, or to see them at the showroom?",
    then: "Showroom, Saturday",
    done: "Booked: showroom visit, Saturday 2:00pm",
  },
  {
    kind: "local service",
    who: "Your company",
    first: "My aircon is not cold. Can someone come tomorrow?",
    reply: "Yes. We have 10:00am or 3:00pm tomorrow. Which one works?",
    then: "3pm",
    done: "Booked: aircon service, tomorrow 3:00pm",
  },
];

/** The eight logos on the home page, in order. */
const LOGOS = ["vatti-malaysia", "kaiteki", "aq-energy", "persistence-chiro", "partglobal", "ttklia", "queuebee", "global-marque"];
export const WALL = LOGOS.map((slug) => BRANDS.find((b) => b.slug === slug)!);

/** One dot on the results charts, in ringgit. */
export const DOT = 5000;

/* Confirmed by the user, 2026-12-30: the confinement centre's RM20,000 is the
   total for all 6 months, and these results may be shown without names. */
export const SPENT_AND_BACK = [
  {
    who: "Confinement centre",
    when: "6 months, fully booked",
    channel: "Meta Ads",
    spent: 20000,
    back: 500000,
  },
  {
    who: "Aesthetic clinic",
    when: "14 months to October 2026",
    channel: "Google Ads",
    spent: 145603,
    back: 512741,
  },
];

const byId = (id: string, line: string) => ({
  id,
  name: SERVICES.find((s) => s.id === id)!.name,
  href: serviceHref(id),
  line,
});

export const BRING_IN = [
  byId("seo", "Rank for what your customers search"),
  byId("sem", "Reach people who are ready to buy"),
  byId("meta", "Facebook and Instagram ads"),
  byId("video", "Filmed at your business, with your team"),
  byId("web-design", "Websites that bring in enquiries"),
];

export const TURN_INTO_BOOKINGS = [
  byId("booking", "Online booking with automatic reminders"),
  byId("whatsapp", "Instant replies and follow-ups"),
  byId("custom", "CRM, apps and AI agents"),
];

export const ENGINES = [
  { name: "SEO", title: "Search engine optimisation", body: "Getting your pages found on Google." },
  { name: "AEO", title: "Answer engine optimisation", body: "Getting quoted in Google’s AI answers." },
  { name: "GEO", title: "Generative engine optimisation", body: "Getting named by ChatGPT and Gemini." },
];

/* Where clicks are still small, the page shows impressions instead (user,
   2026-12-30). Search Console daily figures: the average of the first 28 days
   and of the last 28, the same method as the clicks. */
const IMPRESSIONS: Record<string, { from: string; to: string; total: string }> = {
  "/home/report-3.webp": { from: "20", to: "1,100", total: "72,600" },
  "/home/report-4.webp": { from: "215", to: "2,100", total: "122,000" },
};

const bare = (s: string) => s.replace("about ", "");

/** The Search Console screenshots, shared with /our-brand. */
export const READINGS = REPORTS.map((r) => {
  const seen = IMPRESSIONS[r.img];
  return {
    who: r.who!,
    span: r.span,
    from: seen?.from ?? bare(r.from),
    to: seen?.to ?? bare(r.to),
    unit: seen ? "impressions a day" : "visits a day",
    img: r.img,
    width: r.geo.w,
    height: r.geo.h,
    alt: `Google Search Console report, ${r.who!.toLowerCase()}: ${r.total} clicks${seen ? ` and ${seen.total} impressions` : ""} in total, ${r.when}`,
  };
});

export const REBUILT = [
  {
    name: "Persistence Chiropractic",
    before: "/landing/persistence-before.webp",
    after: "/landing/persistence-after.webp",
    note: "Chiropractic and physiotherapy clinic, Cheras",
  },
  {
    name: "Vatti Malaysia",
    before: "/landing/vatti-home-before.webp",
    after: "/landing/vatti-home-after.webp",
    note: "Kitchen appliance brand",
  },
  {
    name: "Kaiteki",
    before: "/landing/kaiteki-home-before.webp",
    after: "/landing/kaiteki-home-after.webp",
    note: "Skin and aesthetic clinic",
  },
];

export const WHO = [
  ["Clinics", "Treatment pages, booking and after-hours replies"],
  ["Studios", "Class booking, memberships and reminders"],
  ["Product brands", "Search ads, shopping ads and product pages"],
  ["Local services", "SEO, quotation forms and follow-up"],
];

export const STEPS = [
  ["WhatsApp us", "Tell us about your business."],
  ["We review", "We check your website, ads and enquiries."],
  ["We build", "The team that advises you does the work."],
  ["We report", "You get a plain monthly report."],
];

/** Shown on the page and repeated word for word in the structured data. */
export const QUESTIONS = [
  {
    q: "What does Blueprint do?",
    a: `${DEFINITION} We run SEO, Google Ads and Meta Ads, produce videos, and build websites, booking systems, WhatsApp automation and custom software.`,
  },
  {
    q: "How much does digital marketing cost in Malaysia?",
    a: "It depends on the work and your ad budget. We review your business first, then send a quote. If we are not right for your budget, we will say so.",
  },
  {
    q: "Should I start with SEO or Google Ads?",
    a: "Choose Google Ads if you need enquiries now. SEO takes months, but you do not pay for each click. Run both if you can.",
  },
  {
    q: "How long does SEO take to work?",
    a: "Months. How many depends on your website today, so we review it before giving you a timeline.",
  },
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO gets you found on Google. AEO gets you quoted in Google’s AI answers. GEO gets you named by AI tools such as ChatGPT and Gemini.",
  },
  {
    q: "Can I hire you for just one service?",
    a: "Yes. Many clients start with SEO or WhatsApp automation and add more later.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes. Our clients are owner-run companies in Malaysia and Singapore.",
  },
];
