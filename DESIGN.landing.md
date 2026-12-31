# Home page: "We turn traffic into revenue for Malaysian businesses"

Approved 2026-12-30. For `/`, and from 2026-12-31 the pattern for service pages
(first: Google SEO, on a branch, awaiting approval). The brand film it replaced is `/our-brand`
(`DESIGN.home.md`); every other page wears the Plain world (`DESIGN.v2.md`).

**Job.** Sell. An owner should know in one screen what Blueprint does, see proof
in ringgit, and message on WhatsApp from wherever they stop reading.

**Order.** Promise and example chat, client logos, results, services, SEO/AEO/GEO
with Google's own reports, rebuilds, who it is for, what happens next, questions,
one last ask.

**Look.** The brand page's paper, ink, night and Archivo set wide. Four colours
mean four sources and nothing else: Google SEO `#1D4A94`, Google Ads `#CF4019`,
Meta Ads `#7B4BC2`, WhatsApp `#0E7A5A`. The dots carry over: streams of customers
in the hero, money in the results (`#EE6A3C` spent, `#5C8DE8` came back).

**Dots.** One dot is one customer, or their money, and it always changes into the
next thing. Headline: "traffic" is people in the source colours, and they fill
"revenue". Results: each orange dot of ad spend splits into the blue dots it brought
back. How we work: the same dots are a message, the plan, the building, then a real
client's year in Search Console. Close: the filmed crowd, then the name. Each plays
once and rests; only the crowd keeps walking, and it has a pause button. Services,
Google's reports and the rebuilds stay plain, because there the real thing is the
proof. The words and drawings are in the HTML first, so nothing is lost without
script or with reduced motion.

**Rules.** Industry, never the client's name. No starting price. No agency-wide
totals. Every button opens WhatsApp. Before adding a logo or a rebuild, check it
does not give away who is behind a result.

**Words.** The headline is the user's own. Plain business English, one short line
per item, no slogans, no full stops on headings. If a line repeats another
section, cut it.

**For search and AI.** The headline does not carry the search phrase, so the page
title and the first sentence under the headline do: "digital marketing agency in
Malaysia". That sentence is the same in the hero, the questions, the description
and the structured data (`app/page.tsx`). "SEO Malaysia" belongs to the SEO page.

**Files.** Words and figures `lib/landing.ts`, markup and styles
`components/landing/` (the dots start in `dots.ts`, the four drawings are
`figures.ts`), images and the crowd `public/landing/`.

## Service pages in this look

Bar, footer, buttons, headings and the closing crowd come from the home page
(`components/landing/Shell.tsx`, `landing.css`). Each service page gets its own
headline in the same form ("SEO that turns Google searches into customers"), its
own example on the right, its own proof, and one dot idea that means something
there. Google SEO: a dot is a search, then a visit; four clients' first four weeks
grow into their last. Words in `lib/seo-page.ts`, extra styles in `seo.css` (`sp-`).

Say visits when the proof is visits. No SEO client's revenue has been supplied.
