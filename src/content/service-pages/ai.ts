import { side, type Service } from "./types";

export const aiServices: Service[] = [
  {
    slug: "ai-development",
    title: "AI Development",
    headline: "Use the data you already have to make better decisions",
    summary: "Custom AI that sorts, predicts or spots patterns in your own business data.",
    rightIf: "you have years of records and still decide by gut feeling",
    description:
      "Most businesses hold more information than anyone has time to read. We build AI around one specific decision or task, such as what to reorder, which leads to call first or which documents need attention, and place it where your team already works.",
    receives: "a tested AI tool for one clear job, with its accuracy measured on your own data.",
    example: {
      title: "Reading supplier invoices",
      steps: [
        "An invoice arrives as a scan or PDF",
        "AI reads the supplier, dates and amounts",
        "Unclear values are marked for a person",
        "Checked details go into your accounts",
      ],
    },
    challenges: {
      title: "Where businesses get stuck",
      items: [
        "Useful data sits in records nobody has time to study",
        "People read, sort and tag the same kinds of files all day",
        "Stock, staffing or demand is planned by guesswork",
        "Standard AI products do not understand your type of work",
      ],
    },
    outcomes: [
      "Decisions supported by your own history, not only instinct",
      "Less time spent reading and sorting",
      "Unusual cases noticed sooner, while there is time to act",
    ],
    offer: {
      title: "AI built for one job at a time",
      items: [
        {
          title: "Forecasting",
          text: "Estimate demand, stock or workload from past patterns, with a clear range instead of a false certainty.",
        },
        {
          title: "Sorting and scoring",
          text: "Rank leads, route requests or group records so the important ones reach a person first.",
        },
        {
          title: "Document reading",
          text: "Pull names, dates and amounts out of forms, invoices and scans.",
        },
        {
          title: "Image checks",
          text: "Recognise items, defects or missing details in photos taken by your team or customers.",
        },
        {
          title: "Unusual activity alerts",
          text: "Point out orders, payments or readings that do not fit the normal pattern.",
        },
        {
          title: "A screen your team can use",
          text: "Results appear in a simple tool or your existing system, not in a technical report.",
        },
      ],
    },
    capabilities: [
      "Data review and clean-up",
      "Model selection and training",
      "Accuracy testing",
      "System integration",
      "Monitoring after launch",
    ],
    useCases: {
      title: "Where custom AI earns its place",
      items: [
        { title: "Retail", text: "Suggest reorder quantities from past sales and seasons." },
        { title: "Finance teams", text: "Read invoices and flag amounts that do not match the order." },
        {
          title: "Sales teams",
          text: "Put the enquiries most like your past customers at the top of the list.",
        },
        { title: "Operations", text: "Spot readings that suggest a machine or vehicle needs a check." },
      ],
    },
    decision: {
      title: "Is custom AI the right choice?",
      yes: side("It makes sense when", [
        "The same judgement is made many times a week",
        "You have past examples to learn from",
        "A wrong answer can be caught and corrected",
      ]),
      no: side("Choose something simpler when", [
        "A few fixed rules would give the same answer",
        "You have very little past data",
        "An existing product already does the job well",
      ]),
    },
    approach: {
      title: "Prove it on a small scale first",
      steps: [
        {
          title: "Choose the decision",
          text: "Agree what the AI should help with and how good is good enough.",
        },
        { title: "Check the data", text: "See what you have, what is missing and what must stay private." },
        {
          title: "Test against history",
          text: "Compare its answers with cases where you already know the result.",
        },
        { title: "Put it to work", text: "Connect it to daily work, then watch accuracy as things change." },
      ],
    },
    faqs: [
      {
        question: "How much data do we need?",
        answer:
          "It depends on the task. Document reading can start with a small set of examples, while forecasting usually needs a longer history. We check your data first and tell you honestly if there is not enough to begin.",
      },
      {
        question: "How accurate will it be?",
        answer:
          "Nobody can promise a figure before testing on your data. We agree a target with you, measure against past cases and show you the results, including the mistakes, before you decide to go live.",
      },
      {
        question: "What happens when the AI is wrong?",
        answer:
          "We plan for it. Uncertain results go to a person, important actions need approval, and corrections are recorded so the tool can be improved.",
      },
      {
        question: "How is this different from generative AI?",
        answer:
          "Generative AI writes or summarises. The AI described here predicts, sorts or recognises. Some projects use both, and we will explain which part does what.",
      },
    ],
    related: ["generative-ai", "ai-integration", "ai-consulting"],
    technical:
      "machine learning, predictive models, classification, document extraction and computer vision.",
    seoTitle: "AI Development Services for Business",
  },
  {
    slug: "generative-ai",
    title: "Generative AI Development",
    headline: "Spend less time on first drafts, summaries and reports",
    summary: "AI tools that draft, summarise and rewrite in your format, ready for a person to approve.",
    rightIf: "skilled people spend hours writing the same kinds of documents",
    description:
      "Proposals, product descriptions, meeting notes and reports often follow the same pattern but still start from a blank page. We build tools that prepare a solid first version from your own information, in your own style, for someone to check and send.",
    receives: "a drafting tool based on your templates, with review steps and running costs you can see.",
    scene: "GenerativeAi",
    challenges: {
      title: "Signs that writing is slowing you down",
      items: [
        "Proposals and reports are rebuilt from old copies",
        "Product pages wait because nobody has time to write them",
        "Long calls and documents are never properly summarised",
        "Staff paste company information into public AI tools",
      ],
    },
    outcomes: [
      "Your team edits a good draft instead of starting from nothing",
      "Documents follow one structure and tone",
      "Staff have an approved tool, so there is less reason to use unapproved ones",
    ],
    offer: {
      title: "Tools shaped around the documents you produce",
      items: [
        {
          title: "Document drafting",
          text: "Proposals, letters and reports prepared from your templates and customer details.",
        },
        {
          title: "Summaries",
          text: "Long calls, contracts or email threads turned into key points and next steps.",
        },
        {
          title: "Product and marketing copy",
          text: "Descriptions written from your product data and checked against your style rules.",
        },
        {
          title: "Translation and rewriting",
          text: "The same message adapted for another language, audience or length.",
        },
        {
          title: "AI features in your product",
          text: "Add drafting or summarising to software your customers already use.",
        },
      ],
    },
    capabilities: [
      "Your templates and tone",
      "Human review steps",
      "Quality checks",
      "Access controls",
      "Usage and cost tracking",
    ],
    useCases: {
      title: "Work that suits a first draft from AI",
      items: [
        { title: "Sales", text: "Prepare a proposal from call notes and your price list." },
        { title: "E-commerce", text: "Write product descriptions for a large catalogue from supplier data." },
        { title: "Professional services", text: "Summarise a long file before a client meeting." },
        { title: "Management", text: "Turn weekly figures and updates into a readable report." },
      ],
    },
    decision: {
      title: "What to hand over, and what to keep",
      yes: side("A good match", [
        "Documents that follow a familiar pattern",
        "Work that a person already reviews",
        "Large volumes of similar text",
      ]),
      no: side("Keep with your team", [
        "Final legal, medical or financial advice",
        "Messages where the personal touch is the point",
        "Facts that nobody has time to check",
      ]),
    },
    approach: {
      title: "From your best examples to a daily tool",
      steps: [
        {
          title: "Collect good examples",
          text: "Your strongest documents show us what a good result looks like.",
        },
        {
          title: "Build a working draft tool",
          text: "We start with one document type and test it on real cases.",
        },
        { title: "Review with your team", text: "The people who do the work mark what to fix." },
        {
          title: "Roll out with rules",
          text: "Set who can use it, what needs approval and a spending limit.",
        },
      ],
    },
    faqs: [
      {
        question: "Will the writing sound like us?",
        answer:
          "It gets closer when we work from your own examples, templates and style rules. A person still gives the final approval, so nothing goes out that does not sound right.",
      },
      {
        question: "Can AI make things up?",
        answer:
          "Yes, it can. We reduce the risk by working from your documents, showing sources where possible, testing before launch and keeping a person in the review step.",
      },
      {
        question: "What happens to our confidential information?",
        answer:
          "We agree what may be shared before building. AI providers have different data terms, so we review them with you and choose a setup that suits how sensitive the information is.",
      },
      {
        question: "Why not simply use ChatGPT?",
        answer:
          "For occasional writing, that may be enough, and we will say so. A dedicated tool helps when many people need the same format, your company data and proper controls.",
      },
    ],
    related: ["llm-development", "ai-chatbot-development", "ai-integration"],
    technical: "language-model APIs, prompt design, structured output, evaluation sets and usage controls.",
    seoTitle: "Generative AI Development Services",
  },
  {
    slug: "agentic-ai",
    title: "Agentic AI Solutions",
    headline: "Hand over the repetitive work. Keep the final say.",
    summary: "AI agents that work through a task across several tools, then ask a person to approve.",
    rightIf: "one job means switching between several systems",
    description:
      "Some jobs are too varied for simple automation and too repetitive for your best people. We build AI agents that work through the steps across your tools, then ask a person to approve what matters.",
    receives: "an agent with clear limits, approval points and a record of everything it does.",
    scene: "AgenticAi",
    challenges: {
      title: "The kind of work that wears teams down",
      items: [
        "Staff jump between several systems to finish one job",
        "Every request is a little different, so fixed rules break",
        "Work waits because only one or two people know the steps",
        "Someone must still approve the important decisions",
      ],
    },
    outcomes: [
      "Your team reviews prepared work instead of doing every step",
      "Important decisions stay with a person",
      "You can see what was done, when and why",
    ],
    offer: {
      title: "An agent with a clear job description",
      items: [
        {
          title: "Task and limits",
          text: "A written definition of what the agent may do, may suggest and must never touch.",
        },
        {
          title: "Connections to your tools",
          text: "Access only to the systems and information the job needs.",
        },
        {
          title: "Approval points",
          text: "Payments, customer messages and other key actions wait for a person.",
        },
        {
          title: "Activity record",
          text: "Every step is logged, so you can check a decision later.",
        },
        {
          title: "Safe handover",
          text: "When the agent is unsure, it stops and passes the case on with its notes.",
        },
      ],
    },
    capabilities: [
      "Work across several tools",
      "Handling varied requests",
      "Human approval",
      "Permission limits",
      "Activity records",
    ],
    useCases: {
      title: "Jobs an agent can prepare for you",
      items: [
        {
          title: "Quotes",
          text: "Read a request, check stock and prices, then prepare a quote for approval.",
        },
        {
          title: "Customer onboarding",
          text: "Collect documents, check what is missing and draft the reminder.",
        },
        { title: "Supplier research", text: "Compare options against your criteria and list the sources." },
        { title: "Support cases", text: "Gather order and account details before a person replies." },
      ],
    },
    decision: {
      title: "Agent or simple automation?",
      yes: side("Choose an agent when", [
        "Requests vary and need some judgement",
        "The work crosses several systems",
        "A person can review the result",
      ]),
      no: side("Choose automation when", [
        "The steps are the same every time",
        "The result must be identical each time",
        "The lowest running cost matters most",
      ]),
    },
    approach: {
      title: "Trust is earned in stages",
      steps: [
        {
          title: "Watch the real work",
          text: "We follow the job as it is done today, including the exceptions.",
        },
        { title: "Let it suggest", text: "At first the agent only recommends, and your team compares." },
        { title: "Allow small actions", text: "Low-risk steps are switched on once the results hold up." },
        { title: "Review and widen", text: "You decide when it may do more, based on its record." },
      ],
    },
    faqs: [
      {
        question: "What is an AI agent, in plain terms?",
        answer:
          "It is software that is given a goal and some tools, and works out the steps to get there. A chatbot mainly answers questions. An agent can also look things up, fill in forms and prepare work.",
      },
      {
        question: "Can it act without permission?",
        answer:
          "Only within the limits you set. We give it the least access it needs and place approval points before anything costly, public or hard to undo.",
      },
      {
        question: "How do we know it is doing a good job?",
        answer:
          "We test it on past cases first, then compare its suggestions with your team’s decisions. The activity record lets you review its work at any time.",
      },
    ],
    related: ["ai-automation", "ai-integration", "ai-voice-agents"],
    technical: "agentic AI, tool use, multi-step workflows, permission controls and audit logs.",
    seoTitle: "Agentic AI Solutions and AI Agent Development",
  },
  {
    slug: "ai-consulting",
    title: "AI Consulting",
    headline: "Know where AI is worth it before you spend",
    summary: "Plain advice on where AI would help, what it may cost and what to leave alone.",
    rightIf: "you feel pressure to use AI but are not sure where to start",
    description:
      "Every supplier now offers AI, which makes it hard to tell a useful idea from an expensive experiment. We look at how your business runs, pick out the few places where AI could help and tell you plainly where it would not.",
    receives: "a short written plan: which ideas to try, in what order, and which to drop.",
    example: {
      title: "How an idea is judged",
      steps: [
        "How often does the task happen?",
        "Is the information available and usable?",
        "What happens if the answer is wrong?",
        "Would a simpler fix do the same job?",
      ],
    },
    challenges: {
      title: "Questions owners bring to us",
      items: [
        "Many AI ideas, but no agreed place to start",
        "A supplier’s proposal that is hard to judge",
        "Staff already using AI tools without any rules",
        "A trial that impressed people but never reached daily work",
      ],
    },
    outcomes: [
      "Money goes to the ideas with a clear business reason",
      "Leaders and staff share one understanding of the plan",
      "Risks are discussed before launch, not after a mistake",
    ],
    offer: {
      title: "What the advice covers",
      items: [
        {
          title: "Opportunity review",
          text: "Conversations with the people doing the work to find tasks worth improving.",
        },
        {
          title: "Data and system check",
          text: "A look at whether your information and tools are ready, and what needs fixing first.",
        },
        {
          title: "Cost and effort estimates",
          text: "Realistic ranges for building and running each idea, with our assumptions stated.",
        },
        {
          title: "Second opinion",
          text: "A plain-language review of an AI product or proposal you have been offered.",
        },
        {
          title: "Rules for staff",
          text: "A short, practical policy on which tools to use and what must stay private.",
        },
      ],
    },
    capabilities: [
      "Staff interviews",
      "Idea ranking",
      "Data readiness check",
      "Supplier comparison",
      "Staff usage rules",
    ],
    useCases: {
      title: "When a conversation saves a project",
      items: [
        {
          title: "Before the budget",
          text: "Decide which AI ideas deserve funding this year, and which can wait.",
        },
        {
          title: "Before signing",
          text: "Check whether a supplier’s offer fits your needs and existing systems.",
        },
        {
          title: "After a stalled trial",
          text: "Find out why it stopped and whether it is worth continuing.",
        },
      ],
    },
    decision: {
      title: "Do you need advice first?",
      yes: side("Start with consulting if", [
        "You have several ideas and one budget",
        "Different teams want different things",
        "You need to explain the choice to partners or a board",
      ]),
      no: side("Go straight to a build if", [
        "The problem is clear and well understood",
        "You have a small, low-risk first step",
        "You mainly need someone to deliver it",
      ]),
    },
    approachFirst: true,
    approach: {
      title: "From many ideas to a short list",
      steps: [
        {
          title: "Listen",
          text: "We speak to decision-makers and the people who handle the work every day.",
        },
        { title: "Compare", text: "Each idea is weighed by value, effort, risk and readiness." },
        { title: "Recommend", text: "You get a ranked list in plain language, with reasons." },
        { title: "Plan the first step", text: "One small trial is outlined with a clear test of success." },
      ],
    },
    faqs: [
      {
        question: "Will you simply recommend that we hire you to build it?",
        answer:
          "No. The plan is yours, and you can give it to any team. Where an existing product or a simple process change is the better answer, that is what we will recommend.",
      },
      {
        question: "Do we need technical staff to take part?",
        answer:
          "No. We need people who understand the work and someone who can make decisions. If you have a technical team or IT supplier, we are happy to include them.",
      },
      {
        question: "Can you review AI tools our staff already use?",
        answer:
          "Yes. We can list what is in use, look at what information goes into each tool and suggest simple rules that people will follow.",
      },
    ],
    related: ["technology-consulting", "ai-development", "ai-automation"],
    technical:
      "use-case assessment, data readiness, build-or-buy comparison, model selection and AI usage policy.",
    seoTitle: "AI Consulting Services for Growing Businesses",
  },
  {
    slug: "ai-chatbot-development",
    title: "AI Chatbot Development",
    headline: "Give customers and staff answers without the wait",
    summary: "A chat assistant that answers from your own content and passes harder questions to a person.",
    rightIf: "your team answers the same questions every day",
    description:
      "Your team answers the same questions every day, often by searching through old documents and messages. We build chat assistants that reply from information you have approved, and bring in a person when the question needs one.",
    receives: "a tested chatbot for your website or team, with handover to a person.",
    example: {
      title: "A question about a return",
      steps: [
        "A customer asks how to return an order",
        "The assistant finds your returns policy",
        "It replies and links to the source",
        "A damaged item? It passes the chat to your team",
      ],
    },
    challenges: {
      title: "Does this happen every week?",
      items: [
        "Customers leave because nobody replies in the evening",
        "Staff type the same answers again and again",
        "The right answer exists, but it is buried in a document",
        "An old chatbot only offers menus and frustrates people",
      ],
    },
    outcomes: [
      "Common questions answered at any hour",
      "Experienced staff interrupted less often",
      "Answers people can check, because the source is shown",
    ],
    offer: {
      title: "More than a chat window",
      items: [
        {
          title: "Answers from your content",
          text: "Policies, product details and guides you have approved, kept up to date by your team.",
        },
        {
          title: "Handover to a person",
          text: "The conversation is passed on in full, so the customer does not have to start again.",
        },
        {
          title: "Lead capture",
          text: "Useful questions first, then contact details sent to the right person.",
        },
        {
          title: "The channels you use",
          text: "Your website, app, WhatsApp or an internal staff tool, where the platform allows it.",
        },
        {
          title: "Question reports",
          text: "See what people ask and where answers are missing.",
        },
      ],
    },
    capabilities: [
      "Website and WhatsApp chat",
      "Source links",
      "Several languages",
      "Order and booking lookup",
      "Human handover",
    ],
    useCases: {
      title: "Conversations it can take on",
      items: [
        { title: "Customer service", text: "Delivery, returns, opening hours and account questions." },
        { title: "Sales", text: "Help visitors compare options and ask for a quote." },
        { title: "Staff help desk", text: "Answer questions about leave, policies and internal processes." },
        { title: "Bookings", text: "Suggest a suitable service and offer available times." },
      ],
    },
    decision: {
      title: "Will a chatbot help your customers?",
      yes: side("Likely, if", [
        "Many questions repeat each week",
        "Your answers are written down, or can be",
        "Someone can take over the harder cases",
      ]),
      no: side("Fix these first if", [
        "Your policies are unclear or out of date",
        "You receive only a few questions a week",
        "A clearer page on your website would answer them",
      ]),
    },
    approach: {
      title: "Built from real questions",
      steps: [
        { title: "Study your inbox", text: "We group past questions to see what people really ask." },
        { title: "Prepare the answers", text: "Gaps and contradictions in your content are fixed first." },
        {
          title: "Try to break it",
          text: "We test awkward, vague and off-topic questions before customers do.",
        },
        { title: "Launch and learn", text: "Start with a few topics, read the reports and add more." },
      ],
    },
    faqs: [
      {
        question: "Will it give customers wrong answers?",
        answer:
          "Any AI can make mistakes. We limit answers to approved content, tell it to say when it does not know, and test it before launch. Sensitive topics can go straight to a person.",
      },
      {
        question: "Can it connect to our orders or bookings?",
        answer:
          "Yes, if your system allows a secure connection. The chatbot can then look up details after checking who the customer is.",
      },
      {
        question: "Should customers know they are talking to AI?",
        answer:
          "Yes. We recommend saying so clearly and always offering a way to reach a person. It is more honest, and some countries require it.",
      },
      {
        question: "Can our own team update the answers?",
        answer: "Yes. We set it up so that updating the source content updates what the chatbot can say.",
      },
    ],
    related: ["ai-voice-agents", "llm-development", "generative-ai"],
    technical:
      "retrieval-augmented generation (RAG), language-model APIs, WhatsApp Business and help desk integration.",
    seoTitle: "AI Chatbot Development for Business",
  },
  {
    slug: "ai-integration",
    title: "AI Integration",
    headline: "Add AI to the tools your team already uses",
    summary: "Bring AI into your current CRM, help desk or software, without replacing it.",
    rightIf: "you want AI inside your current systems, not another app to open",
    description:
      "A separate AI tool often means more copying and pasting, and people stop using it. We connect AI to the systems you already rely on, so summaries, suggestions and sorted records appear where the work happens.",
    receives: "AI features inside your existing systems, with a safe fallback if the AI is unavailable.",
    example: {
      title: "A new support email",
      steps: [
        "An email arrives in your help desk",
        "AI adds a topic, urgency and summary",
        "It drafts a reply from past cases",
        "Your colleague edits and sends it",
      ],
    },
    challenges: {
      title: "Why AI tools end up unused",
      items: [
        "Staff copy information into a separate AI website",
        "Results have to be typed back into your main system",
        "Your software is too important to replace",
        "Nobody is sure which data is leaving the company",
      ],
    },
    outcomes: [
      "People get help without changing how they work",
      "Your existing software becomes more useful",
      "One controlled connection replaces scattered personal accounts",
    ],
    offer: {
      title: "What we connect and add",
      items: [
        {
          title: "Integration review",
          text: "We check what your current systems allow and where AI would save effort.",
        },
        {
          title: "CRM and help desk features",
          text: "Summaries, suggested replies and sorted requests on the screen your team knows.",
        },
        {
          title: "AI in your own software",
          text: "Search, drafting or recommendations added to your product or internal system.",
        },
        {
          title: "Data controls",
          text: "Only the necessary fields are sent, and private details can be removed first.",
        },
        {
          title: "Fallbacks and limits",
          text: "Your system keeps working if the AI service is down, and spending limits prevent surprises.",
        },
      ],
    },
    capabilities: [
      "CRM and help desk connections",
      "Custom software features",
      "Private data removal",
      "Provider switching",
      "Cost limits",
    ],
    useCases: {
      title: "Small additions, used every day",
      items: [
        { title: "CRM", text: "Summarise a customer’s history before the next call." },
        { title: "Help desk", text: "Sort requests by topic and urgency as they arrive." },
        {
          title: "Internal search",
          text: "Find a document by describing it, not by remembering its file name.",
        },
        { title: "Forms", text: "Turn a long written message into tidy fields for review." },
      ],
    },
    decision: {
      title: "Integrate, or start fresh?",
      yes: side("Integration fits when", [
        "Your current system works and people know it",
        "It offers an API or another safe connection",
        "You want to improve one step at a time",
      ]),
      no: side("Consider a new system when", [
        "The old software is no longer supported",
        "There is no safe way to connect to it",
        "The process itself needs to change",
      ]),
    },
    approach: {
      title: "Little disruption, one step at a time",
      steps: [
        { title: "Map the connection", text: "We record what data moves, where it goes and who may see it." },
        { title: "Test on a copy", text: "The feature is built away from your live system." },
        { title: "Pilot with one team", text: "A small group uses it and tells us what gets in the way." },
        { title: "Extend carefully", text: "We add more users once cost and quality are understood." },
      ],
    },
    faqs: [
      {
        question: "Which systems can you connect to?",
        answer:
          "Most modern CRM, help desk, accounting and store systems offer a way to connect. We check yours before quoting, including any extra fees from the software provider.",
      },
      {
        question: "Will our software have to go offline?",
        answer:
          "We build and test separately, then plan the switch with you for a quiet time. If a short interruption is needed, you will know in advance.",
      },
      {
        question: "Are we tied to one AI provider?",
        answer:
          "We keep the connection separate from the rest of your system where practical, so changing provider later is a smaller job.",
      },
    ],
    related: ["ai-automation", "custom-software", "agentic-ai"],
    technical: "REST APIs, webhooks, OpenAI, Anthropic Claude and Gemini APIs, data masking and fallbacks.",
    seoTitle: "AI Integration Services for Existing Systems",
  },
  {
    slug: "ai-voice-agents",
    title: "AI Voice Agent Development",
    headline: "Stop losing callers to voicemail and hold music",
    summary: "A phone assistant that handles routine calls and puts people through when it matters.",
    rightIf: "calls go unanswered while your team is busy",
    description:
      "When the phone rings during a busy hour, a customer may hang up and call someone else. We build voice agents that answer routine calls in natural speech, take bookings or messages and transfer to your team when a person is needed.",
    receives: "a tested phone agent, clear transfer rules and a written summary of each call.",
    example: {
      title: "Moving an appointment",
      steps: [
        "A caller asks to move Tuesday’s visit",
        "The agent confirms who is calling",
        "It offers two free times from your calendar",
        "The booking changes and your team gets a note",
      ],
    },
    challenges: {
      title: "What missed calls look like",
      items: [
        "Calls ring out at lunchtime, in the evening or on busy days",
        "Reception staff serve visitors and answer the phone at once",
        "Voicemails are returned too late, or not at all",
        "Most calls ask for the same few things",
      ],
    },
    outcomes: [
      "Callers can get help outside office hours",
      "Your team keeps its attention on the person in front of them",
      "Every handled call leaves a clear note to act on",
    ],
    offer: {
      title: "A phone line that knows its limits",
      items: [
        {
          title: "Call design",
          text: "Short, natural conversations written around the reasons people call you.",
        },
        {
          title: "Bookings and changes",
          text: "Appointments made or moved in your calendar while the caller is on the line.",
        },
        {
          title: "Transfers",
          text: "Upset callers, urgent matters and special requests go to a person.",
        },
        {
          title: "Call summaries",
          text: "Who called, what they needed and what happens next, sent to your team.",
        },
        {
          title: "Reminder calls",
          text: "Polite calls to people who have agreed to be contacted, such as appointment reminders.",
        },
      ],
    },
    capabilities: [
      "Incoming calls",
      "Calendar booking",
      "Call transfer",
      "Written summaries",
      "Accent and noise testing",
    ],
    useCases: {
      title: "Calls it can handle well",
      items: [
        { title: "Clinics and salons", text: "Book, move and confirm appointments." },
        { title: "Property teams", text: "Take viewing requests and basic buyer details." },
        { title: "Service companies", text: "Record the problem, address and preferred time." },
        { title: "Deliveries", text: "Tell callers where an order is and pass on exceptions." },
      ],
    },
    decision: {
      title: "Which calls should AI answer?",
      yes: side("Good candidates", [
        "Bookings, directions and opening hours",
        "Order or appointment status",
        "Messages taken outside working hours",
      ]),
      no: side("Better with a person", [
        "Emergencies or medical advice",
        "Complaints and difficult news",
        "Complex sales conversations",
      ]),
    },
    approach: {
      title: "Tested by ear before customers hear it",
      steps: [
        {
          title: "Learn why people call",
          text: "We list your most common calls and the right result for each.",
        },
        {
          title: "Write and record tests",
          text: "Different accents, background noise and interruptions are included.",
        },
        { title: "Start with overflow", text: "The agent first takes only calls your team cannot reach." },
        { title: "Listen and adjust", text: "We review calls with you and improve the weak moments." },
      ],
    },
    faqs: [
      {
        question: "Does it sound like a robot?",
        answer:
          "Modern voices sound natural, though most people can still tell. We suggest the agent introduces itself as an automated assistant, so callers know what to expect.",
      },
      {
        question: "Can callers reach a person?",
        answer:
          "Yes. They can ask at any time. If nobody is free, the agent takes a message and tells the caller what will happen next.",
      },
      {
        question: "Can we keep our phone number?",
        answer:
          "Usually, yes, through call forwarding or your phone provider. We confirm this before building, because it depends on your provider and country.",
      },
      {
        question: "What about recording and consent?",
        answer:
          "Rules differ by country. We build in the notice you need and can switch recording off. Please confirm the legal wording with your own adviser.",
      },
    ],
    related: ["ai-chatbot-development", "agentic-ai", "ai-automation"],
    technical:
      "speech recognition, speech synthesis, telephony (SIP) integration, call routing and calendar APIs.",
    seoTitle: "AI Voice Agent Development for Business Calls",
  },
  {
    slug: "llm-development",
    title: "LLM Development",
    headline: "Get reliable answers from your company’s own knowledge",
    summary: "Language models chosen, adapted and tested for your documents, terms and privacy needs.",
    rightIf: "general AI tools get your products, terms or rules wrong",
    description:
      "Large language models (LLMs) are the technology behind tools such as ChatGPT. They know a lot in general and nothing about your business. We connect them to your knowledge, adapt them to your field and measure whether the answers are good enough to rely on.",
    receives: "a language model setup suited to your content, with test results and cost estimates.",
    example: {
      title: "A question from the workshop",
      steps: [
        "A technician asks which seal fits a pump",
        "The system searches your manuals",
        "The model answers in plain words",
        "The page it used is shown beside the answer",
      ],
    },
    challenges: {
      title: "Where general AI falls short",
      items: [
        "Answers sound confident but miss your own rules",
        "Specialist terms and product codes are misunderstood",
        "Sensitive documents cannot go to just any service",
        "Costs climb as more people use it",
      ],
    },
    outcomes: [
      "Answers based on your information, with sources to check",
      "A clear choice between hosted and private options",
      "Quality you can measure when models or content change",
    ],
    offer: {
      title: "From choosing a model to running it",
      items: [
        {
          title: "Model comparison",
          text: "Several models tested on your own questions for quality, speed and price.",
        },
        {
          title: "Knowledge search",
          text: "Your manuals, policies and records prepared so the model can find the right passage.",
        },
        {
          title: "Specialist training",
          text: "Fine-tuning on your examples, only when better instructions and search are not enough.",
        },
        {
          title: "Private hosting",
          text: "Open models run in your own cloud account when data must stay under your control.",
        },
        {
          title: "Quality testing",
          text: "A set of questions with known answers, run again whenever something changes.",
        },
      ],
    },
    capabilities: [
      "Model testing",
      "Knowledge search (RAG)",
      "Fine-tuning",
      "Private hosting",
      "Answer evaluation",
      "Cost control",
    ],
    useCases: {
      title: "Knowledge-heavy work it can support",
      items: [
        { title: "Technical support", text: "Search manuals and past cases while the customer is waiting." },
        { title: "Compliance teams", text: "Find the clause that applies and see it in context." },
        { title: "Software companies", text: "Add dependable question answering to your own product." },
      ],
    },
    decision: {
      title: "How much do you really need to build?",
      yes: side("Specialist work pays off when", [
        "Answers depend on your private knowledge",
        "Mistakes are costly, so quality must be measured",
        "Data location or usage volume matters",
      ]),
      no: side("A ready-made tool is enough when", [
        "You need general writing help",
        "Only a few people will use it",
        "Your documents are few and easy to search",
      ]),
    },
    approach: {
      title: "Evidence before investment",
      steps: [
        { title: "Write the test", text: "Your experts give us real questions and the answers they expect." },
        { title: "Try the simple route", text: "We begin with a hosted model and good instructions." },
        {
          title: "Improve the weak spots",
          text: "Search, content or training is added where tests show a need.",
        },
        { title: "Run and re-test", text: "Quality and cost are checked as content and models change." },
      ],
    },
    faqs: [
      {
        question: "Do we need to train our own model?",
        answer:
          "Rarely from scratch, which is very expensive. Most businesses get good results by connecting an existing model to their own documents. We suggest fine-tuning only when tests show it helps.",
      },
      {
        question: "How is this different from a chatbot?",
        answer:
          "A chatbot is one way to use a language model. This service covers the engine behind it: which model to use, how it finds your knowledge and how its answers are tested.",
      },
      {
        question: "Can everything stay in our own environment?",
        answer:
          "Often, yes, by using an open model in your own cloud account. It gives more control but needs more upkeep, so we compare the costs with you first.",
      },
    ],
    related: ["ai-chatbot-development", "generative-ai", "cloud-services"],
    technical:
      "RAG, vector search, fine-tuning, open-weight models, evaluation sets, LangChain and LangGraph.",
    seoTitle: "LLM Development Services",
  },
];
