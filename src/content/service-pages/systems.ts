import { side, type Service } from "./types";

/** Systems that run a business day to day. Listed under Modern Development. */
export const systemServices: Service[] = [
  {
    slug: "erp-development",
    title: "ERP Development",
    headline: "Run stock, production, sales and accounts from one system",
    summary: "One connected system for orders, purchasing, stock, production and reporting.",
    rightIf: "each department keeps its own version of the numbers",
    description:
      "When every department works in its own file, nobody sees the whole order. We build enterprise resource planning (ERP) systems that follow a job from enquiry to invoice, so each team works from the same figures.",
    receives: "an ERP system built in modules, with your existing records moved across and checked.",
    example: {
      title: "One order, seen by every team",
      steps: [
        "Sales confirms the order",
        "Stock is reserved and shortages are flagged",
        "Production or dispatch gets the job",
        "The invoice is prepared from the same record",
      ],
    },
    challenges: {
      title: "What happens when operations are disconnected",
      items: [
        "Stock on screen does not match stock on the shelf",
        "Orders are typed again for production, dispatch and accounts",
        "Month-end reports take days to put together",
        "Nobody can say what a job really cost",
      ],
    },
    outcomes: [
      "One set of figures for every department",
      "Shortages and delays visible before they reach the customer",
      "Reports drawn from daily work, not rebuilt by hand",
    ],
    offer: {
      title: "Start with the modules you need",
      items: [
        { title: "Inventory", text: "Stock levels, transfers, batches and reorder points by location." },
        { title: "Production", text: "Materials, work orders and progress on the shop floor." },
        { title: "Sales and purchasing", text: "Quotes, orders, suppliers and deliveries in one flow." },
        { title: "Finance links", text: "Invoices and payments passed to your accounting software." },
        {
          title: "Management reports",
          text: "Current orders, stock value and margins without a spreadsheet.",
        },
        { title: "Data migration", text: "Items, customers and open orders cleaned, moved and checked." },
      ],
    },
    capabilities: [
      "Multiple locations",
      "Roles and approvals",
      "Barcode scanning",
      "Accounting links",
      "Change history",
    ],
    useCases: {
      title: "Where an ERP system earns its place",
      items: [
        { title: "Manufacturers", text: "Plan materials and follow each job through production." },
        { title: "Distributors", text: "See what is available, reserved and on its way across warehouses." },
        { title: "Project businesses", text: "Compare purchasing, labour and billing for each project." },
      ],
    },
    decision: {
      title: "Custom ERP or a ready-made product?",
      yes: side("Build your own when", [
        "Your process is unusual and gives you an advantage",
        "Ready-made products would need heavy changes",
        "You want to begin with one or two modules",
      ]),
      no: side("Choose a product when", [
        "Standard purchasing, stock and accounts are enough",
        "You can adapt your process to the software",
        "You need many modules working very soon",
      ]),
    },
    approach: {
      title: "One department at a time, not one risky switch",
      steps: [
        { title: "Follow an order", text: "We trace real orders through every team and note each gap." },
        { title: "Pick the first module", text: "Usually stock or orders, where errors cost the most." },
        { title: "Run side by side", text: "The new module is checked against your current records." },
        { title: "Add the next", text: "Each module goes live once the one before it is trusted." },
      ],
    },
    faqs: [
      {
        question: "Do we have to replace everything at once?",
        answer:
          "No. We recommend against it. A phased start limits the disruption and lets your team learn one part before the next arrives.",
      },
      {
        question: "Can we keep our accounting software?",
        answer:
          "Often, yes, if it offers a way to connect or import data. We check this before we quote, because it affects the design.",
      },
      {
        question: "Would you tell us if a ready-made ERP is better?",
        answer:
          "Yes. If a standard product covers your needs, building your own rarely makes sense. We can help you compare the options and connect the one you choose.",
      },
    ],
    related: ["crm-development", "custom-software", "api-integration"],
    technical:
      "modular web applications, relational databases, role-based access, reporting and accounting APIs.",
    seoTitle: "Custom ERP Software Development",
  },
  {
    slug: "crm-development",
    title: "CRM Development",
    headline: "Know every customer, every deal and the next step",
    summary: "One place for leads, conversations, quotes and follow-ups, built around how you sell.",
    rightIf: "leads live in inboxes, chats and personal spreadsheets",
    description:
      "Deals are often lost to silence, not to competitors. We build customer relationship management (CRM) systems that hold every contact, conversation and quote together, and remind the right person when it is time to follow up.",
    receives: "a CRM that matches your sales stages, with contacts imported and your team trained.",
    example: {
      title: "A new lead, properly followed up",
      steps: [
        "An enquiry arrives from the website",
        "It is assigned to one named person",
        "A reminder appears if nobody has replied",
        "The quote and its outcome stay on the record",
      ],
    },
    challenges: {
      title: "Where sales quietly slip away",
      items: [
        "Nobody is sure who is dealing with a lead",
        "Follow-ups depend on memory",
        "Customer history leaves when a salesperson does",
        "The sales forecast is a guess",
      ],
    },
    outcomes: [
      "Every enquiry has an owner and a next step",
      "Anyone can pick up a customer conversation",
      "A clear view of deals at each stage",
    ],
    offer: {
      title: "The parts of a CRM people really use",
      items: [
        { title: "Customer records", text: "Contacts, notes, quotes and documents on one page." },
        { title: "Sales pipeline", text: "Your own stages, with the value and age of every deal." },
        { title: "Follow-up reminders", text: "Tasks that appear on time and reach the right person." },
        { title: "Lead capture", text: "Website forms, email and other channels feeding one list." },
        { title: "Service history", text: "Requests and complaints beside the sales record." },
        { title: "Sales reports", text: "Where leads come from, and where deals stall." },
      ],
    },
    capabilities: [
      "Your own sales stages",
      "Email and calendar links",
      "Mobile access",
      "Permissions",
      "Import and export",
    ],
    useCases: {
      title: "Teams that benefit most",
      items: [
        { title: "Field sales", text: "Update a visit from a phone before the next one." },
        { title: "Property and agencies", text: "Match enquiries to listings and book viewings." },
        { title: "Service companies", text: "Track renewals, contracts and repeat work." },
      ],
    },
    decision: {
      title: "Do you need a custom CRM?",
      yes: side("Build or extend when", [
        "Your sales process does not fit standard stages",
        "The CRM must work closely with your own systems",
        "You pay for many features nobody opens",
      ]),
      no: side("Use a ready-made CRM when", [
        "Your sales process is simple",
        "You have only a few users",
        "Standard reports answer your questions",
      ]),
    },
    approach: {
      title: "Designed with the people who sell",
      steps: [
        { title: "Watch how you sell", text: "We learn the real stages, not the ones in the manual." },
        { title: "Keep it short", text: "Only information that helps the next conversation is required." },
        { title: "Import and test", text: "Your team tries it with real contacts and current deals." },
        { title: "Adjust after use", text: "We refine it once people have worked with it for a few weeks." },
      ],
    },
    faqs: [
      {
        question: "Can you improve the CRM we already have?",
        answer:
          "Often, yes. Cleaner stages, better reminders or a link to another system can be enough. We look at that before suggesting a new one.",
      },
      {
        question: "How do we get the team to use it?",
        answer:
          "Make it quicker than the spreadsheet. We ask for fewer fields, fill in what we can automatically and involve salespeople in the design.",
      },
      {
        question: "Can you bring in our existing contacts?",
        answer:
          "Yes, from spreadsheets and from most systems that can export data. We remove obvious duplicates and you check a sample before the full import.",
      },
    ],
    related: ["erp-development", "ai-automation", "ai-chatbot-development"],
    technical: "custom CRM applications, CRM APIs, email and calendar integration, and data import.",
    seoTitle: "Custom CRM Development",
  },
  {
    slug: "api-integration",
    title: "API Development & Integration",
    headline: "Make your systems share information, without the copying",
    summary: "Reliable links between your website, apps, payments, accounts and suppliers.",
    rightIf: "two systems need to talk and no ready-made link does the job",
    description:
      "An API is the agreed way for one system to exchange information with another. We connect the software you depend on, and build APIs of your own when partners or apps need safe access to your data.",
    receives: "tested, documented connections, with alerts when something fails.",
    example: {
      title: "A payment that updates everything",
      steps: [
        "The customer pays online",
        "The gateway confirms the payment",
        "The order and invoice are updated",
        "A failed update is retried and reported",
      ],
    },
    challenges: {
      title: "Signs of a missing or weak connection",
      items: [
        "Staff export from one system to import into another",
        "Payments and orders have to be matched by hand",
        "A connection fails and customers notice first",
        "Partners ask for data you can only send by email",
      ],
    },
    outcomes: [
      "Information entered once and used everywhere",
      "Problems found by an alert, not by a customer",
      "A safe way to give partners and apps the data they need",
    ],
    offer: {
      title: "Connections we build",
      items: [
        { title: "Payment gateways", text: "Checkout, refunds and payment status passed to your orders." },
        { title: "Business software", text: "Accounts, CRM, ERP and stock systems kept in step." },
        { title: "Delivery and messaging", text: "Couriers, maps, SMS, email and WhatsApp services." },
        { title: "Your own API", text: "Controlled access for your mobile app, partners or customers." },
        { title: "Repair and replacement", text: "Unreliable or outdated connections made dependable." },
      ],
    },
    capabilities: [
      "Payment gateways",
      "Webhooks",
      "Access control",
      "Automatic retries",
      "Clear documentation",
    ],
    useCases: {
      title: "Common connections",
      items: [
        { title: "Store to accounts", text: "Sales, taxes and refunds recorded without retyping." },
        { title: "Website to CRM", text: "New enquiries assigned as soon as they arrive." },
        { title: "App to back office", text: "Customers see live orders, bookings or balances." },
        { title: "Supplier to stock", text: "Prices and availability updated on a schedule." },
      ],
    },
    decision: {
      title: "Custom connection or automation tool?",
      yes: side("Build a connection when", [
        "It handles payments or high volumes",
        "A delay or lost record would be costly",
        "Your app or partners rely on it",
      ]),
      no: side("Use an automation tool when", [
        "Both systems already have ready-made connectors",
        "Volumes are low and the steps are simple",
        "Your own staff want to change the steps",
      ]),
    },
    approach: {
      title: "Plan for the day it fails",
      steps: [
        { title: "Check what is possible", text: "We read each provider’s rules, limits and costs first." },
        { title: "Agree the source", text: "We decide which system is right when two of them disagree." },
        {
          title: "Test the bad days",
          text: "Timeouts, duplicates and refused payments are tried on purpose.",
        },
        { title: "Watch it live", text: "Logs and alerts show what was sent, received or missed." },
      ],
    },
    faqs: [
      {
        question: "Our software has no API. Is that the end of it?",
        answer:
          "Not always. A scheduled file import or a database link may work. We will tell you honestly when a workaround would be too fragile.",
      },
      {
        question: "Which payment gateway should we use?",
        answer:
          "It depends on your countries, currencies, fees and payout needs. We compare the options with you. The provider makes the final decision on approving your account.",
      },
      {
        question: "What happens if a provider changes its API?",
        answer:
          "The connection may need an update. A support plan can cover this. Alerts help us find the problem early.",
      },
    ],
    related: ["ai-automation", "ecommerce", "software-maintenance"],
    technical: "REST and GraphQL APIs, webhooks, OAuth, payment gateway SDKs, queues and API documentation.",
    seoTitle: "API Development and Integration Services",
  },
  {
    slug: "software-maintenance",
    title: "Software Maintenance & Support",
    headline: "Keep your software working long after launch",
    summary: "Fixes, updates, monitoring and steady improvements under an agreed plan.",
    rightIf: "your software matters every day and nobody is looking after it",
    description:
      "Software needs care after launch. Platforms change, security updates arrive and small faults add up. We look after websites, apps and business systems, including ones we did not build, with a clear plan for what is covered.",
    receives: "a support plan with agreed cover, contact times and regular updates.",
    example: {
      title: "What a month of support can include",
      steps: [
        "Security and software updates applied",
        "Backups checked with a test restore",
        "Reported faults fixed in order of urgency",
        "A short summary of work and advice",
      ],
    },
    challenges: {
      title: "The cost of unattended software",
      items: [
        "The original developer is no longer available",
        "Updates are postponed because something might break",
        "The same fault keeps coming back",
        "Small improvements wait for months",
      ],
    },
    outcomes: [
      "One contact who knows your system",
      "Fewer surprises from ageing software",
      "A steady list of improvements in your order of priority",
    ],
    offer: {
      title: "Care that fits the system",
      items: [
        { title: "Fault fixing", text: "Problems recorded, prioritised and traced to their cause." },
        { title: "Security updates", text: "Frameworks, plug-ins and servers kept on supported versions." },
        { title: "Monitoring", text: "Alerts for downtime, errors and failed jobs." },
        { title: "Backups", text: "Regular copies, and proof that they can be restored." },
        { title: "Small improvements", text: "Useful changes made without starting a new project." },
        {
          title: "Takeover of existing software",
          text: "We study code written by others before we commit to a plan.",
        },
      ],
    },
    capabilities: [
      "Websites",
      "Mobile apps",
      "Business systems",
      "Servers and hosting",
      "Written handover notes",
    ],
    useCases: {
      title: "When a support plan makes sense",
      items: [
        { title: "After a launch", text: "Keep the knowledge while real users find the rough edges." },
        { title: "After losing a developer", text: "Regain access, documentation and control." },
        { title: "Before a busy season", text: "Check capacity, payments and backups in good time." },
      ],
    },
    decision: {
      title: "Do you need a monthly plan?",
      yes: side("A plan helps when", [
        "Customers or staff use the software daily",
        "It handles payments or personal data",
        "You want regular improvements",
      ]),
      no: side("Pay as needed when", [
        "It is a small site that rarely changes",
        "Your host already manages updates",
        "Your own team can cover routine work",
      ]),
    },
    approach: {
      title: "Understand it before we touch it",
      steps: [
        { title: "Health check", text: "We review access, versions, backups and known faults." },
        { title: "Make it safe", text: "Urgent security and backup gaps are closed first." },
        { title: "Agree the plan", text: "Cover, response targets and fees are written down." },
        { title: "Improve steadily", text: "We review the list with you and choose what comes next." },
      ],
    },
    faqs: [
      {
        question: "Can you support software built by someone else?",
        answer:
          "Usually, after a health check. We need access to the code and hosting. If the software is too risky to support as it is, we explain why and what could be done.",
      },
      {
        question: "How quickly will you respond?",
        answer:
          "Response targets are agreed in your support plan and depend on how urgent the problem is. We will not promise a time we cannot keep.",
      },
      {
        question: "Can we stop if we no longer need it?",
        answer:
          "Yes. The plan sets out the notice period. You keep your code and accounts, and we provide handover notes.",
      },
    ],
    related: ["cloud-services", "custom-software", "it-consulting"],
    technical: "dependency updates, monitoring, error tracking, backups, code review and legacy systems.",
    seoTitle: "Software Maintenance and Support",
  },
];
