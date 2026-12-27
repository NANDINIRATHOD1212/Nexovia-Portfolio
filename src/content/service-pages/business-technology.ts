import { side, type Service } from "./types";

export const businessTechnologyServices: Service[] = [
  {
    slug: "cloud-services",
    title: "Cloud Services",
    headline: "Hosting that keeps up with you, and a bill you understand",
    summary: "Move, set up and look after the servers and storage your business depends on.",
    rightIf: "your hosting is slow, costly or known to only one person",
    description:
      "Your website, apps and files all run somewhere. When that place is badly set up, you notice it as slow pages, surprise bills or a long outage. We plan and manage cloud hosting that suits your real needs, with backups that have been tested.",
    receives: "a documented cloud setup in your own account, with backups, alerts and cost limits.",
    example: {
      title: "Moving an ageing server",
      steps: [
        "We list what runs on it and who needs it",
        "A copy is set up and tested in the cloud",
        "Your team checks it while the old one runs",
        "We switch at a quiet time, with a way back",
      ],
    },
    challenges: {
      title: "Hosting problems owners notice",
      items: [
        "The monthly bill rises and nobody can explain it",
        "Your site or system slows down when it matters most",
        "Backups exist, but nobody has tried restoring one",
        "Only a former supplier has the passwords",
      ],
    },
    outcomes: [
      "You know what you are paying for and why",
      "A clear plan if something fails",
      "Room to grow without buying hardware in advance",
    ],
    offer: {
      title: "Help at every stage of the cloud",
      items: [
        {
          title: "Cloud migration",
          text: "Move websites, software and data in planned steps, with a way back.",
        },
        {
          title: "New setup",
          text: "Accounts, access, storage and networks arranged properly from day one.",
        },
        {
          title: "Cost review",
          text: "Find unused or oversized services and set spending alerts.",
        },
        {
          title: "Backup and recovery",
          text: "Agree how much you could afford to lose, then test the restore.",
        },
        {
          title: "Automatic releases",
          text: "Software updates that follow the same checked steps every time.",
        },
        {
          title: "Monitoring and care",
          text: "Alerts, updates and routine maintenance under an agreed support plan.",
        },
      ],
    },
    capabilities: [
      "AWS, Azure and Google Cloud",
      "Migration",
      "Tested backups",
      "Access control",
      "Cost alerts",
    ],
    useCases: {
      title: "When businesses call us in",
      items: [
        { title: "Office server at its limit", text: "Move shared systems before the hardware fails." },
        { title: "Growing online product", text: "Prepare for more users without a full rebuild." },
        { title: "Changing supplier", text: "Take back control of accounts, domains and passwords." },
        { title: "Rising costs", text: "Match what you pay for with what you use." },
      ],
    },
    decision: {
      title: "Does it need the cloud?",
      yes: side("Cloud helps when", [
        "People work from different places",
        "Demand goes up and down",
        "Downtime would stop your business",
      ]),
      no: side("Keep it simple when", [
        "A small website runs well on basic hosting",
        "A ready-made online product does the job",
        "Your current setup is stable and affordable",
      ]),
    },
    approach: {
      title: "No switch without a way back",
      steps: [
        { title: "Take stock", text: "We record systems, owners, costs and what depends on what." },
        { title: "Design and price", text: "You see the proposed setup with an estimate of monthly costs." },
        {
          title: "Rehearse the move",
          text: "A trial run shows what could go wrong while it is still harmless.",
        },
        { title: "Switch and settle", text: "We move at an agreed time, then watch speed, errors and cost." },
      ],
    },
    faqs: [
      {
        question: "AWS, Azure or Google Cloud: which is best?",
        answer:
          "All three are capable. The right choice depends on your current software, your team’s experience, location needs and price. Sometimes a smaller host is enough.",
      },
      {
        question: "Will there be downtime when we move?",
        answer:
          "Often a short, planned pause. Some systems can be moved with little or none. We explain what to expect before you approve the date.",
      },
      {
        question: "Can you guarantee we will never go down?",
        answer:
          "No, and nobody honestly can. We can reduce the chance of an outage and shorten recovery with sensible design, alerts and tested backups.",
      },
      {
        question: "Who owns the cloud account?",
        answer: "You should. We set it up in your company’s name and work with access you can remove.",
      },
    ],
    related: ["it-consulting", "custom-software", "technology-consulting"],
    technical:
      "AWS, Google Cloud, Microsoft Azure, Docker, CI/CD, monitoring, backups and infrastructure as code.",
    seoTitle: "Cloud Services: Migration, Setup and Support",
  },
  {
    slug: "it-consulting",
    title: "IT Consulting",
    headline: "Get your everyday technology back under control",
    summary: "A clear review of your current systems, access, backups, suppliers and costs.",
    rightIf: "your systems grew over time and nobody has the full picture",
    description:
      "Most companies add tools one at a time until nobody can say what they have, who has access or what it costs. We review the technology you run today, show you the risks in plain language and help you put it in order.",
    receives: "a list of your systems and risks, with a prioritised plan to fix them.",
    example: {
      title: "What a review can bring to light",
      steps: [
        "Two tools that do the same job",
        "Accounts of people who have left",
        "A backup that was never tested",
        "A contract about to renew unnoticed",
      ],
    },
    challenges: {
      title: "When technology has grown without a plan",
      items: [
        "Nobody has a full list of systems and subscriptions",
        "Former staff or suppliers may still have access",
        "The same IT problems return every month",
        "You depend on one person who knows how it all works",
      ],
    },
    outcomes: [
      "One clear picture of what you have and what it costs",
      "The most serious risks dealt with first",
      "Better conversations with IT suppliers",
    ],
    offer: {
      title: "What we look into",
      items: [
        {
          title: "Systems and licences",
          text: "What you use, who uses it, what it costs and when it renews.",
        },
        {
          title: "Access and basic security",
          text: "Who can open what, how people sign in and what happens when they leave.",
        },
        {
          title: "Backup and continuity",
          text: "What would stop the business, and how you would carry on.",
        },
        {
          title: "Recurring problems",
          text: "Find the cause of repeated faults instead of treating the symptoms.",
        },
        {
          title: "Supplier review",
          text: "Compare what your contracts promise with what you receive.",
        },
      ],
    },
    capabilities: [
      "System inventory",
      "Access review",
      "Licence review",
      "Continuity planning",
      "Supplier review",
    ],
    useCases: {
      title: "Useful times for an IT review",
      items: [
        { title: "After fast growth", text: "Bring order to tools added in a hurry." },
        { title: "When someone key leaves", text: "Record what they know and close their access." },
        { title: "Before a new office", text: "Plan accounts, devices and connections in good time." },
        { title: "Before a contract renews", text: "Decide whether to renew, renegotiate or replace." },
      ],
    },
    decision: {
      title: "IT consulting or technology consulting?",
      yes: side("Choose IT consulting", [
        "To put today’s systems in order",
        "To reduce risk, waste and repeated faults",
        "To manage suppliers and access better",
      ]),
      no: side("Choose technology consulting", [
        "To decide what to build or buy next",
        "To plan a new product or major change",
        "To get a second opinion on a proposal",
      ]),
    },
    approachFirst: true,
    approach: {
      title: "See it clearly, then fix it in order",
      steps: [
        {
          title: "Gather the facts",
          text: "We speak to staff and collect system, contract and access details.",
        },
        { title: "Rank the risks", text: "Each finding shows how likely it is and what it would affect." },
        { title: "Agree the plan", text: "Quick fixes come first, with owners and rough costs." },
        { title: "Follow through", text: "Your team, your supplier or ours can carry out the work." },
      ],
    },
    faqs: [
      {
        question: "We already have an IT supplier. Is this still useful?",
        answer:
          "Yes. We can review things from the outside and work alongside them. The aim is a clearer setup, not a dispute with your supplier.",
      },
      {
        question: "Is this a security audit or certification?",
        answer:
          "No. We check the basics, such as access, updates and backups. For a formal penetration test or certification, you need an accredited specialist, and we will say so.",
      },
      {
        question: "Will you need our passwords?",
        answer:
          "No. We ask for limited, temporary access where we need it, or your team can show us the screens.",
      },
    ],
    related: ["technology-consulting", "cloud-services", "ai-automation"],
    technical:
      "IT asset inventory, identity and access review, backup and recovery planning, licence management.",
    seoTitle: "IT Consulting Services for Growing Businesses",
  },
  {
    slug: "technology-consulting",
    title: "Technology Consulting",
    headline: "Make the big technology decision with confidence",
    summary: "Plain advice on what to build, buy or replace, before you commit the budget.",
    rightIf: "you face a costly technology choice and want a second opinion",
    description:
      "Choosing the wrong system or supplier can cost far more than the invoice. We help you compare the options, question the assumptions and plan the change, so you can decide for good business reasons and explain that decision to others.",
    receives: "a written recommendation with options, costs, risks and a step-by-step plan.",
    example: {
      title: "Three options, side by side",
      steps: [
        "Keep the current system and fix it",
        "Buy a ready-made product",
        "Build something of your own",
        "Compare cost, risk and time for each",
      ],
    },
    challenges: {
      title: "Decisions that are hard to undo",
      items: [
        "Suppliers recommend different things, usually their own",
        "A project is late and you cannot tell why",
        "You need a technical view but have no technical leader",
        "An old system must go, and nobody knows where to begin",
      ],
    },
    outcomes: [
      "A decision you can explain to partners, staff or investors",
      "Fewer surprises after the contract is signed",
      "A plan that fits your budget and pace",
    ],
    offer: {
      title: "Where a second opinion helps",
      items: [
        {
          title: "Build-or-buy advice",
          text: "Compare ready-made products with a custom build over several years.",
        },
        {
          title: "Technology roadmap",
          text: "Put planned changes in a sensible order, tied to business goals.",
        },
        {
          title: "Proposal review",
          text: "Find gaps, vague wording and hidden costs before you sign.",
        },
        {
          title: "Project health check",
          text: "An honest look at a late or troubled project, and the options you have.",
        },
        {
          title: "Product planning",
          text: "Turn an idea into a scope that suppliers can price fairly.",
        },
      ],
    },
    capabilities: [
      "Option comparison",
      "Roadmaps",
      "Supplier selection",
      "Project review",
      "Requirements writing",
    ],
    useCases: {
      title: "Decisions we can help you think through",
      items: [
        {
          title: "Choosing a main system",
          text: "Compare CRM, ERP or booking products against your real needs.",
        },
        { title: "Replacing old software", text: "Plan the change in stages, so daily work continues." },
        { title: "Starting a digital product", text: "Test the plan before you hire a team or raise money." },
        { title: "Recovering a project", text: "Decide whether to continue, change course or stop." },
      ],
    },
    decision: {
      title: "How large is the decision?",
      yes: side("Outside advice helps when", [
        "The choice will shape several years",
        "You are comparing very different options",
        "Your team is divided",
      ]),
      no: side("You may not need it when", [
        "The tool is cheap and easy to cancel",
        "A free trial would answer the question",
        "Your team has made this choice before",
      ]),
    },
    approachFirst: true,
    approach: {
      title: "Reasons first, recommendation second",
      steps: [
        { title: "Define the decision", text: "We agree what must be decided, by when and by whom." },
        { title: "Set the criteria", text: "You rank what matters, before anyone sees a product demo." },
        {
          title: "Test the options",
          text: "We check claims, ask suppliers hard questions and compare costs.",
        },
        { title: "Recommend and plan", text: "You get our view, the reasons and the first steps." },
      ],
    },
    faqs: [
      {
        question: "You also build software. Is your advice independent?",
        answer:
          "It is a fair question. We show our reasoning and always compare ready-made options. You are free to take the plan to another supplier.",
      },
      {
        question: "Can you act as our technical lead for a while?",
        answer:
          "We can support you through a decision or project, for example by joining supplier meetings and reviewing work. We agree the role and time in writing.",
      },
      {
        question: "What do you need from us?",
        answer:
          "Someone who can make decisions, access to the people affected, and any proposals or contracts you want reviewed. We can sign an NDA first.",
      },
    ],
    related: ["it-consulting", "ai-consulting", "custom-software"],
    technical:
      "solution architecture, build-or-buy analysis, vendor evaluation, technical due diligence and roadmaps.",
    seoTitle: "Technology Consulting Services",
  },
];
