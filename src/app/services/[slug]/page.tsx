import Link from "next/link";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { ServiceCta } from "@/components/forms/ServiceCta";
import { Scene } from "@/components/scenes";
import { DialogButton } from "@/components/ui/DialogButton";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { site } from "@/content/site";
import { getService, services } from "@/content/services";
import { breadcrumbSchema, pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => services.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props) {
  const service = getService((await params).slug);
  return service
    ? pageMetadata({
        title: service.seoTitle,
        description: service.description,
        path: `/services/${service.slug}`,
      })
    : {};
}

const List = ({ title, items }: { title: string; items: string[] }) => (
  <div>
    <h2>{title}</h2>
    <ul>
      {items.map((item) => (
        <li key={item}>
          <Check className="icon" aria-hidden />
          {item}
        </li>
      ))}
    </ul>
  </div>
);

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).slug);
  if (!service) notFound();
  const position = services.indexOf(service);
  const related = [1, 2, 3, 4].map((step) => services[(position + step * 2) % services.length]);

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
          description: service.description,
          url: `${site.url}/services/${service.slug}`,
          provider: { "@id": `${site.url}/#organisation` },
        }}
      />
      <PageHero
        title={service.title}
        back={{ href: "/services", label: "All services" }}
        intro={
          <p>
            {service.description}
            <span className="mt-3 block">
              <b>You receive:</b> {service.receives}
            </span>
          </p>
        }
        aside={<Scene name={service.scene} />}
      >
        <div className="button-row">
          <ServiceCta service={service.enquiryOption} />
          <DialogButton dialog="meet" className="btn btn-ghost">
            Book a meeting
          </DialogButton>
        </div>
      </PageHero>
      <section className="band">
        <div className="detail-columns">
          <List title="A good fit when" items={service.goodFit} />
          <List title="What we deliver" items={service.deliverables} />
          <List title="Capabilities" items={service.capabilities} />
        </div>
      </section>
      <section className="band tint py-14">
        <h2 className="text-[28px]">Often paired with</h2>
        <div className="related-links">
          {related.map(({ slug, title }) => (
            <Link key={slug} href={`/services/${slug}`}>
              {title}
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
