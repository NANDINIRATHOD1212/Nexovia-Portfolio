import type { MetadataRoute } from "next";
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
    "/privacy-policy",
    "/terms-and-conditions",
  ];
  return paths.map((path) => ({ url: `${site.url}${path}` }));
}
