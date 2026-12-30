# /our-brand: "From plan to skyline"

Approved 2026-12-23. The brand direction for `/our-brand`, which was the home page
until 2026-12-30. The sales home page is in `DESIGN.landing.md`; every other page
still wears the Plain world in `DESIGN.v2.md`; `DESIGN.md` is older than both.

**Job.** Set the brand: a top-tier company that thinks before it makes. It is
not a funnel. Service pages do the selling. No prices, no forms, few words, no
collage of client work.

**Idea.** One set of dots tells the whole story. The filmed crowd is scanned,
coloured by where each person came from, routed into a business's website, built
into a building, plotted as a real report, then gathered into the name. Dots
move between sections; they are never swapped for a new set.

**Clients.** Logos only, one ink, colour on hover (`lib/logos.ts`). A collage of
client photos was tried and turned down.

**Colour.** Paper `#EEF1F3`, ink `#14171C`, night `#0B0F17`. Blueprint blue
`#1D4A94` belongs to the headlines and to Google SEO. The other colours are
only ever a source: Google Ads `#CF4019`, Facebook Ads `#7B4BC2`, WhatsApp
`#0E7A5A`. None of them decorates.

**Type.** Archivo, set wide (`font-stretch` 114 to 120%), weight 500. No
eyebrows, no italics.

**Proof.** SEO, AEO and GEO only, the flagship. Real Search Console screenshots,
client by client, name withheld. The dots form the chart, then the screenshot
takes its place. "Twice the visits" compares the four clients with their own
start (`TOGETHER` in `lib/home.ts`). A claim against the market needs a published
source first. This replaces the "plain over metaphor" preference in `PRODUCT.md`
for this page; the rule against invented numbers still stands.

**Controls.** Anything a visitor can choose is a round button (`.opt`), filled
when chosen. The labels the dots carry are square, so the two never mix. Links
that leave the page are underlined with an arrow.

**Not real yet** (yellow in development and on previews, never live): the
channel mix, in `lib/home.ts`.

**Files.** Words and data `lib/home.ts`, markup `components/home/Home.tsx`,
dots `components/home/engine.ts`, assets `public/home/`.
