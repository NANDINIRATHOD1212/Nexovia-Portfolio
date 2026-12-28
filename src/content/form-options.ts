import type { ServiceMenu } from "./services";

export const budgets = [
  "Under $1,000",
  "$1,000–$5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000+",
  "Not decided yet",
] as const;

export const projectStages = [
  "Just an idea",
  "Planning stage",
  "Improving something we already have",
  "Replacing an old system",
  "Ready to start",
] as const;

/** "How can we help?" list, grouped by service category. The categories come from serviceMenu. */
export const serviceOptions = (menu: ServiceMenu) => [
  { label: "Not sure where to start?", options: ["Not sure yet", "Other"] },
  ...menu.map(({ name, services }) => ({ label: name, options: services.map(({ title }) => title) })),
];
