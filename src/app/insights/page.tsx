import { Insights } from "@/components/sections/Insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights: Practical Software Guides",
  description:
    "Short guides on fixing or rebuilding an app, native or cross-platform development, and when a workflow needs an AI agent.",
  path: "/insights",
});

export default function InsightsPage() {
  return <Insights headingLevel="h1" />;
}
