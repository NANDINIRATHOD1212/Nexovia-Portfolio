import { aiServices } from "./service-pages/ai";
import { automationServices } from "./service-pages/automation";
import { businessTechnologyServices } from "./service-pages/business-technology";
import { developmentServices } from "./service-pages/development";
import { systemServices } from "./service-pages/systems";
import type { CategoryId, Service } from "./service-pages/types";

export type { CategoryId, Service };

type Category = {
  /** Also the anchor on /services, e.g. /services#ai */
  id: CategoryId;
  name: string;
  /** Heading of the category on /services */
  headline: string;
  description: string;
  /** Short line for the homepage */
  short: string;
  services: Service[];
};

/** The four service categories. The text of each service is in the service-pages folder. */
export const serviceCategories: Category[] = [
  {
    id: "ai",
    name: "AI Services",
    headline: "Put AI to work where it helps",
    description:
      "Answer customers sooner, prepare work faster and learn from your own data. People stay in charge of what matters, and we tell you when a simpler option would do.",
    short: "Chatbots, voice agents, AI tools and advice",
    services: aiServices,
  },
  {
    id: "automation",
    name: "Automation Services",
    headline: "Take routine work off your team",
    description:
      "Connect the tools you already pay for, so information moves without copying, chasing or reminders. We help you pick the right platform and set it up properly.",
    short: "Connected tools with n8n, Zapier and Make.com",
    services: automationServices,
  },
  {
    id: "development",
    name: "Modern Development",
    headline: "Build the product your business needs",
    description:
      "Launch something new, improve what you have or replace what no longer fits. We match the way it is built to your goal and budget, from a simple internal tool to a full product.",
    short: "Websites, apps, SaaS, ERP and CRM systems",
    services: [...developmentServices, ...systemServices],
  },
  {
    id: "business-technology",
    name: "Business Technology",
    headline: "Run on technology you can rely on",
    description:
      "Get your hosting, systems and suppliers in good order, and make the next big technology decision with clear advice instead of guesswork.",
    short: "Cloud, IT and technology advice",
    services: businessTechnologyServices,
  },
];

export const services = serviceCategories.flatMap((category) => category.services);

/** Names only. Client components receive this instead of the full text, which would slow every page. */
export const serviceMenu = serviceCategories.map(({ id, name, services }) => ({
  id,
  name,
  services: services.map(({ slug, title }) => ({ slug, title })),
}));
export type ServiceMenu = typeof serviceMenu;

export const getService = (slug: string) => services.find((service) => service.slug === slug);

export const getCategory = (slug: string) =>
  serviceCategories.find((category) => category.services.some((service) => service.slug === slug));

/** Helps visitors who know what they need but not what it is called. */
export const commonNeeds: { need: string; slugs: string[] }[] = [
  {
    need: "Build a new digital product",
    slugs: ["saas-development", "ui-ux-design", "ai-assisted-development"],
  },
  { need: "Get a business website, store or app", slugs: ["web-development", "ecommerce", "mobile-apps"] },
  { need: "Connect the systems we already use", slugs: ["api-integration", "ai-automation"] },
  { need: "Stop doing repetitive work by hand", slugs: ["ai-automation", "zapier-automation", "agentic-ai"] },
  {
    need: "Bring AI into the way we work",
    slugs: ["ai-consulting", "ai-integration", "ai-chatbot-development"],
  },
  {
    need: "Replace spreadsheets with one system",
    slugs: ["erp-development", "crm-development", "custom-software"],
  },
  {
    need: "Fix or improve what we already have",
    slugs: ["technology-consulting", "web-development", "it-consulting"],
  },
  {
    need: "Look after our software, cloud and IT",
    slugs: ["software-maintenance", "cloud-services", "it-consulting"],
  },
];
