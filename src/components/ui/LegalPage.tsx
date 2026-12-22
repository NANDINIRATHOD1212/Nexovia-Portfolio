import { ContentBlocks } from "@/components/ui/ContentBlocks";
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
      <section className="band">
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
      </section>
    </>
  );
}
