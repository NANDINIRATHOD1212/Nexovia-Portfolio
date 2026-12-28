import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { ContentBlocks } from "@/components/ui/ContentBlocks";
import { LegalDetail, LegalText, sectionId, type DocumentName } from "@/components/ui/LegalText";
import { PageHero } from "@/components/ui/PageHero";
import { legalDetails, legalLastUpdated, missingLegalDetails } from "@/content/legal/details";
import type { LegalDocument, LegalSection } from "@/content/legal/types";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

/** False while company details are missing or the wording has not been approved. */
export const legalReady = site.legalReviewed && !missingLegalDetails.length;

/** Drafts stay out of search results until they are ready. */
export const legalMetadata = ({ title, description, path }: LegalDocument): Metadata => ({
  ...pageMetadata({ title, description, path }),
  ...(!legalReady && { robots: { index: false, follow: true } }),
});

function Contents({ sections }: { sections: LegalSection[] }) {
  return (
    <ol>
      {sections.map(({ id, title }) => (
        <li key={id}>
          <a href={`#${sectionId(id)}`}>{title}</a>
        </li>
      ))}
    </ol>
  );
}

function Clauses({
  section,
  number,
  within,
}: {
  section: LegalSection;
  number: number;
  within: DocumentName;
}) {
  let count = 0;
  return section.clauses.map((clause, index) => {
    if (typeof clause === "object" && "heading" in clause) return <h3 key={index}>{clause.heading}</h3>;
    if (typeof clause === "object" && "table" in clause)
      return <ContentBlocks key={index} blocks={[{ table: clause.table }]} />;
    if (typeof clause === "object" && "details" in clause)
      return (
        <dl className="legal-details" key={index}>
          {clause.details
            .filter((name) => legalDetails[name]?.value !== null)
            .map((name) => (
              <div key={name}>
                <dt>{{ email: "Email", phone: "Phone" }[name] ?? legalDetails[name].label}</dt>
                <dd>
                  <LegalDetail name={name} />
                </dd>
              </div>
            ))}
        </dl>
      );
    count += 1;
    const { text, items } = typeof clause === "string" ? { text: clause, items: [] } : clause;
    return (
      <div className="clause" key={index}>
        <span>
          {number}.{count}
        </span>
        <div>
          <p>
            <LegalText text={text} within={within} />
          </p>
          {items.length > 0 && (
            <ol>
              {items.map((item) => (
                <li key={item}>
                  <LegalText text={item} within={within} />
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>
    );
  });
}

export function LegalPage({ document, name }: { document: LegalDocument; name: DocumentName }) {
  const { title, intro, sections, related } = document;
  return (
    <>
      <PageHero
        title={title}
        intro={
          <>
            <p>{intro}</p>
            <dl className="legal-dates">
              <div>
                <dt>Last updated</dt>
                <dd>{legalLastUpdated}</dd>
              </div>
              <div>
                <dt>Effective date</dt>
                <dd>
                  <LegalDetail name="effectiveDate" />
                </dd>
              </div>
            </dl>
          </>
        }
        back={{ href: "/", label: "Home" }}
      />
      <div className="band article-layout legal-layout">
        <details className="legal-contents">
          <summary>Contents ({sections.length} sections)</summary>
          <nav aria-label="Contents">
            <Contents sections={sections} />
          </nav>
        </details>
        <article className="legal-page prose-page">
          {/* Reminder for the team. Visitors never see it on the live site. */}
          {!legalReady && process.env.NODE_ENV === "development" && (
            <p className="draft-note">
              <b>Draft, note only shown in development.</b> {missingLegalDetails.length} company details are
              still missing in src/content/legal/details.ts, and the wording needs review by a legal
              professional before launch.
            </p>
          )}
          {sections.map((section, index) => (
            <section key={section.id} aria-labelledby={sectionId(section.id)}>
              <h2 id={sectionId(section.id)}>
                <span>{index + 1}.</span> {section.title}
              </h2>
              <Clauses section={section} number={index + 1} within={name} />
            </section>
          ))}
          <div className="article-cta">
            <p>Please read this page together with our {related.label}.</p>
            <Link className="text-link" href={related.href}>
              Read the {related.label} <ArrowRight className="icon" aria-hidden />
            </Link>
          </div>
          <a className="text-link legal-top" href="#top">
            Back to top <ArrowUp className="icon" aria-hidden />
          </a>
        </article>
        <aside className="side-card legal-side">
          <nav aria-labelledby="legal-contents-title">
            <h2 id="legal-contents-title">Contents</h2>
            <Contents sections={sections} />
          </nav>
          <a href="#top">
            Back to top <ArrowUp className="icon" aria-hidden />
          </a>
        </aside>
      </div>
    </>
  );
}
