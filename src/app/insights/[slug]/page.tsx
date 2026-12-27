import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ContentBlocks, headingId } from "@/components/ui/ContentBlocks";
import { DialogButton } from "@/components/ui/DialogButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getInsight, insights, readingMinutes } from "@/content/insights";
import { getService } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const insight = getInsight((await params).slug);
  return insight
    ? {
        ...pageMetadata({
          title: insight.seo.title,
          description: insight.seo.description,
          path: `/insights/${insight.slug}`,
          type: "article",
        }),
        keywords: [insight.seo.primaryKeyword, ...insight.seo.secondaryKeywords],
      }
    : {};
}

export default async function InsightPage({ params }: Props) {
  const insight = getInsight((await params).slug);
  if (!insight) notFound();
  const headings = insight.body.flatMap((block) => ("heading" in block ? block.heading : []));

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Insights", path: "/insights" },
          { name: insight.title, path: `/insights/${insight.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: insight.title,
          description: insight.seo.description,
          articleSection: insight.category,
          dateModified: insight.reviewed,
          inLanguage: "en-GB",
          image: `${site.url}/opengraph-image.png`,
          author: { "@id": `${site.url}/#organisation` },
          publisher: { "@id": `${site.url}/#organisation` },
          mainEntityOfPage: `${site.url}/insights/${insight.slug}`,
        }}
      />
      <PageHero
        label={`${insight.category} · ${readingMinutes(insight)} min read`}
        title={insight.title}
        intro={<p>{insight.summary}</p>}
        back={{ href: "/insights", label: "All insights" }}
      />
      <div className="band article-layout">
        <article className="prose-page">
          <ContentBlocks blocks={insight.body} />
          <div className="article-end">
            <h2>{insight.end.title}</h2>
            <p>{insight.end.text}</p>
            <div className="button-row">
              {insight.end.review && (
                <DialogButton dialog="review" className="btn btn-primary">
                  Get your free review
                </DialogButton>
              )}
              <a className={`btn ${insight.end.review ? "btn-secondary" : "btn-primary"}`} href="#contact">
                Discuss your project
              </a>
              {!insight.end.review && (
                <DialogButton dialog="meet" className="btn btn-secondary">
                  Book a meeting
                </DialogButton>
              )}
            </div>
          </div>
        </article>
        <div className="article-side">
          <aside className="side-card" aria-label="Related pages">
            <h2>Related services</h2>
            <ul>
              {insight.services.map((slug) => (
                <li key={slug}>
                  <Link href={`/services/${slug}`}>
                    {getService(slug)?.title}
                    <ArrowRight className="icon" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
            <h2>More guides</h2>
            <ul>
              {insights
                .filter(({ slug }) => slug !== insight.slug)
                .map(({ slug, title }) => (
                  <li key={slug}>
                    <Link href={`/insights/${slug}`}>
                      {title}
                      <ArrowRight className="icon" aria-hidden />
                    </Link>
                  </li>
                ))}
            </ul>
          </aside>
          <nav className="side-card is-contents" aria-label="In this guide">
            <h2>In this guide</h2>
            <ul>
              {headings.map((heading) => (
                <li key={heading}>
                  <a href={`#${headingId(heading)}`}>{heading}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </>
  );
}
