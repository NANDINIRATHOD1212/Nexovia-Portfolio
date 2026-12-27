/** Company details used across the site. Change them here and every page updates. */
export const site = {
  name: "Nexovia Technologies",
  tagline: "Built Around Your Business",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://nexovia.tech").replace(/\/$/, ""),
  title: "Nexovia | Websites, Apps & Automation for Growing Businesses",
  description:
    "We help growing businesses win customers, cut manual work and replace tools that no longer fit, with websites, apps, automation and custom software. Get a free review.",
  // TODO: switch to a domain address (for example hello@nexovia.tech) once the domain mailbox exists.
  email: "teams.nexovia@gmail.com",
  phone: { display: "+91 9098677619", e164: "+919098677619", whatsapp: "919098677619" },
  /** Links appear in the footer as soon as a URL is added. */
  social: { linkedin: "", instagram: "" },
  /** Set to true after a legal professional has approved the Privacy Policy and Terms. */
  legalReviewed: false,
} as const;

export const navigation = [
  { label: "Services", href: "/#services" },
  { label: "Free review", href: "/#review" },
  { label: "How we work", href: "/#how-we-work" },
  { label: "About", href: "/#about" },
  { label: "FAQ", href: "/#faq" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "#contact" },
] as const;

/** Header and mobile menu. Free review and Contact are left out because the two buttons beside them go there. */
export const menu = navigation.filter(({ label }) => label !== "Free review" && label !== "Contact");
