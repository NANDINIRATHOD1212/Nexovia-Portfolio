import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { InsightArt } from "@/components/scenes/InsightArt";
import { insights, readingMinutes } from "@/content/insights";

/** The guide list on /insights. */
export function Insights() {
  return (
    <section id="insights" className="band tint">
      <div className="section-head">
        <p className="section-label">BUSINESS AND TECHNOLOGY INSIGHTS</p>
        <h1 className="section-title">Clear thinking for costly technology decisions</h1>
        <p className="lead">
          Practical guides for owners, founders and product teams. Each one takes a real business question,
          compares the options fairly and gives you a way to decide, whoever does the work.
        </p>
      </div>
      <div className="insight-grid">
        {insights.map((insight) => (
          <Link className="article-card" key={insight.slug} href={`/insights/${insight.slug}`} data-reveal>
            <div className="article-image">
              <InsightArt slug={insight.slug} />
            </div>
            <div className="article-text">
              <p className="note">
                {insight.category} · {readingMinutes(insight)} min read
              </p>
              <h2>{insight.title}</h2>
              <p>{insight.summary}</p>
              <span className="text-link">
                {insight.readMore} <ArrowRight className="icon" aria-hidden />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
