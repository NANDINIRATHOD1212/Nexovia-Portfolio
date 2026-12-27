import type { ReactNode } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Minus, type LucideIcon } from "lucide-react";
import { ServiceCta } from "@/components/forms/ServiceCta";
import { Scene } from "@/components/scenes";
import { FaqList } from "@/components/sections/FaqList";
import { DialogButton } from "@/components/ui/DialogButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { PlatformComparison } from "@/components/ui/PlatformComparison";
import type { Item } from "@/content/service-pages/types";
import { getCategory, getService, services } from "@/content/services";
import { site } from "@/content/site";
import { breadcrumbSchema, faqSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  return service
    ? pageMetadata({
        title: service.seoTitle,
        // Short enough for search results: the benefit, then what the client receives
        description: `${service.headline.replace(/\.$/, "")}. You get ${service.receives}`,
        path: `/services/${service.slug}`,
      })
    : {};
}

type ListProps = { title: string; items: string[]; icon: LucideIcon; className?: string };

const List = ({ title, items, icon: Icon, className }: ListProps) => (
  <div className={className}>
    <h3>{title}</h3>
    <ul>
      {items.map((item) => (
        <li key={item}>
          <Icon className="icon" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Head = ({ label, title, children }: { label: string; title: string; children?: ReactNode }) => (
  <div className="section-head">
    <p className="section-label">{label}</p>
    <h2>{title}</h2>
    {children}
  </div>
);

const Items = ({ items, className }: { items: Item[]; className: string }) => (
  <ul className={className}>
    {items.map(({ title, text }) => (
      <li key={title}>
        <h3>{title}</h3>
        <p>{text}</p>
      </li>
    ))}
  </ul>
);

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  const category = service && getCategory(service.slug);
  if (!service || !category) notFound();
  const { challenges, offer, useCases, decision, approach, example } = service;

  const offerSection = (
    <>
      <Head label="WHAT WE OFFER" title={offer.title} />
      <Items items={offer.items} className="offer-grid" />
      <div className="capabilities">
        <h3>Key capabilities</h3>
        <ul>
          {service.capabilities.map((item) => (
            <li key={item}>
              <Check className="icon" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
        <p>
          <b>For technical readers:</b> {service.technical}
        </p>
      </div>
    </>
  );

  const approachSection = (
    <>
      <Head label="OUR APPROACH" title={approach.title}>
        <p className="lead">You receive a written scope and quote before any paid work begins.</p>
      </Head>
      <ol className="next-steps">
        {approach.steps.map(({ title, text }, index) => (
          <li key={title}>
            <span className="stage-number" aria-hidden>
              {index + 1}
            </span>
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );

  const useCaseSection = (
    <>
      <Head label="USE CASES" title={useCases.title} />
      <Items items={useCases.items} className="use-cases" />
    </>
  );

  const decisionSection = service.comparePlatforms ? (
    <>
      <Head label="CHOOSING A PLATFORM" title="Zapier, Make.com or n8n?">
        <p className="lead">
          We work with all three, so we can recommend the one that fits your process, team and budget.
        </p>
      </Head>
      <PlatformComparison current={service.slug} />
    </>
  ) : (
    decision && (
      <>
        <Head label="IS IT RIGHT FOR YOU?" title={decision.title} />
        <div className="service-detail is-pair">
          <List title={decision.yes.title} items={decision.yes.items} icon={Check} />
          <List className="is-problem" title={decision.no.title} items={decision.no.items} icon={Minus} />
        </div>
      </>
    )
  );

  // Advice starts with how we reach it. Everything else starts with what we build.
  const sections = service.approachFirst
    ? { approach: approachSection, offer: offerSection, decision: decisionSection, useCases: useCaseSection }
    : { offer: offerSection, useCases: useCaseSection, decision: decisionSection, approach: approachSection };

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          category: category.name,
          description: service.description,
          url: `${site.url}/services/${service.slug}`,
          provider: { "@id": `${site.url}/#organisation` },
        }}
      />
      <JsonLd data={faqSchema(service.faqs)} />
      <PageHero
        label={service.title}
        title={service.headline}
        back={{ href: `/services#${category.id}`, label: category.name }}
        intro={
          <p>
            {service.description}
            <span className="mt-3 block">
              <b>You get:</b> {service.receives}
            </span>
          </p>
        }
        aside={
          service.scene ? (
            <Scene name={service.scene} />
          ) : (
            example && (
              <div className="hero-example">
                <p>Illustrative example</p>
                <h2>{example.title}</h2>
                <ul className={service.approachFirst ? "" : "is-sequence"}>
                  {example.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ul>
              </div>
            )
          )
        }
      >
        <div className="button-row">
          <ServiceCta service={service.title} />
          <DialogButton dialog="meet" className="btn btn-ghost">
            Book a meeting
          </DialogButton>
        </div>
      </PageHero>
      <section className="band">
        <Head label="THE CHALLENGE" title={challenges.title} />
        <div className="service-detail is-pair">
          <List className="is-problem" title="What gets in the way" items={challenges.items} icon={Minus} />
          <List title="What improves" items={service.outcomes} icon={ArrowRight} />
        </div>
      </section>
      {Object.entries(sections).map(([name, content], index) => (
        <section className={`band ${index % 2 ? "" : "tint"}`} key={name}>
          {content}
        </section>
      ))}
      <section className="band tint service-faq">
        <div>
          <p className="section-label">COMMON QUESTIONS</p>
          <h2>Before you decide</h2>
          <p className="lead">
            Something else on your mind?{" "}
            <a className="inline-link" href="#contact">
              Ask us directly
            </a>
            .
          </p>
        </div>
        <FaqList items={service.faqs} />
      </section>
      <section className="band">
        <Head label="RELATED SERVICES" title="Often considered together" />
        <ul className="link-cards">
          {service.related.map((slug) => {
            const other = getService(slug);
            return (
              other && (
                <li key={slug}>
                  <h3>
                    <Link href={`/services/${slug}`}>
                      {other.title}
                      <ArrowRight className="icon" aria-hidden />
                    </Link>
                  </h3>
                  <p>{other.summary}</p>
                </li>
              )
            );
          })}
        </ul>
      </section>
    </>
  );
}
