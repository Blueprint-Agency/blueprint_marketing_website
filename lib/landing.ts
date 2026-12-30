/**
 * Everything the home page says that is not layout.
 *
 * RULES
 * - Nothing here may be invented. Results are one client at a time, in that
 *   client's own numbers, never added up into an agency-wide figure.
 * - Results name the industry, NEVER the client (user, 2026-12-30). That covers
 *   this file, its comments and commit messages too: the repository is public.
 * - No starting price (user, 2026-12-30).
 */
import { REPORTS } from "./home";
import { BRANDS } from "./logos";
import { SERVICES, serviceHref } from "./services";

/** What Blueprint is, in one sentence. Google and AI tools quote this line, so
    the FAQ and the structured data start from it, and the headline says the same. */
export const DEFINITION = "Blueprint is a digital marketing agency in Malaysia.";

export const SOURCES = [
  { name: "Google SEO", colour: "#1D4A94", act: "Searches “{ask}”" },
  { name: "Google Ads", colour: "#CF4019", act: "Clicks your ad" },
  { name: "Meta Ads", colour: "#7B4BC2", act: "Sees your video" },
  { name: "Coming back", colour: "#0E7A5A", act: "Gets a reminder" },
];

/** Example conversations. The page labels them as illustrations. */
export const CHATS = [
  {
    kind: "clinic",
    who: "Your clinic",
    ask: "acne clinic near me",
    first: "Hi, can someone look at my acne this week?",
    reply: "Hi! Yes. The doctor is free Thursday 11:00am or Saturday 2:30pm. Which suits you?",
    then: "Thursday please",
    done: "Booked: acne consultation, Thursday 11:00am",
  },
  {
    kind: "studio",
    who: "Your studio",
    ask: "yoga class near me",
    first: "Is there a beginner class this week?",
    reply: "Yes! Wednesday 7:00pm or Saturday 9:00am. Shall I save you a spot?",
    then: "Saturday please",
    done: "Booked: beginner class, Saturday 9:00am",
  },
  {
    kind: "product brand",
    who: "Your brand",
    ask: "best cooker hood",
    first: "Which hood fits a 90cm hob?",
    reply: "Two of ours do. Would you like a quote, or to see them at the showroom?",
    then: "Showroom, Saturday",
    done: "Booked: showroom visit, Saturday 2:00pm",
  },
  {
    kind: "local service",
    who: "Your company",
    ask: "aircon service near me",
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

export const SPENT_AND_BACK = [
  {
    who: "Confinement centre",
    when: "Fully booked in 6 months",
    channel: "Meta Ads",
    spent: 20000,
    back: 500000,
  },
  {
    who: "Aesthetic clinic",
    when: "14 months, September 2025 to October 2026",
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
  byId("seo", "Show up when someone nearby searches for what you sell."),
  byId("sem", "Reach people ready to buy, from the day it is switched on."),
  byId("meta", "Facebook and Instagram ads that reach people before they search."),
  byId("video", "Real footage of your place, your people and your work."),
  byId("web-design", "A website that answers the question and asks for the booking."),
];

export const TURN_INTO_BOOKINGS = [
  byId("booking", "Customers book their own slot, at any hour, with reminders that cut no-shows."),
  byId("whatsapp", "Replies the moment someone messages, offers real slots and follows up."),
  byId("custom", "A CRM, an app or an AI agent, for when you have outgrown spreadsheets."),
];

export const ENGINES = [
  {
    name: "SEO",
    title: "Get found on Google.",
    body: "Search engine optimisation gets your pages shown when someone searches for what you sell. We build one page for each service and each branch.",
  },
  {
    name: "AEO",
    title: "Get quoted in Google’s AI answers.",
    body: "Answer engine optimisation puts a plain answer at the top of each page, marked up so Google can lift it.",
  },
  {
    name: "GEO",
    title: "Get named by ChatGPT and Gemini.",
    body: "Generative engine optimisation gives AI tools clear, checkable facts: where you are, what it costs, who it suits.",
  },
];

const upper = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** The Search Console screenshots, shared with /our-brand. */
export const READINGS = REPORTS.map((r) => ({
  who: r.who!,
  span: r.span,
  move: `${upper(r.from)} to ${r.to.replace("about ", "")} a day`,
  img: r.img,
  width: r.geo.w,
  height: r.geo.h,
  alt: `Google Search Console report, ${r.who!.toLowerCase()}: ${r.total} clicks in total, ${r.when}`,
}));

export const REBUILT = [
  {
    name: "Persistence Chiropractic",
    before: "/landing/persistence-before.webp",
    after: "/landing/persistence-after.webp",
    note: "A chiropractic and physiotherapy clinic in Cheras. The new site says where it is, who works there and what it treats.",
  },
  {
    name: "Vatti Malaysia",
    before: "/landing/vatti-home-before.webp",
    after: "/landing/vatti-home-after.webp",
    note: "A kitchen appliance brand. We rebuilt the site on the same page addresses, to protect the search work already done.",
  },
  {
    name: "Kaiteki",
    before: "/landing/kaiteki-home-before.webp",
    after: "/landing/kaiteki-home-after.webp",
    note: "A skin and aesthetic clinic. The new site starts from the patient’s concern, not a list of treatments.",
  },
];

export const WHO = [
  {
    name: "Clinics and aesthetics",
    problem: "Patients search a treatment by name and land on a competitor. The ones who do message you come in after hours.",
    build: "A page for every treatment, a booking system, and WhatsApp replies at 11pm.",
  },
  {
    name: "Studios and classes",
    problem: "Getting the first visit is one job. Getting the tenth is another, and you have no time for the follow-up.",
    build: "Local SEO, class booking and memberships, and reminders that bring people back.",
  },
  {
    name: "Product brands",
    problem: "Shoppers compare you with three other brands. Whoever replies first and looks most trustworthy wins.",
    build: "Search and shopping ads, product pages built to convert, and every enquiry in one place.",
  },
  {
    name: "Local and installation services",
    problem: "People research for weeks before they commit. Leads go cold between the first enquiry and the quotation.",
    build: "SEO for the questions they ask, quotation forms on your site, and automatic follow-up.",
  },
];

export const STEPS = [
  ["You tell us what you run", "Send a WhatsApp message. We ask where people seem to drop off."],
  ["We look before we sell", "We check your website, ads and enquiries, and find what pays back first."],
  ["We build it", "The same team that recommends the work builds it."],
  ["You see what moved", "A monthly report in plain language, matched to your bookings."],
];

/** Shown on the page and repeated word for word in the structured data. */
export const QUESTIONS = [
  {
    q: "What does Blueprint do?",
    a: `${DEFINITION.slice(0, -1)} that also builds business systems. We run SEO, Google Ads, Meta Ads, video and web design, and we build booking systems, WhatsApp automation and custom software.`,
  },
  {
    q: "How much does digital marketing cost in Malaysia?",
    a: "It depends on what needs building and how much you want to spend on ads. We look at your business first, then give you a quote for exactly that work. If we are not right for your budget, we say so.",
  },
  {
    q: "Should I start with SEO or Google Ads?",
    a: "Start with Google Ads if you need enquiries now, because ads work as soon as they are switched on. Start SEO alongside it if you can, because it takes months to build but you don’t pay for each click.",
  },
  {
    q: "How long does SEO take to work?",
    a: "SEO builds over months, not weeks. How many depends on where your website stands today, so we look at it before giving you a timeline.",
  },
  {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO gets you found on Google. AEO gets you quoted in Google’s AI answers. GEO gets you named by AI tools such as ChatGPT and Gemini. All three need clear pages with true, checkable facts.",
  },
  {
    q: "Can I hire you for just one service?",
    a: "Yes. Many jobs start with one piece, usually SEO or WhatsApp automation, and grow once it is working.",
  },
  {
    q: "Do you work with small businesses?",
    a: "Yes. Our clients are owner-run companies in Malaysia and Singapore, including clinics, product brands, a solar company and a yoga studio.",
  },
];
