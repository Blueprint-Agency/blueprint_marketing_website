/**
 * Everything /our-brand says and shows that is not layout. It was the home page
 * until 2026-12-30; the home page now reads lib/landing.ts, and shares REPORTS.
 *
 * The page is one story told by one set of dots: the crowd in the film is
 * scanned, coloured by where each person came from, routed into a business's
 * website, built into a building, plotted as a real report, and gathered into
 * the name. components/home/engine.ts draws it; this file feeds it.
 *
 * NOTHING HERE MAY BE INVENTED. One thing is not real yet, and it is marked on
 * the page while DRAFT is on: KINDS[].mix, the share of customers per channel,
 * is an example. The public page says so in plain words until real data
 * replaces it.
 */

/** Notes to ourselves show in development and on Vercel previews, never live. */
export const DRAFT = process.env.NEXT_PUBLIC_DRAFT === "1";

export type Rgb = readonly [number, number, number];

/** 0 ink, 1 Google SEO, 2 Google Ads, 3 Facebook Ads, 4 coming back. */
export const HEX = ["#14171C", "#1D4A94", "#CF4019", "#7B4BC2", "#0E7A5A"];
export const DAY: Rgb[] = [
  [20, 23, 28],
  [29, 74, 148],
  [207, 64, 25],
  [123, 75, 194],
  [14, 122, 90],
];
export const NIGHT: Rgb[] = [
  [226, 232, 242],
  [122, 164, 245],
  [255, 128, 88],
  [184, 160, 250],
  [76, 208, 164],
];

export type Kind = {
  name: string;
  site: string;
  who: string;
  ready: string;
  end: string;
  ask: string;
  /** Example shares for SEO, Google Ads, Facebook Ads, coming back. */
  mix: number[];
};

export const KINDS: Kind[] = [
  {
    name: "clinic",
    site: "Your clinic’s website",
    who: "patients",
    ready: "ready to book",
    end: "Books an appointment",
    ask: "“acne clinic near me”",
    mix: [0.46, 0.2, 0.15, 0.19],
  },
  {
    name: "wellness studio",
    site: "Your studio’s website",
    who: "students",
    ready: "ready to join",
    end: "Books a class",
    ask: "“yoga class near me”",
    mix: [0.32, 0.12, 0.3, 0.26],
  },
  {
    name: "product brand",
    site: "Your brand’s website",
    who: "shoppers",
    ready: "ready to buy",
    end: "Places an order",
    ask: "“best cooker hood”",
    mix: [0.44, 0.27, 0.2, 0.09],
  },
  {
    name: "local service",
    site: "Your company’s website",
    who: "customers",
    ready: "ready to call",
    end: "Sends a WhatsApp",
    ask: "“aircon service near me”",
    mix: [0.4, 0.34, 0.09, 0.17],
  },
];

export type Lane = {
  name: string;
  line: string;
  /** What the travelling label says on the first and second half of the way. */
  steps: [string, string];
  /** Link text and the Service.id it points at. */
  links: [string, string][];
};

export const LANES: Lane[] = [
  {
    name: "Google SEO",
    line: "Google SEO makes you the answer when {who} search.",
    steps: ["Searches {ask}", "Finds you on Google"],
    links: [["Google SEO", "seo"]],
  },
  {
    name: "Google Ads",
    line: "Google Ads puts you in front of {who} {ready}.",
    steps: ["Searches {ask}", "Clicks your ad"],
    links: [["Google Ads", "sem"]],
  },
  {
    name: "Facebook Ads",
    line: "Facebook Ads reaches {who} before they start looking.",
    steps: ["Sees your ad", "Taps to find out more"],
    links: [["Facebook Ads", "meta"]],
  },
  {
    name: "WhatsApp",
    line: "WhatsApp reminders bring {who} back.",
    steps: ["Gets a reminder", "Opens your website"],
    links: [
      ["WhatsApp automation", "whatsapp"],
      ["Booking systems", "booking"],
    ],
  },
  {
    name: "Website",
    line: "Your website turns all of them into {who}.",
    steps: ["On the way", "Opens your website"],
    links: [
      ["Web design", "web-design"],
      ["Film", "video"],
      ["Custom software", "custom"],
    ],
  },
];

export type Report = {
  img: string;
  total: string;
  span: string;
  from: string;
  to: string;
  when: string;
  /** What the client does, e.g. "a clinic group in Klang Valley". Never the client's name. */
  who: string | null;
  /** Clicks per day at the top gridline of the screenshot's chart. */
  top: number;
  /** Where the chart sits in the screenshot, in its own pixels. */
  geo: { w: number; h: number; base: number; roof: number; left: number; right: number; cut: number };
  /** Weekly clicks read off the chart line, scaled to the official total. Approximate. */
  weeks: number[];
};

/** Real Google Search Console screenshots. Client names withheld. */
export const REPORTS: Report[] = [
  {
    img: "/home/report-1.webp",
    total: "27,500",
    span: "12 months",
    from: "about 55",
    to: "about 170",
    when: "22 Dec 2025 to 21 Dec 2026",
    who: "Family clinic",
    top: 225,
    geo: { w: 2272, h: 838, base: 695, roof: 339, left: 150, right: 2125, cut: 242 },
    weeks: [
      410, 387, 347, 336, 329, 379, 393, 361, 388, 355, 395, 393, 393, 378, 352, 332, 331, 248, 272, 272, 255,
      298, 317, 344, 261, 306, 356, 402, 415, 393, 397, 430, 504, 522, 497, 476, 586, 549, 556, 672, 728, 763,
      747, 944, 930, 981, 1091, 982, 988, 1215, 1210, 1266,
    ],
  },
  {
    img: "/home/report-2.webp",
    total: "38,900",
    span: "12 months",
    from: "about 115",
    to: "about 190",
    when: "22 Dec 2025 to 21 Dec 2026",
    who: "Aesthetic clinic",
    top: 225,
    geo: { w: 2264, h: 824, base: 691, roof: 335, left: 148, right: 2117, cut: 240 },
    weeks: [
      694, 768, 909, 933, 869, 744, 592, 389, 418, 534, 431, 471, 737, 755, 674, 601, 680, 679, 622, 620, 609,
      610, 650, 608, 618, 551, 617, 717, 725, 668, 702, 680, 637, 614, 630, 598, 606, 664, 658, 682, 610, 671,
      784, 844, 1063, 987, 1254, 1316, 1303, 1351, 1327, 1327,
    ],
  },
  {
    img: "/home/report-3.webp",
    total: "826",
    span: "10 months",
    from: "fewer than 1",
    to: "about 11",
    when: "15 Feb to 21 Dec 2026",
    who: "Travel website",
    top: 24,
    geo: { w: 2256, h: 832, base: 689, roof: 333, left: 128, right: 2111, cut: 244 },
    weeks: [
      1, 6, 2, 1, 1, 8, 13, 15, 15, 27, 20, 17, 5, 3, 21, 11, 10, 16, 18, 14, 18, 4, 7, 3, 1, 2, 4, 7, 9, 4,
      1, 7, 14, 13, 11, 20, 21, 38, 45, 60, 84, 81, 70, 71,
    ],
  },
  {
    img: "/home/report-4.webp",
    total: "976",
    span: "5 months",
    from: "about 2",
    to: "about 13",
    when: "21 Jul to 21 Dec 2026",
    who: "Wellness clinic",
    top: 30,
    geo: { w: 2248, h: 828, base: 719, roof: 327, left: 124, right: 2106, cut: 240 },
    weeks: [17, 17, 10, 13, 27, 19, 34, 30, 41, 34, 40, 57, 47, 32, 45, 37, 51, 54, 79, 70, 89, 132],
  },
];

/** The flagship, in three plain lines. */
export const FLAGSHIP: [string, string][] = [
  ["SEO", "Found on Google."],
  ["AEO", "Quoted in Google’s AI answers."],
  ["GEO", "Named by ChatGPT and Gemini."],
];

/**
 * All reports together, in visits a day: the first four weeks of each against
 * its last four. "Twice the visits" on the page stands on these two numbers
 * (173 to 381, 2.2 times), so check the headline when a report changes. It
 * compares clients with their own start. It is not a comparison with a market;
 * that would need a published benchmark to point to.
 */
const perDay = (cut: (w: number[]) => number[]) =>
  Math.round(REPORTS.reduce((sum, r) => sum + cut(r.weeks).reduce((a, b) => a + b, 0) / 28, 0) / 5) * 5;
export const TOGETHER = { from: perDay((w) => w.slice(0, 4)), to: perDay((w) => w.slice(-4)) };

/** Labels carried by the people tracked in the film, with their colour. */
export const TAGS: [string, number][] = [
  ["Google SEO", 1],
  ["Google Ads", 2],
  ["Google SEO", 1],
  ["Facebook Ads", 3],
  ["WhatsApp", 4],
  ["Google SEO", 1],
  ["Google Ads", 2],
  ["Instagram Ads", 3],
  ["Google SEO", 1],
  ["Facebook Ads", 3],
];

export type Room = {
  x0: number;
  x1: number;
  z0: number;
  z1: number;
  built: number;
  later: number;
  colour: number;
  floors: number;
  share: number;
  name: string;
};

/** The building: footprint, height as built, height later, share of the dots. */
export const ROOMS: Room[] = [
  {
    x0: -2,
    x1: 2.2,
    z0: -1.2,
    z1: 1.8,
    built: 1.5,
    later: 1.5,
    colour: 0,
    floors: 9,
    share: 0.28,
    name: "Your website",
  },
  {
    x0: -2,
    x1: 2.2,
    z0: 2.5,
    z1: 4,
    built: 0.8,
    later: 0.8,
    colour: 0,
    floors: 6,
    share: 0.12,
    name: "Film",
  },
  {
    x0: 2.9,
    x1: 5,
    z0: -0.3,
    z1: 1.8,
    built: 1.1,
    later: 1.1,
    colour: 4,
    floors: 7,
    share: 0.1,
    name: "Booking",
  },
  {
    x0: 2.9,
    x1: 5,
    z0: 2.5,
    z1: 4,
    built: 0.7,
    later: 0.7,
    colour: 4,
    floors: 5,
    share: 0.08,
    name: "WhatsApp",
  },
  {
    x0: -5,
    x1: -2.7,
    z0: -1.2,
    z1: 1.8,
    built: 1.2,
    later: 3.1,
    colour: 2,
    floors: 14,
    share: 0.15,
    name: "Ads",
  },
  { x0: 2.9, x1: 5, z0: -4, z1: -1, built: 1.3, later: 6.4, colour: 1, floors: 30, share: 0.27, name: "SEO" },
];
