import { Insights } from "@/components/sections/Insights";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Insights: Software, App and AI Decisions",
  description:
    "Practical guides for owners, founders and product teams: fix or rebuild software, native or cross-platform apps, and workflow automation or AI agents.",
  path: "/insights",
});

export default function InsightsPage() {
  return <Insights />;
}
