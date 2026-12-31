import AuditForm from "@/components/landing/AuditForm";
import Kept from "@/components/landing/Kept";
import { Reveal } from "./SeoArt";

/**
 * The free audit offer in the middle of the Google SEO, Google Ads and Meta Ads
 * pages. The offer is the user's own (2026-10-07). The form is the one that also
 * closes the page. The card draws the audit as it runs, and names only checks the
 * page says we make.
 */
export default function AuditCta({
  heading = "Get a free website audit now",
  lead = "Send us your website. We will tell you how many of your Google visitors already knew your name, and who is getting the rest.",
  checks = [
    "How many visitors already knew your name",
    "Which competitors take the searches in your area",
    "The services and branches with no page of their own",
    "Where the site loses people before they tap WhatsApp",
  ],
  form,
}: {
  heading?: string;
  lead?: string;
  checks?: string[];
  form?: Omit<React.ComponentProps<typeof AuditForm>, "id">;
}) {
  return (
    <Kept ground="blue">
      <div className="audit-grid">
        <div>
          <h2 className="hp-h2">{heading}</h2>
          <p className="prose kept-lead">{lead}</p>
          <AuditForm id="audit-early" {...form} />
          <p className="kept-note">
            Opens WhatsApp with your address already filled in.
          </p>
        </div>

        <Reveal className="audit-card" threshold={0.3}>
          <div className="audit-card-bar" aria-hidden="true">
            <i />
            <i />
            <i />
            <span className="audit-card-url">your-business.com.my</span>
          </div>
          <div className="audit-scan" aria-hidden="true">
            <span className="audit-scan-line" />
          </div>
          <ul className="audit-checks">
            {checks.map((c, i) => (
              <li
                className="audit-check"
                key={c}
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="audit-tick" aria-hidden="true" />
                {c}
              </li>
            ))}
          </ul>
          <div className="audit-card-foot" aria-hidden="true">
            <span className="audit-bar">
              <span className="audit-bar-fill" />
            </span>
            <span className="audit-done">Audit ready</span>
          </div>
        </Reveal>
      </div>
    </Kept>
  );
}
