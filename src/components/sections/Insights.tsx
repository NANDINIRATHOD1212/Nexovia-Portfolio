import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InsightArt } from "@/components/scenes/InsightArt";
import { insights } from "@/content/insights";

export function Insights({ headingLevel: Heading = "h2" }: { headingLevel?: "h1" | "h2" }) {
  return (
    <section id="insights" className="band tint">
      <div className="section-head">
        <Heading className="section-title">Practical guides before you build.</Heading>
        <p className="lead max-w-[40ch]">
          Short, clear advice on the decisions that shape cost and timeline.
        </p>
      </div>
      <div className="insight-grid">
        {insights.map(({ slug, title, summary }) => (
          <Link className="article-card" key={slug} href={`/insights/${slug}`} data-reveal>
            <div className="article-image">
              <InsightArt slug={slug} />
            </div>
            <div className="article-text">
              <h3>{title}</h3>
              <p>{summary}</p>
              <span className="text-link">
                Read the guide <ArrowRight className="icon" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
