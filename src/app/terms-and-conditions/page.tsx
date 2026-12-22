import { LegalPage } from "@/components/ui/LegalPage";
import { terms } from "@/content/legal";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Terms and Conditions",
  description: "Terms for using the Nexovia Technologies website and requesting a free review.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return <LegalPage title="Terms and Conditions" blocks={terms} />;
}
