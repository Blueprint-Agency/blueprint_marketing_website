import type { Viewport } from "next";
import Film, { type Shown } from "@/components/landing/Film";
import Headline from "@/components/landing/Headline";
import { Close, Hero, Page, Points, Questions } from "@/components/landing/Service";
import { Chat } from "@/components/landing/Shell";
import { FILMS, VERTICAL_FILMS, type Film as Data } from "@/lib/films";
import { serviceMetadata, type ServicePage } from "@/lib/service-page";
import { SITE, WA } from "@/lib/site";

/**
 * Video production. The videos are the proof. Captions give the industry, not the
 * client. No crew, length, turnaround or price is on record, so none is stated.
 */

const DEFINITION = "Blueprint is a video production company in Malaysia.";
/* "video production malaysia" and "corporate video production malaysia" are each
   searched about 260 times a month (Ubersuggest, December 2026). */
const PAGE: ServicePage = {
  path: "/services/video-production",
  name: "Video Production",
  type: "Video production",
  title: "Corporate Video Production in Malaysia | Blueprint",
  description:
    "Blueprint is a video production company in Malaysia. We film company profiles, tours, customer stories and short videos for your ads and website. Watch ten of them.",
  definition: DEFINITION,
  questions: [
    {
      q: "What kind of videos do you make?",
      a: `${DEFINITION} We film company profiles, tours, treatments, customer testimonials and short videos for Instagram, Facebook and TikTok.`,
    },
    {
      q: "How much does video production cost in Malaysia?",
      a: "It depends on what you need filmed. Tell us what the video is for and we will send a quote.",
    },
    {
      q: "Can one shoot make several videos?",
      a: "Yes. The tour on this page was also cut into a short video. Tell us before the shoot, so we can plan for both.",
    },
    {
      q: "Can you run the ads as well?",
      a: "Yes. We run Meta Ads and Google Ads. Filming is charged separately from running the ads.",
      more: ["See Meta Ads", "/meta-ads-for-local-businesses"],
    },
    {
      q: "Can our own team do the filming?",
      a: "Yes. We plan what each ad needs, your team films it, and we test the results.",
    },
  ],
};

export const metadata = serviceMetadata(PAGE);
export const viewport: Viewport = { themeColor: "#EEF1F3", colorScheme: "light" };

const show = ({ youtubeId, kind, industry, poster }: Data): Shown => ({ youtubeId, kind, industry, poster });
const [TOUR, PROFILE, ...OTHERS] = FILMS;
const LONG = [...OTHERS, PROFILE];

export default function VideoProductionPage() {
  return (
    <Page page={PAGE}>
      <Hero
        name="Video Production"
        headline={<Headline tone={1} before="Videos that turn" from="viewers" between="into" to="customers" />}
        lead={`${DEFINITION} We film your place, your team and your customers, then put the videos to work in your ads and website.`}
        actions={
          <>
            <Chat className="hp-wa" href={WA.shoot}>
              WhatsApp us
            </Chat>
            <a className="hp-ghost" href="#videos">
              Watch our videos
            </a>
          </>
        }
        claim={`${FILMS.length + VERTICAL_FILMS.length} videos on this page, all filmed for our clients`}
      >
        <Film first film={show(TOUR)} sizes="(max-width: 1080px) 92vw, 680px" />
      </Hero>

      <section id="videos" className="hp-night">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 hp-solo">Videos for your website and sales team</h2>
          <div className="sp-films">
            {LONG.map((f) => (
              <Film key={f.youtubeId} film={show(f)} sizes="(max-width: 680px) 90vw, 420px" />
            ))}
          </div>
        </div>
      </section>

      <section id="shorts" className="hp-wrap hp-band">
        <div className="hp-head">
          <h2 className="hp-h2 blue">Short videos for social media</h2>
          <p>Vertical and captioned, so they make sense with the sound off.</p>
        </div>
        <div className="sp-films sp-shorts">
          {VERTICAL_FILMS.map((f) => (
            <Film key={f.youtubeId} tall film={show(f)} sizes="(max-width: 680px) 44vw, 210px" />
          ))}
        </div>
      </section>

      <section className="hp-pale">
        <div className="hp-wrap hp-band">
          <h2 className="hp-h2 blue hp-solo">Where your videos go to work</h2>
          <Points
            across={4}
            items={[
              ["Your website", "Visitors see the place and the people before they visit."],
              ["Your ads", "Several versions of each, so we can test which one brings enquiries."],
              ["WhatsApp", "A quick answer when someone asks what to expect."],
              ["Sales presentations", "A company profile to send after the meeting."],
            ]}
          />
        </div>
      </section>

      <Questions title="Video questions" items={PAGE.questions} href={WA.shoot} />

      <Close title="Tell us what you want to film">
        <div className="hp-actions">
          <Chat className="hp-wa" href={WA.shoot}>
            WhatsApp us
          </Chat>
          <Chat className="hp-number" href={WA.shoot}>
            {SITE.whatsappDisplay}
          </Chat>
        </div>
      </Close>
    </Page>
  );
}
