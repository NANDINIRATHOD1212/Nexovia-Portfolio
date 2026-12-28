import { LegalPage, legalMetadata } from "@/components/ui/LegalPage";
import { privacy } from "@/content/legal/privacy";

export const metadata = legalMetadata(privacy);

export default function PrivacyPolicyPage() {
  return <LegalPage document={privacy} name="privacy" />;
}
