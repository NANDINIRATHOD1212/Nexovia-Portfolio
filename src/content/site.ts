/** Company details used across the site. Change them here and every page updates. */
export const site = {
  name: "Nexovia Technologies",
  tagline: "Engineering Without Borders",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://nexovia.tech").replace(/\/$/, ""),
  title: "Nexovia Technologies | AI, web and app development company",
  description:
    "Nexovia Technologies builds websites, mobile apps, AI agents and custom software for startups and growing businesses in India and worldwide. Request a free website or app review.",
  email: "teams.nexovia@gmail.com",
  phone: { display: "+91 9098677619", e164: "+919098677619", whatsapp: "919098677619" },
  /** Links appear in the footer as soon as a URL is added. */
  social: { linkedin: "", instagram: "" },
  /** Set to true after a legal professional has approved the Privacy Policy and Terms. */
  legalReviewed: false,
} as const;

export const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/#services" },
  { label: "Industries", href: "/#industries" },
  { label: "Our Approach", href: "/#approach" },
  { label: "About Us", href: "/#about" },
  { label: "Insights", href: "/#insights" },
  { label: "Contact", href: "#contact" },
] as const;
