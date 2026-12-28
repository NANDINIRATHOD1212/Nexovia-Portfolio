/**
 * The problems clients bring to us most often, grouped by what they want to improve.
 * Each slug links to its page in services.ts, which holds the full detail.
 *
 * `need` and `answer` appear on the homepage. Keep each to one short line, and write "need" the way an
 * owner would describe the problem.
 */
export const pillars = [
  {
    name: "Win more customers",
    summary: "Be easy to find, easy to buy from and worth coming back to.",
    items: [
      {
        slug: "web-development",
        need: "Your website brings in too few enquiries",
        answer: "A clear, fast website your own team can update",
      },
      {
        slug: "ecommerce",
        need: "Shoppers leave before they pay",
        answer: "An online store with a simple checkout",
      },
      {
        slug: "mobile-apps",
        need: "Booking or reordering is too much effort",
        answer: "An app for Android and iPhone",
      },
    ],
  },
  {
    name: "Run smoother operations",
    summary: "Take repetitive work off your team and stop things slipping through.",
    items: [
      {
        slug: "ai-automation",
        need: "Your team retypes the same information",
        answer: "Connected tools that do the routine steps",
      },
      {
        slug: "ai-chatbot-development",
        need: "The same questions come up every day",
        answer: "An AI assistant that uses your documents",
      },
      {
        slug: "erp-development",
        need: "Stock, sales and accounts never match",
        answer: "One connected ERP system for every team",
      },
    ],
  },
  {
    name: "Build what comes next",
    summary: "Replace what you have outgrown, or turn an idea into a working product.",
    items: [
      {
        slug: "custom-software",
        need: "Spreadsheets are running the business",
        answer: "One system built around the way you work",
      },
      {
        slug: "saas-development",
        need: "You have a product idea, but no first version",
        answer: "A focused first release, ready for subscribers",
      },
      {
        slug: "ui-ux-design",
        need: "People get lost in your website or app",
        answer: "Clearer designs you can try before you build",
      },
    ],
  },
] as const;
