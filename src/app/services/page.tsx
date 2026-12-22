import { Services } from "@/components/sections/Services";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software Development Services",
  description:
    "AI, web, mobile, e-commerce, SaaS, automation and custom software development for startups and growing businesses in India and worldwide.",
  path: "/services",
});

export default function ServicesPage() {
  return <Services headingLevel="h1" />;
}
