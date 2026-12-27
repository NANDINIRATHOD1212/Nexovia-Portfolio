import { side, type Service } from "./types";

/**
 * Shown on the n8n, Zapier and Make pages. Checked December 2026.
 * No prices or app counts here, because the platforms change them often.
 */
export const platformComparison = {
  columns: [
    { name: "Zapier", slug: "zapier-automation" },
    { name: "Make.com", slug: "make-automation" },
    { name: "n8n", slug: "n8n-automation" },
  ],
  rows: [
    {
      name: "Best for",
      values: [
        "Quick links between popular apps",
        "Visual processes with several branches",
        "Complex work and full control",
      ],
    },
    {
      name: "Who can maintain it",
      values: ["Most office staff", "A confident tool user", "Someone comfortable with technical settings"],
    },
    {
      name: "Where it runs",
      values: ["Zapier’s cloud", "Make’s cloud", "n8n’s cloud or your own server"],
    },
    {
      name: "What mainly drives cost",
      values: ["Each action completed", "Credits used by each step", "Each full run, or your own hosting"],
    },
  ],
};

export const automationServices: Service[] = [
  {
    slug: "ai-automation",
    title: "Workflow Automation",
    headline: "Give your team back the hours lost to routine work",
    summary: "Connect your tools so leads, invoices, approvals and reports move on their own.",
    rightIf: "staff copy data, chase approvals or rebuild reports by hand",
    description:
      "Copying data, chasing approvals and rebuilding the same report every week costs time and invites mistakes. We connect the tools you already use so routine steps happen on their own. We use AI only where it adds value.",
    receives: "tested automations, alerts if something fails and a simple guide for your team.",
    scene: "Automation",
    challenges: {
      title: "Sound familiar?",
      items: [
        "Staff copy data from one tool to another",
        "Leads or invoices wait for someone to notice them",
        "Reports are rebuilt by hand every week",
        "Nobody knows where an approval is stuck",
      ],
    },
    outcomes: [
      "More time for work that needs a person",
      "Fewer copying mistakes to find and correct",
      "Leads, invoices and reports move without a reminder",
    ],
    offer: {
      title: "The whole process, not just a connection",
      items: [
        {
          title: "Process review",
          text: "A shortlist of what is worth automating, and what isn’t.",
        },
        {
          title: "Connected tools",
          text: "Your CRM, email, accounts, forms and spreadsheets passing information to each other.",
        },
        {
          title: "Approvals",
          text: "Requests go to the right person, with a reminder and a record of the decision.",
        },
        {
          title: "Automatic reports",
          text: "Figures gathered and delivered on schedule in the format you use.",
        },
        {
          title: "Failure alerts",
          text: "If a step does not finish, someone is told before it becomes a problem.",
        },
      ],
    },
    capabilities: [
      "Lead follow-up",
      "Invoices and approvals",
      "Weekly reports",
      "Data entry",
      "Staff onboarding",
    ],
    useCases: {
      title: "Processes worth looking at first",
      items: [
        { title: "Sales", text: "Send each new enquiry to the right person and set a follow-up." },
        { title: "Finance", text: "Match invoices to orders and ask for approval." },
        { title: "HR", text: "Prepare accounts, documents and tasks before a new starter’s first day." },
        { title: "Operations", text: "Update customers when an order or job changes status." },
      ],
    },
    decision: {
      title: "What is worth automating?",
      yes: side("Automate it when", [
        "It happens often and follows clear steps",
        "Mistakes or delays cost you money",
        "The tools involved can be connected",
      ]),
      no: side("Leave it for now when", [
        "It happens a few times a year",
        "The process is still changing",
        "Every case needs careful judgement",
      ]),
    },
    approach: {
      title: "Simplify first, then automate",
      steps: [
        { title: "Follow one task", text: "We trace a real case from start to finish and note each delay." },
        { title: "Remove what is not needed", text: "There is no value in automating a step nobody uses." },
        {
          title: "Run side by side",
          text: "The new process runs beside the old one until the results match.",
        },
        { title: "Hand it over", text: "Your team gets a guide and knows what to do if an alert arrives." },
      ],
    },
    faqs: [
      {
        question: "Which platform will you use?",
        answer:
          "It depends on your tools, volume and who will look after it. We work with n8n, Zapier and Make.com, and write custom code where none of them fits.",
      },
      {
        question: "Will automation replace our staff?",
        answer:
          "The aim is to remove copying and chasing so people can do work that needs them. We involve the team early because they know where the real problems are.",
      },
      {
        question: "What happens when one of our apps changes?",
        answer:
          "Connections sometimes break when an app is updated. Alerts tell you when that happens, and a support plan can cover the repairs.",
      },
    ],
    related: ["n8n-automation", "zapier-automation", "make-automation"],
    technical: "n8n, Make, Zapier, webhooks, APIs and custom workflows.",
    seoTitle: "Workflow Automation Services",
  },
  {
    slug: "n8n-automation",
    title: "n8n Automation",
    headline: "Automate complex work and keep control of your data",
    summary: "Flexible automation that can run on your own server, for complex or sensitive processes.",
    rightIf: "you have outgrown simple tools or need data to stay in-house",
    description:
      "Simple automation tools can become limiting, or costly, when a process has many steps. n8n handles complex logic and can run on a server you control. We set it up, build the workflows and leave you with something your team can understand.",
    receives: "a working n8n setup, documented workflows, backups and failure alerts.",
    example: {
      title: "A nightly stock update",
      steps: [
        "n8n collects stock from two warehouses",
        "It combines the counts and removes duplicates",
        "Large differences go to a manager",
        "The website shows the approved figures",
      ],
    },
    challenges: {
      title: "When simple tools stop being simple",
      items: [
        "Your automation bill rises with every extra step",
        "Workflows need logic that basic tools cannot handle",
        "Company policy limits where data may be processed",
        "An existing n8n setup has no backups and one expert",
      ],
    },
    outcomes: [
      "Complex processes in one place instead of many small patches",
      "Choice over where your workflows and data live",
      "Running costs that do not grow with each added step",
    ],
    offer: {
      title: "Everything around the workflow, too",
      items: [
        {
          title: "Installation",
          text: "n8n’s own cloud or your server, with secure access and regular backups.",
        },
        {
          title: "Workflow building",
          text: "Branches, loops, checks and custom steps for processes with real-life exceptions.",
        },
        {
          title: "Unusual connections",
          text: "Links to internal databases and systems that have no ready-made connector.",
        },
        {
          title: "AI steps",
          text: "Reading, sorting or drafting inside a workflow, with a person approving when needed.",
        },
        {
          title: "Rescue and clean-up",
          text: "We document, repair and organise workflows someone else left behind.",
        },
      ],
    },
    capabilities: [
      "Own-server hosting",
      "Custom code steps",
      "Database connections",
      "AI workflows",
      "Error handling",
      "Version history",
    ],
    useCases: {
      title: "Processes that suit n8n",
      items: [
        { title: "Data syncing", text: "Keep a store, warehouse and accounts in step several times a day." },
        {
          title: "Document handling",
          text: "Collect files, read key details and store them in the right place.",
        },
        { title: "Internal alerts", text: "Combine signals from several systems into one useful message." },
        { title: "AI-assisted triage", text: "Sort incoming requests and prepare a reply for review." },
      ],
    },
    comparePlatforms: true,
    approach: {
      title: "Set up to last, not only to run",
      steps: [
        {
          title: "Decide where it runs",
          text: "We compare n8n cloud with your own server, including the upkeep.",
        },
        { title: "Secure the base", text: "Access, passwords and backups are arranged before any workflow." },
        {
          title: "Build in small blocks",
          text: "Shared parts are named and reused, so changes stay manageable.",
        },
        { title: "Test the failures", text: "We switch services off on purpose to see that alerts work." },
      ],
    },
    faqs: [
      {
        question: "Is n8n free?",
        answer:
          "You can run the community edition on your own server without a licence fee for internal business use. You still pay for the server and upkeep. n8n also sells cloud and business plans. We check the current licence terms against your use.",
      },
      {
        question: "Do we need a technical person?",
        answer:
          "Not for daily use. Someone should look after updates if you host it yourself. That can be your IT team, or us under a support plan.",
      },
      {
        question: "Can you move our workflows from Zapier or Make?",
        answer:
          "Yes. They have to be rebuilt rather than copied, so we first check whether the saving justifies the work. We then run both versions until the results match.",
      },
    ],
    related: ["ai-automation", "make-automation", "agentic-ai"],
    technical: "n8n cloud and self-hosted, Docker, webhooks, JavaScript and Python steps, PostgreSQL.",
    seoTitle: "n8n Automation Services",
  },
  {
    slug: "zapier-automation",
    title: "Zapier Automation",
    headline: "Connect your everyday apps without a software project",
    summary: "Quick, easy-to-maintain links between popular apps, set up properly from the start.",
    rightIf: "you use well-known apps and want a simple result soon",
    description:
      "If your business runs on popular online apps, you may not need custom software to connect them. We use Zapier to link forms, email, calendars, CRM and spreadsheets, and set it up so your own staff can look after it.",
    receives: "organised, tested Zaps in your own account, with notes your team can follow.",
    example: {
      title: "A new website enquiry",
      steps: [
        "Someone fills in your contact form",
        "Zapier adds them to your CRM",
        "The right salesperson gets a message",
        "A reminder is set for the next day",
      ],
    },
    challenges: {
      title: "Small gaps that cost time every day",
      items: [
        "Form enquiries are copied into the CRM by hand",
        "New orders need a message, a row and a calendar entry",
        "Zaps built over the years overlap or fail quietly",
        "You pay for more tasks than you expected",
      ],
    },
    outcomes: [
      "Information reaches the right app without copying",
      "Staff can read and adjust the setup themselves",
      "A tidy account, so it is clear what you are paying for",
    ],
    offer: {
      title: "Simple automation, done carefully",
      items: [
        {
          title: "New Zaps",
          text: "Links between your apps, with filters so they run only when they should.",
        },
        {
          title: "Account clean-up",
          text: "Find duplicate, broken and forgotten Zaps, then fix or remove them with your approval.",
        },
        {
          title: "Task use review",
          text: "Rework wasteful steps so your plan matches what you really need.",
        },
        {
          title: "Forms and simple tables",
          text: "Collect and store information in Zapier when a separate tool is not needed.",
        },
        {
          title: "Staff walkthrough",
          text: "Show your team how to check, pause and change a Zap safely.",
        },
      ],
    },
    capabilities: [
      "Popular app connections",
      "Filters and paths",
      "Error alerts",
      "Account clean-up",
      "Staff training",
    ],
    useCases: {
      title: "Quick wins for small teams",
      items: [
        { title: "Lead handling", text: "Add form and advert leads to your CRM and tell the right person." },
        {
          title: "Client onboarding",
          text: "Create a folder, task list and welcome email when a deal is won.",
        },
        { title: "Events", text: "Send reminders and record who registered." },
        { title: "Bookkeeping", text: "Log each payment and file the receipt." },
      ],
    },
    comparePlatforms: true,
    approach: {
      title: "Short steps, quick feedback",
      steps: [
        { title: "List your apps", text: "We note what you use and which gaps annoy people most." },
        { title: "Pick the first few", text: "We start with links that are frequent, simple and low-risk." },
        { title: "Test with real cases", text: "Missing details and duplicates are checked before launch." },
        { title: "Name and explain", text: "Every Zap has a clear name, an owner and a short note." },
      ],
    },
    faqs: [
      {
        question: "Can we not do this ourselves?",
        answer:
          "Many simple Zaps, yes. We help when several apps are involved, when errors matter, or when an account has become hard to follow.",
      },
      {
        question: "Who owns the Zapier account?",
        answer: "You do. We work inside your account with access you can remove at any time.",
      },
      {
        question: "What if we outgrow Zapier?",
        answer:
          "That can happen with high volumes or complicated logic. We will tell you when Make.com, n8n or custom software would be a better choice.",
      },
    ],
    related: ["make-automation", "ai-automation", "no-code-low-code"],
    technical: "Zaps, paths, filters, webhooks, Zapier Tables and Interfaces.",
    seoTitle: "Zapier Automation Services",
  },
  {
    slug: "make-automation",
    title: "Make.com Automation",
    headline: "See the whole process on one screen, then let it run",
    summary: "Visual automation for processes with several branches, lists and decisions.",
    rightIf: "your process has branches that simple tools cannot show clearly",
    description:
      "Some processes split: one route for new customers, another for large orders, another when something is missing. Make.com lets us draw that process on one screen and automate each route, so you can see how it works as well as what it does.",
    receives: "clear visual workflows in your own Make account, with error handling and notes.",
    example: {
      title: "An order with three routes",
      steps: [
        "An order arrives from your store",
        "Standard orders go straight to packing",
        "Large orders wait for approval",
        "Missing details trigger a message to the buyer",
      ],
    },
    challenges: {
      title: "Processes that do not follow a straight line",
      items: [
        "Different customers or orders need different steps",
        "Lists of items have to be handled one by one",
        "Nobody can explain the full process from memory",
        "Scenarios stop halfway and leave records incomplete",
      ],
    },
    outcomes: [
      "A process everyone can see and discuss",
      "Exceptions handled on purpose instead of by chance",
      "Less manual sorting between one step and the next",
    ],
    offer: {
      title: "From a drawing to a dependable routine",
      items: [
        {
          title: "Process mapping",
          text: "We draw the steps with your team, including what happens when something goes wrong.",
        },
        {
          title: "Scenario building",
          text: "Routes, filters and lists arranged so the logic stays easy to read.",
        },
        {
          title: "Data formatting",
          text: "Dates, currencies and names converted to suit each app.",
        },
        {
          title: "Error routes",
          text: "Failed steps are retried, recorded or sent to a person.",
        },
        {
          title: "Credit review",
          text: "Existing scenarios adjusted to avoid running more often than needed.",
        },
      ],
    },
    capabilities: ["Branching routes", "List handling", "Data formatting", "Scheduled runs", "Error routes"],
    useCases: {
      title: "Work that benefits from a visual map",
      items: [
        { title: "E-commerce", text: "Send orders down different routes by size, country or stock." },
        { title: "Marketing", text: "Collect results from several channels into one weekly table." },
        { title: "Agencies", text: "Create projects, folders and invoices from a signed proposal." },
        { title: "Content teams", text: "Move an item from draft to review to published." },
      ],
    },
    comparePlatforms: true,
    approach: {
      title: "Draw it, agree it, build it",
      steps: [
        { title: "Sketch the routes", text: "Your team tells us about the usual cases and the odd ones." },
        { title: "Agree the exceptions", text: "We decide together who handles what the automation cannot." },
        { title: "Build and test each route", text: "Every branch gets its own real example." },
        { title: "Watch the first weeks", text: "We check run history and tune the schedule and credits." },
      ],
    },
    faqs: [
      {
        question: "Is Make.com the same as Integromat?",
        answer:
          "Yes. Integromat was renamed Make in 2022. If you have old scenarios, we can review and update them.",
      },
      {
        question: "Make.com or Zapier: which should we choose?",
        answer:
          "Zapier is often easier for simple links and for staff to maintain. Make.com suits processes with branches and lists. We look at your process first and recommend one.",
      },
      {
        question: "Can we edit the scenarios later?",
        answer:
          "Yes. They live in your account, with clear names and notes. We show your team which parts are safe to change.",
      },
    ],
    related: ["zapier-automation", "n8n-automation", "ai-automation"],
    technical: "Make scenarios, routers, iterators, aggregators, data stores and webhooks.",
    seoTitle: "Make.com Automation Services",
  },
];
