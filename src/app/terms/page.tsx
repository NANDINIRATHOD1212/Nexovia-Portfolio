import { LegalPage, legalMetadata } from "@/components/ui/LegalPage";
import { terms } from "@/content/legal/terms";

export const metadata = legalMetadata(terms);

export default function TermsPage() {
  return <LegalPage document={terms} name="terms" />;
}
