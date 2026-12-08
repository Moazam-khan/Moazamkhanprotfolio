import { profile, publications } from "@/data/profile";
import { siteOrigin } from "@/lib/site";
import { Arrow } from "./Icon";

type Publication = (typeof publications)[number];

const arabicDigits = (value: string) =>
  value.replace(/[0-9]/g, (digit) => "٠١٢٣٤٥٦٧٨٩"[Number(digit)]);

const copy = {
  en: {
    published: "Published",
    presented: (p: Publication) => `Presented at ${p.presentedAt}`,
    read: "Read the paper",
    pdf: "PDF",
    vol: (p: Publication) => `Vol. ${p.volume}, No. ${p.issue}, pp. ${p.pages}`,
  },
  ar: {
    published: "نُشر في",
    presented: (p: Publication) => `عُرض في ${p.presentedAtAr}`,
    read: "قراءة البحث",
    pdf: "PDF",
    vol: (p: Publication) =>
      arabicDigits(`المجلد ${p.volume}، العدد ${p.issue}، الصفحات ${p.pages}`),
  },
} as const;

function formatDate(iso: string, locale: "en" | "ar") {
  return new Intl.DateTimeFormat(
    locale === "ar" ? "ar-SA-u-ca-gregory" : "en-GB",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC",
    },
  ).format(new Date(iso + "T00:00:00Z"));
}

/** ScholarlyArticle structured data so search engines can attribute the papers. */
function PublicationsJsonLd() {
  const data = publications.map((p) => ({
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: p.title,
    name: p.title,
    url: p.url,
    datePublished: p.datePublished,
    pagination: p.pages,
    keywords: p.keywords.join(", "),
    author: p.authors.map((name) =>
      name === profile.name && siteOrigin
        ? { "@type": "Person", name, "@id": siteOrigin + "/#moazam-khan" }
        : { "@type": "Person", name },
    ),
    isPartOf: {
      "@type": "PublicationIssue",
      issueNumber: p.issue,
      isPartOf: {
        "@type": "PublicationVolume",
        volumeNumber: p.volume,
        isPartOf: { "@type": "Periodical", name: p.journal },
      },
    },
  }));
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function Publications({
  locale = "en",
  headingLevel = 2,
}: {
  locale?: "en" | "ar";
  /** Use 3 when the surrounding section already has an h2. */
  headingLevel?: 2 | 3;
}) {
  const t = copy[locale];
  const Heading = headingLevel === 3 ? "h3" : "h2";
  return (
    <div className="publication-list">
      {publications.map((p) => (
        <article className="publication" key={p.url}>
          <p className="publication-meta eyebrow">
            {t.published} ·{" "}
            <time dateTime={p.datePublished}>
              {formatDate(p.datePublished, locale)}
            </time>
          </p>
          <Heading className="publication-title" lang="en">
            <a dir="ltr" href={p.url} target="_blank" rel="noopener noreferrer">
              {p.title}
            </a>
          </Heading>
          <p className="publication-authors" lang="en">
            <span dir="ltr">
              {p.authors.map((name, index) => (
                <span key={name}>
                  {index > 0 && ", "}
                  {name === profile.name ? <strong>{name}</strong> : name}
                </span>
              ))}
            </span>
          </p>
          <p className="publication-venue">
            <em lang="en" dir="ltr">
              {p.journal}
            </em>{" "}
            ({p.journalShort}), {t.vol(p)}
          </p>
          <p className="publication-venue">{t.presented(p)}</p>
          <p className="publication-summary">
            {locale === "ar" ? p.summaryAr : p.summary}
          </p>
          <div className="publication-actions">
            <a
              className="text-link"
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.read} <Arrow />
            </a>
            <a
              className="text-link"
              href={p.pdf}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.pdf} <Arrow />
            </a>
          </div>
        </article>
      ))}
      <PublicationsJsonLd />
    </div>
  );
}
