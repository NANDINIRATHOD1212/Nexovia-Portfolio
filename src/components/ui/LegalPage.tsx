import { ContentBlocks, headingId } from "@/components/ui/ContentBlocks";
import { PageHero } from "@/components/ui/PageHero";
import type { ContentBlock } from "@/content/insights";
import { site } from "@/content/site";

export function LegalPage({ title, blocks }: { title: string; blocks: ContentBlock[] }) {
  return (
    <>
      <PageHero
        title={title}
        intro={<p>Last updated: 21 December 2026</p>}
        back={{ href: "/", label: "Home" }}
      />
      <div className="band article-layout">
        <div className="prose-page">
          {/* Reminder for the team. Visitors never see it on the live site. */}
          {!site.legalReviewed && process.env.NODE_ENV === "development" && (
            <p className="draft-note">
              <b>Draft, only shown in development.</b> Have this reviewed by a legal professional before
              launch.
            </p>
          )}
          <ContentBlocks blocks={blocks} />
        </div>
        <nav className="side-card is-contents" aria-label="On this page">
          <h2>On this page</h2>
          <ul>
            {blocks.map(
              (block) =>
                "heading" in block && (
                  <li key={block.heading}>
                    <a href={`#${headingId(block.heading)}`}>{block.heading}</a>
                  </li>
                ),
            )}
          </ul>
        </nav>
      </div>
    </>
  );
}
