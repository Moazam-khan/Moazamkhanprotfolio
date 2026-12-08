import { PageIntro } from "@/components/PageIntro";
import { ContactSection } from "@/components/ContactSection";
import { DownloadCv } from "@/components/DownloadCv";
import { experiences } from "@/data/experience";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Experience",
  "Moazam Khan’s experience across full stack development, enterprise applications, freelance projects, and engineering.",
  "/Experience/",
);
export default function ExperiencePage() {
  return (
    <>
      <div className="container inner-page">
        <PageIntro
          label="Experience / Learning through the work"
          title="Different teams"
          emphasis="A connected perspective"
          description="Enterprise systems, independent projects, and the people behind them. My experience across software and business needs."
        />
        <p className="cv-download">
          <DownloadCv className="button button-light" />
        </p>
        <div className="career-list">
          {experiences.map((item, index) => (
            <article key={item.company}>
              <div>
                <span className="eyebrow">
                  {String(index + 1).padStart(2, "0")} / {item.type}
                </span>
                <h2>{item.company}</h2>
                <p className="career-role">{item.role}</p>
                {(item.period || item.location) && (
                  <p className="eyebrow muted">
                    {[item.period, item.location].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
              <div>
                <p>{item.description}</p>
                <ul className="tag-list">
                  {item.technologies.map((technology) => (
                    <li key={technology}>{technology}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
      <ContactSection />
    </>
  );
}
