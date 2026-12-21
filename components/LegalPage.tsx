import Link from "next/link";
import { site } from "@/data/site";

export type LegalSection = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
};

type LegalPageProps = {
  label: string;
  title: string;
  intro: string;
  sections: LegalSection[];
};

export function LegalPage({ label, title, intro, sections }: LegalPageProps) {
  return (
    <main id="main-content" className="legal-page">
      <div className="legal-shell">
        <Link href="/" className="legal-back-link">
          <span aria-hidden="true">&larr;</span> Back to home
        </Link>

        <header className="legal-hero">
          <p className="section-label">{label}</p>
          <h1 className="legal-title">{title}</h1>
          <p className="legal-updated">Last updated: 12 December 2026</p>
          <p className="legal-intro">{intro}</p>
        </header>

        <article className="legal-card">
          {sections.map((section) => (
            <section key={section.heading} className="legal-section">
              <h2>{section.heading}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.bullets ? (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </section>
          ))}

          <section className="legal-section legal-contact">
            <h2>Contact</h2>
            <p>
              Questions about this page are welcome. Email{" "}
              <a href={site.mailto}>{site.email}</a> or message on WhatsApp at{" "}
              <a href="https://wa.me/8801303856860" target="_blank" rel="noopener noreferrer">
                +880 1303 856 860
              </a>
              .
            </p>
            <p>
              Md Shah Jalal, host of Minds We Honour, Dhaka, Bangladesh.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
