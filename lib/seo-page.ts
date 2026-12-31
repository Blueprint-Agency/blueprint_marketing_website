/**
 * The words on /seo-for-local-businesses. Same rules as lib/landing.ts: nothing
 * invented, industry and never the client, no price, few words.
 *
 * The page is judged on one claim (user, 2026-10-07): we report revenue, where
 * most SEO reports stop at traffic. No SEO client's revenue has been supplied, so
 * the results shown are Google visits and the page says visits.
 */

import type { Question, ServicePage } from "./service-page";

/** Google and AI tools quote this line: hero, first question, structured data. */
export const SEO_DEFINITION = "Blueprint is an SEO agency in Malaysia.";

/** Example searches. The page labels them as illustrations. */
export const SEARCHES = [
  {
    kind: "clinic",
    query: "acne clinic bangsar",
    who: "Your clinic",
    title: "Acne treatment in Bangsar",
    line: "Treatments, prices and opening hours. Book on WhatsApp.",
    ask: "Which clinic in Bangsar treats acne?",
    answer: "Your clinic in Bangsar treats acne and opens on Saturdays.",
  },
  {
    kind: "studio",
    query: "beginner pilates subang",
    who: "Your studio",
    title: "Beginner Pilates in Subang",
    line: "Class times, prices and trial classes. Book on WhatsApp.",
    ask: "Where can a beginner try Pilates in Subang?",
    answer: "Your studio in Subang has beginner trial classes.",
  },
  {
    kind: "product brand",
    query: "cooker hood for 90cm hob",
    who: "Your brand",
    title: "Hoods for a 90cm hob",
    line: "Sizes, prices and showrooms. Get a quote on WhatsApp.",
    ask: "Which cooker hood fits a 90cm hob?",
    answer: "Your brand has two hoods that fit a 90cm hob.",
  },
  {
    kind: "local service",
    query: "aircon service cheras",
    who: "Your company",
    title: "Aircon service in Cheras",
    line: "Prices, areas and next-day slots. Book on WhatsApp.",
    ask: "Who services aircons in Cheras?",
    answer: "Your company covers Cheras and has next-day slots.",
  },
];

export const JOBS = [
  {
    name: "SEO",
    title: "Found on Google",
    body: "Pages for what people search, a fast website and a complete Google Business Profile for each branch.",
  },
  {
    name: "AEO",
    title: "Quoted in Google’s AI answers",
    body: "Pages that answer real questions clearly enough for Google’s AI to quote.",
  },
  {
    name: "GEO",
    title: "Named by ChatGPT and Gemini",
    body: "Your location, prices and services in plain words, marked up so AI tools can read them.",
  },
];

/** The pages we build, each with a search it answers. A clinic, for example. */
export const PAGES = [
  ["Services", "acne scar treatment", "One page for each thing you sell"],
  ["Branches", "skin clinic bangsar", "Address, hours, prices and directions for each outlet"],
  ["Nearby towns", "skin clinic near petaling jaya", "Areas your customers travel from"],
  ["Guides", "how to treat acne scars", "Answers to what people ask before they choose"],
  ["Languages", "rawatan jerawat bangsar", "English, Malay and Chinese, each with its own keyword research"],
];

/** From a search to a sale. Most reports stop after the third. */
export const LADDER = [
  ["Rankings", "Where you appear"],
  ["Visits", "Who clicked"],
  ["Button taps", "WhatsApp, call and booking"],
  ["Enquiries", "Real conversations"],
  ["Bookings", "Matched with your team"],
  ["Revenue", "What it brought in"],
];
export const USUAL = 3;

/** Shown on the page and repeated word for word in the structured data. `more`
    is a link after the answer. */
export const SEO_QUESTIONS: Question[] = [
  {
    q: "What does an SEO agency do?",
    a: `It gets your business found when people search. ${SEO_DEFINITION} We build the pages, fix the website, manage your Google Business Profile and report what it brings in.`,
  },
  {
    q: "How much does SEO cost in Malaysia?",
    a: "It depends on the work your website needs. We review it first, then send a quote.",
  },
  {
    q: "How long does SEO take to work?",
    a: "Months. How many depends on your website today. If you need enquiries this week, start with Google Ads.",
    more: ["See Google Ads", "/google-ads-for-local-businesses"],
  },
  {
    q: "Do you guarantee rankings?",
    a: "No. Nobody controls Google. We report rankings, enquiries and revenue every month, so you can see if it pays for itself.",
  },
  {
    q: "Do I need a new website?",
    a: "Not always. If yours is slow or missing the pages people search for, we rebuild it and redirect every old address, so you keep the rankings you have.",
    more: ["See websites we rebuilt", "/services/web-design"],
  },
  {
    q: "How do you know which sales came from SEO?",
    a: "We track every WhatsApp, call and booking tap to the page it came from. Once a month, we match those enquiries to bookings with your team.",
  },
  {
    q: "What do you need from me?",
    a: "Your branch details, access to your website and Google account, and one person to go through the enquiries with us each month.",
  },
];

/* "seo malaysia" is searched about 2,400 times a month here and "seo agency
   malaysia" about 1,300 (Ubersuggest, December 2026), so the title carries both. */
export const SEO_PAGE: ServicePage = {
  path: "/seo-for-local-businesses",
  name: "Google SEO",
  type: "Search engine optimisation",
  title: "SEO Agency in Malaysia: Google and AI Search | Blueprint",
  description:
    "Blueprint is an SEO agency in Malaysia. We get your business found on Google and in AI answers, and track each enquiry through to the sale. Free website audit.",
  definition: `${SEO_DEFINITION} It gets businesses found on Google and in AI answers.`,
  questions: SEO_QUESTIONS,
};
