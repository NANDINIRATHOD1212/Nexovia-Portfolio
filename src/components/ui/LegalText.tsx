import Link from "next/link";
import { legalDefaults, legalDetails } from "@/content/legal/details";
import { privacy } from "@/content/legal/privacy";
import { terms } from "@/content/legal/terms";
import { site } from "@/content/site";

export const sectionId = (id: string) => `section-${id}`;

const documents = { terms, privacy };
export type DocumentName = keyof typeof documents;

/** A company detail from details.ts or site.ts. Unknown details show a highlighted placeholder. */
export function LegalDetail({ name }: { name: string }) {
  if (name === "email" || name.endsWith("Email")) {
    const address = name === "email" ? site.email : legalDetails[name].value;
    if (address) return <a href={`mailto:${address}`}>{address}</a>;
  }
  if (name === "phone") return <a href={`tel:${site.phone.e164}`}>{site.phone.display}</a>;
  if (name in legalDefaults) return legalDefaults[name];
  const { value, placeholder } = legalDetails[name];
  return value || <mark className="legal-blank">[{placeholder}]</mark>;
}

/** Turns the markers described in content/legal/types.ts into elements. */
export function LegalText({ text, within }: { text: string; within: DocumentName }) {
  return text.split(/(\*\*[^*]+\*\*|\{\{\w+\}\}|\[\[[\w:-]+\]\]|\[[^\]]+\]\([^)]+\))/).map((part, index) => {
    if (part.startsWith("**")) return <b key={index}>{part.slice(2, -2)}</b>;
    if (part.startsWith("{{")) return <LegalDetail key={index} name={part.slice(2, -2)} />;
    if (part.startsWith("[[")) {
      const [id, name = within] = part.slice(2, -2).split(":").reverse() as [string, DocumentName?];
      const target = documents[name];
      const number = target.sections.findIndex((section) => section.id === id) + 1;
      if (name === within)
        return (
          <a key={index} href={`#${sectionId(id)}`}>
            Section {number}
          </a>
        );
      return (
        <Link key={index} href={`${target.path}#${sectionId(id)}`}>
          Section {number} of our {target.title}
        </Link>
      );
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link)
      return (
        <Link key={index} href={link[2]}>
          {link[1]}
        </Link>
      );
    return part;
  });
}
