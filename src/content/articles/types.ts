/**
 * Building blocks of guides. Legal pages use their own format in content/legal.
 * Text may contain **bold** and [links](/services/web-development).
 */
export type ContentBlock =
  | { heading: string }
  | { subheading: string }
  | { text: string }
  | { list: string[] }
  | { steps: string[] }
  /** The first column names each row. On phones every row becomes a block of its own. */
  | { table: { caption: string; columns: string[]; rows: string[][] } }
  | { cta: { text: string; label: string; href: string } }
  | { sources: { title: string; publisher: string; url: string }[] };

export type Insight = {
  slug: string;
  /** Subject shown above the title */
  category: string;
  /** H1 */
  title: string;
  /** The business question the guide answers, shown on cards and under the title */
  summary: string;
  /** Link text on the card */
  readMore: string;
  seo: {
    title: string;
    description: string;
    primaryKeyword: string;
    secondaryKeywords: string[];
    /** What the reader wants when they search. For the team, not shown on the site. */
    intent: string;
  };
  /** Date the facts and sources were last checked (YYYY-MM-DD). Update it only after a real check. */
  reviewed: string;
  /** The service pages a reader is most likely to need next */
  services: string[];
  /** Closing invitation. `review` offers the free review, which only suits an existing website or app. */
  end: { title: string; text: string; review?: boolean };
  body: ContentBlock[];
};
