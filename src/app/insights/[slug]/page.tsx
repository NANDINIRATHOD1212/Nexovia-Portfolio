import { notFound } from "next/navigation";
import { ContentBlocks } from "@/components/ui/ContentBlocks";
import { DialogButton } from "@/components/ui/DialogButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { getInsight, insights } from "@/content/insights";
import { site } from "@/content/site";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => insights.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const insight = getInsight((await params).slug);
  return insight
    ? pageMetadata({ title: insight.title, description: insight.summary, path: `/insights/${insight.slug}` })
    : {};
}

export default async function InsightPage({ params }: Props) {
  const insight = getInsight((await params).slug);
  if (!insight) notFound();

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
          description: insight.summary,
          image: `${site.url}/opengraph-image.png`,
          author: { "@id": `${site.url}/#organisation` },
          publisher: { "@id": `${site.url}/#organisation` },
          mainEntityOfPage: `${site.url}/insights/${insight.slug}`,
        }}
      />
      <PageHero
        title={insight.title}
        intro={<p>{insight.summary}</p>}
        back={{ href: "/insights", label: "All insights" }}
      />
      <article className="band">
        <div className="prose-page">
          <ContentBlocks blocks={insight.body} />
          <div className="button-row mt-8">
            <DialogButton dialog="review" className="btn btn-primary">
              Get a free review
            </DialogButton>
            <a className="btn btn-secondary" href="#contact">
              Ask us about your project
            </a>
          </div>
        </div>
      </article>
    </>
  );
}
