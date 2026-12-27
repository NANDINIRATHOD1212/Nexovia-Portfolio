import type { SceneName } from "@/components/scenes";

export type CategoryId = "ai" | "automation" | "development" | "business-technology";
export type Item = { title: string; text: string };
export type Question = { question: string; answer: string };

/**
 * Everything one service page says. Write for a business owner: the problem first, the technology last.
 * Never add results, client numbers, guarantees or certifications that cannot be proven.
 */
export type Service = {
  slug: string;
  /** Service name, used in menus, cards, the enquiry form and structured data */
  title: string;
  /** Main heading on the page: the business result, not the technology */
  headline: string;
  /** One sentence for cards */
  summary: string;
  /** Completes "Right for you if ..." on cards */
  rightIf: string;
  description: string;
  /** Completes "You get: ..." */
  receives: string;
  /** The hero shows an illustration, or a short example of the service at work */
  scene?: SceneName;
  example?: { title: string; steps: string[] };
  challenges: { title: string; items: string[] };
  /** How the business benefits. Describe the aim; do not promise figures. */
  outcomes: string[];
  offer: { title: string; items: Item[] };
  capabilities: string[];
  useCases: { title: string; items: Item[] };
  /** Honest advice on when to choose this service, and when not to */
  decision?: { title: string; yes: Item & { items: string[] }; no: Item & { items: string[] } };
  /** Shows the n8n, Zapier and Make comparison instead of `decision` */
  comparePlatforms?: boolean;
  approach: { title: string; steps: Item[] };
  /** Advisory services explain how they work before listing what is covered */
  approachFirst?: boolean;
  faqs: Question[];
  related: [string, string, string];
  /** Small print for technical readers */
  technical: string;
  seoTitle: string;
};

/** Keeps the two halves of `decision` short to write */
export const side = (title: string, items: string[], text = "") => ({ title, text, items });
