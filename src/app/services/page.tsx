import { Services } from "@/components/sections/Services";
import { JsonLd } from "@/components/ui/JsonLd";
import { services } from "@/content/services";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Services: AI, Automation, Software & Cloud",
  description:
    "AI, automation, websites, apps, custom software, cloud and IT consulting. See which service fits the problem your business needs to solve.",
  path: "/services",
});

const listSchema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  itemListElement: services.map(({ slug, title }, index) => ({
    "@type": "ListItem",
    position: index + 1,
    name: title,
    url: `${site.url}/services/${slug}`,
  })),
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={listSchema} />
      <Services />
    </>
  );
}
