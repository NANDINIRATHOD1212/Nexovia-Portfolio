/**
 * Building blocks of the Terms and the Privacy Policy. Section and clause numbers are added automatically.
 *
 * Inside any text:
 *   **bold**               a defined term
 *   {{legalName}}          a company detail or default from details.ts
 *   [[payments]]           a link to a section of the same document, shown as "Section 7"
 *   [[privacy:rights]]     a link to a section of the other document (terms: or privacy:)
 *   [link text](/page)     any other link
 *
 * `npm run test` checks that every detail and section link exists.
 */
export type Clause =
  /** A numbered clause */
  | string
  /** A numbered clause followed by points (a), (b), (c) */
  | { text: string; items: string[] }
  /** A small heading between clauses */
  | { heading: string }
  /** Plain text only. The first column names each row. */
  | { table: { caption: string; columns: string[]; rows: string[][] } }
  /** Contact details, by their names in details.ts */
  | { details: string[] };

export type LegalSection = { id: string; title: string; clauses: Clause[] };

export type LegalDocument = {
  title: string;
  description: string;
  path: string;
  intro: string;
  /** The other document, linked at the top and bottom of the page */
  related: { label: string; href: string };
  sections: LegalSection[];
};
