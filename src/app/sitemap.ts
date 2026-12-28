import type { MetadataRoute } from "next";
import { legalReady } from "@/components/ui/LegalPage";
import { insights } from "@/content/insights";
import { services } from "@/content/services";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/services",
    ...services.map(({ slug }) => `/services/${slug}`),
    "/free-review",
    "/book",
    "/insights",
    ...insights.map(({ slug }) => `/insights/${slug}`),
    // Drafts are left out until the details are complete and the wording is approved
    ...(legalReady ? ["/privacy-policy", "/terms"] : []),
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
