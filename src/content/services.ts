import type { SceneName } from "@/components/scenes";

export type Service = {
  slug: string;
  scene: SceneName;
  title: string;
  description: string;
  /** Completes the sentence "You receive: ..." */
  receives: string;
  capabilities: string[];
  /** Matching option in the enquiry form's "Service required" list */
  enquiryOption: string;
  goodFit: string[];
  deliverables: string[];
  seoTitle: string;
};

export const services: Service[] = [
  {
    slug: "generative-ai",
    scene: "GenerativeAi",
    title: "Generative AI Development",
    description:
      "Give customers and staff quick, accurate answers from your own content. We build AI assistants and add language-model features to the products you already use.",
    receives: "a working assistant with source links, quality tests and usage monitoring.",
    capabilities: ["LLM integration", "RAG", "AI assistants", "Knowledge bases"],
    enquiryOption: "Generative AI Development",
    goodFit: [
      "People ask your team the same questions daily",
      "Answers are buried in documents, tickets or chats",
      "You want AI inside a product you already have",
    ],
    deliverables: [
      "An assistant grounded in your own content",
      "Source links, so answers can be checked",
      "An evaluation set to test quality before launch",
      "Usage and cost monitoring",
    ],
    seoTitle: "Generative AI Development Services",
  },
  {
    slug: "agentic-ai",
    scene: "AgenticAi",
    title: "Agentic AI Solutions",
    description:
      "Some tasks are too varied for fixed rules and too repetitive for your team. We build AI agents that plan the steps, use your tools and ask for approval when it matters.",
    receives: "an agent with defined permissions, approval points and a full activity log.",
    capabilities: ["Tool use", "Multi-step workflows", "Human approval", "Audit logs"],
    enquiryOption: "Agentic AI Solutions",
    goodFit: [
      "A task needs judgement, not just fixed rules",
      "Work jumps between several systems",
      "Someone still has to approve the important steps",
    ],
    deliverables: [
      "An agent with clearly limited permissions",
      "Approval points where a person decides",
      "A log of every step the agent took",
      "Fallbacks for when it is unsure",
    ],
    seoTitle: "Agentic AI Solutions and AI Agent Development",
  },
  {
    slug: "mobile-apps",
    scene: "MobileApps",
    title: "Mobile App Development",
    description:
      "Reach customers on the device they use most. We design and develop Android and iOS apps, and improve existing ones that are slow or unstable.",
    receives: "tested app builds, the backend they need and help with store release.",
    capabilities: ["Android", "iOS", "Flutter", "React Native"],
    enquiryOption: "Mobile App Development",
    goodFit: [
      "Customers come back often enough to want an app",
      "You need the camera, location, push or offline use",
      "An existing app is slow, dated or unstable",
    ],
    deliverables: [
      "Interactive design before development",
      "Android and iOS builds",
      "Backend and admin panel where needed",
      "Store listing and release support",
    ],
    seoTitle: "Mobile App Development for Android and iOS",
  },
  {
    slug: "web-development",
    scene: "WebDevelopment",
    title: "Website & Web App Development",
    description:
      "Replace a dated website or a tangle of spreadsheets. We build business websites, customer portals, dashboards and web applications that are fast and easy to update.",
    receives: "a responsive, search-friendly site or web app your team can manage.",
    capabilities: ["Business websites", "Dashboards", "Portals", "Web apps"],
    enquiryOption: "Website Development",
    goodFit: [
      "Your site no longer reflects the business",
      "Staff work from spreadsheets a portal could replace",
      "Pages are slow or hard to update",
    ],
    deliverables: [
      "Responsive design for every key page",
      "A fast, search-friendly build",
      "Content your team can edit",
      "Analytics and hosting setup",
    ],
    seoTitle: "Website and Web App Development Company",
  },
  {
    slug: "ecommerce",
    scene: "Ecommerce",
    title: "E-commerce Website Development",
    description:
      "Make it easy to find, choose and pay. We build online stores that connect your products, payments, shipping and orders in one place.",
    receives: "a complete storefront, a clear checkout and tools to manage orders.",
    capabilities: ["Online stores", "Payments", "Product management", "Checkout"],
    enquiryOption: "E-commerce Development",
    goodFit: [
      "You are opening your first online store",
      "Shoppers leave during checkout",
      "Stock, orders and shipping live in separate tools",
    ],
    deliverables: [
      "Storefront and product pages",
      "A short, clear checkout",
      "Payment and shipping integrations",
      "Order and catalogue management",
    ],
    seoTitle: "E-commerce Website Development",
  },
  {
    slug: "custom-software",
    scene: "CustomSoftware",
    title: "Custom Software Development",
    description:
      "When off-the-shelf tools don’t fit, your team works around them. We build software around the way your business operates and connect it to the systems you want to keep.",
    receives: "software shaped to your workflow, with documentation and handover.",
    capabilities: ["Internal tools", "Integrations", "Legacy upgrades", "APIs"],
    enquiryOption: "Custom Software",
    goodFit: [
      "Off-the-shelf tools cover only part of the job",
      "You pay for several products to do one thing",
      "An old system is holding up the rest",
    ],
    deliverables: [
      "A mapped workflow before any code",
      "Software shaped around your process",
      "Data migration where needed",
      "Documentation and handover",
    ],
    seoTitle: "Custom Software Development Company",
  },
  {
    slug: "saas-development",
    scene: "Saas",
    title: "SaaS Product Development",
    description:
      "Turn a product idea or early prototype into software customers can subscribe to. We plan accounts, billing and data separation from the start, so you avoid expensive rework.",
    receives: "a focused first release with user accounts, subscriptions and monitoring.",
    capabilities: ["MVPs", "Multi-tenancy", "Subscriptions", "Admin tools"],
    enquiryOption: "SaaS Development",
    goodFit: [
      "You have an idea and need a first version",
      "A prototype has to become a real product",
      "Billing or user roles were added as an afterthought",
    ],
    deliverables: [
      "A first release focused on the essentials",
      "User accounts, roles and separate customer data",
      "Subscription billing",
      "Deployment and monitoring setup",
    ],
    seoTitle: "SaaS Product Development",
  },
  {
    slug: "ai-automation",
    scene: "Automation",
    title: "AI & Business Process Automation",
    description:
      "Stop copying data between tools and chasing routine tasks. We connect your systems and automate the repeatable steps, using AI only where it adds value.",
    receives: "tested workflows, failure alerts and a simple guide for your team.",
    capabilities: ["n8n", "Make", "Zapier", "Custom workflows"],
    enquiryOption: "AI Automation",
    goodFit: [
      "Staff copy data from one tool to another",
      "Leads or invoices wait for someone to notice",
      "Reports are rebuilt by hand every week",
    ],
    deliverables: [
      "A shortlist of what is worth automating",
      "Connected tools and triggers",
      "Alerts when something fails",
      "A guide your team can follow",
    ],
    seoTitle: "AI Automation Services",
  },
  {
    slug: "ui-ux-design",
    scene: "UiUx",
    title: "UI/UX Design & Product Engineering",
    description:
      "Find out what confuses users before you pay to build it. We map user journeys, design the screens and test ideas with clickable prototypes.",
    receives: "approved designs, a prototype and reusable components for development.",
    capabilities: ["User journeys", "Wireframes", "Prototypes", "Design systems"],
    enquiryOption: "UI/UX Design",
    goodFit: [
      "You want to see it before paying to build it",
      "Users get lost in the current product",
      "Screens look inconsistent across the product",
    ],
    deliverables: [
      "User journeys and wireframes",
      "A clickable prototype",
      "A reusable component set",
      "Design files ready for developers",
    ],
    seoTitle: "UI/UX Design and Product Engineering",
  },
];

export const getService = (slug: string) => services.find((service) => service.slug === slug);
