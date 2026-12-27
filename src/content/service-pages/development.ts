import { side, type Service } from "./types";

export const developmentServices: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    headline: "Turn more website visitors into enquiries",
    summary: "Business websites and customer portals that explain your value and make it easy to act.",
    rightIf: "people visit your website but few get in touch",
    description:
      "Your website is often the first place a customer judges your business. We build websites that explain what you offer and make it easy to get in touch, and portals where customers and staff can help themselves.",
    receives: "a fast website or portal that is easy to find and that your own team can update.",
    scene: "WebDevelopment",
    challenges: {
      title: "Is your website holding you back?",
      items: [
        "It no longer reflects the quality of your business",
        "People visit, but few get in touch",
        "Every small change needs a developer",
        "Staff handle requests customers could manage online",
      ],
    },
    outcomes: [
      "Visitors quickly see what you offer and what to do next",
      "Your team spends less time on routine requests",
      "You can change your content without waiting for a developer",
    ],
    offer: {
      title: "What we can build for you",
      items: [
        {
          title: "Business websites",
          text: "Clear pages for your services, sectors and locations, each with an obvious next step.",
        },
        {
          title: "Customer portals",
          text: "A secure place to view documents, track requests or manage an account.",
        },
        {
          title: "Staff dashboards",
          text: "The information each role needs, without searching through several tools.",
        },
        {
          title: "Redesign and rebuild",
          text: "A new site that keeps your useful content and redirects old addresses.",
        },
        {
          title: "Easy editing",
          text: "Your team can change text, images and pages safely.",
        },
        {
          title: "Launch essentials",
          text: "Hosting, page titles, contact forms and visitor reports set up and tested.",
        },
      ],
    },
    capabilities: [
      "Phone-friendly design",
      "Search engine basics",
      "Accessible pages",
      "Fast loading",
      "Visitor reports",
    ],
    useCases: {
      title: "Projects a website can support",
      items: [
        { title: "Service companies", text: "Explain what you do and collect detailed enquiries." },
        { title: "Clinics and consultants", text: "Let people choose a service and book a time." },
        { title: "Manufacturers", text: "Show a product range and take quote requests." },
        { title: "Membership groups", text: "Give members their own area for documents and renewals." },
      ],
    },
    decision: {
      title: "Improve it, or rebuild it?",
      yes: side("A rebuild makes sense when", [
        "The site is hard to update or very slow",
        "It does not work properly on phones",
        "Your business has changed since it was built",
      ]),
      no: side("Improve what you have when", [
        "The base is sound but the message is unclear",
        "Only a few pages cause problems",
        "Better forms or speed would solve most of it",
      ]),
    },
    approach: {
      title: "The message comes before the design",
      steps: [
        { title: "Know your buyer", text: "We work out what visitors need to know before they contact you." },
        { title: "Plan pages and words", text: "Structure and key messages are agreed before the design." },
        { title: "Design and build", text: "You review real pages on a phone and a computer." },
        {
          title: "Launch with care",
          text: "Forms, links, redirects and speed are checked before and after.",
        },
      ],
    },
    faqs: [
      {
        question: "Will you write the content?",
        answer:
          "We can plan and draft it with you, using what you tell us about your customers. You check the facts and approve the final text. If you have a writer, we will work with them.",
      },
      {
        question: "Will we lose our Google rankings?",
        answer:
          "Any redesign carries some risk, and nobody can promise rankings. We protect what you have by keeping valuable content, redirecting old addresses and checking the site after launch.",
      },
      {
        question: "Can we update the site ourselves?",
        answer: "Yes. We agree which parts you want to edit, set them up and show your team how.",
      },
    ],
    related: ["ui-ux-design", "ecommerce", "ai-chatbot-development"],
    technical: "responsive websites, web applications, React, Next.js, analytics and hosting setup.",
    seoTitle: "Website and Web App Development Company",
  },
  {
    slug: "mobile-apps",
    title: "Mobile App Development",
    headline: "Give regular customers a reason to come back",
    summary: "Android and iPhone apps for customers or field teams, from first idea to app store.",
    rightIf: "customers or staff need your service often, and on the move",
    description:
      "When people use your service often, a good app saves them time and keeps you close at hand. We design and build apps for Android and iPhone, and fix existing apps that are slow or unreliable.",
    receives: "a tested app, the systems behind it and help getting it into the app stores.",
    scene: "MobileApps",
    challenges: {
      title: "Reasons businesses ask for an app",
      items: [
        "Regular customers find booking or reordering slow",
        "Your team works away from a desk or without a signal",
        "Your current app is slow, dated or unreliable",
        "Useful messages get lost in email",
      ],
    },
    outcomes: [
      "Customers can book, order or check progress in a few taps",
      "Useful reminders reach people on their phone",
      "Staff can record work where it happens",
    ],
    offer: {
      title: "The app, and everything behind it",
      items: [
        {
          title: "Customer apps",
          text: "Booking, ordering, loyalty and account features people will use more than once.",
        },
        {
          title: "Field team apps",
          text: "Jobs, photos, signatures and forms that still work without a signal.",
        },
        {
          title: "Clickable designs",
          text: "Screens you can try on a phone before we build.",
        },
        {
          title: "Admin area",
          text: "A simple place for your team to manage content, orders or users.",
        },
        {
          title: "App rescue",
          text: "Find the cause of crashes, slow screens or poor reviews, then fix the most serious first.",
        },
        {
          title: "App store release",
          text: "Help with accounts, listings, screenshots and the review process.",
        },
      ],
    },
    capabilities: [
      "Android and iPhone",
      "Offline use",
      "Push notifications",
      "Payments",
      "Maps and location",
    ],
    useCases: {
      title: "Apps with a job to do",
      items: [
        { title: "Restaurants and shops", text: "Repeat a favourite order in a few taps." },
        { title: "Home services", text: "Book a visit and see when the technician is due." },
        { title: "Logistics", text: "Capture proof of delivery and send it to the office." },
        { title: "Fitness and education", text: "Show schedules, progress and reminders." },
      ],
    },
    decision: {
      title: "App or mobile website?",
      yes: side("An app is worth it when", [
        "People will use it every week",
        "It needs notifications, the camera or offline use",
        "You can support it after launch",
      ]),
      no: side("A website is better when", [
        "Most customers visit once or twice",
        "They find you through search",
        "You want to test demand at a lower cost",
      ]),
    },
    approach: {
      title: "One useful task before many features",
      steps: [
        { title: "Choose the main task", text: "We agree the one thing the app must make easier." },
        { title: "Try it on a phone", text: "A clickable version shows problems before the build." },
        { title: "Release test versions", text: "You and a small group use it on real devices." },
        { title: "Publish and improve", text: "We help with store review, then act on what users do." },
      ],
    },
    faqs: [
      {
        question: "Do we need separate Android and iPhone apps?",
        answer:
          "Usually not. One shared codebase can serve both, which saves building and updating everything twice. We suggest separate apps only when the features demand it.",
      },
      {
        question: "Who owns the app store accounts?",
        answer:
          "They should be in your company’s name. We help you open them. Apple and Google charge their own fees and make the final decision on approval.",
      },
      {
        question: "Can you take over an app another team built?",
        answer:
          "Yes, once we have looked at the code and the accounts. We then tell you whether repair or a rebuild is the more sensible choice.",
      },
    ],
    related: ["ui-ux-design", "saas-development", "web-development"],
    technical: "Android and iOS apps, Flutter, React Native, backend development and push notifications.",
    seoTitle: "Mobile App Development for Android and iOS",
  },
  {
    slug: "custom-software",
    title: "Software Development",
    headline: "Run your business your way, not around your tools",
    summary: "Custom business software that replaces spreadsheets, double entry and workarounds.",
    rightIf: "spreadsheets and off-the-shelf tools no longer fit",
    description:
      "When standard tools don’t fit, people fill the gaps with spreadsheets, double entry and workarounds. We build one system around the way your business operates and connect it to the tools you want to keep.",
    receives: "software that matches how you work, with full documentation and handover.",
    scene: "CustomSoftware",
    challenges: {
      title: "Signs you have outgrown your tools",
      items: [
        "Off-the-shelf software covers only part of the job",
        "You pay for several products to do one thing",
        "The key spreadsheet belongs to one person",
        "An old system is holding everything else up",
      ],
    },
    outcomes: [
      "One reliable place to find the information you need",
      "Less double entry and fewer workarounds",
      "Decisions based on current figures, not last month’s spreadsheet",
    ],
    offer: {
      title: "Software shaped around your process",
      items: [
        {
          title: "Internal systems",
          text: "Orders, jobs, stock, clients or approvals managed in one place.",
        },
        {
          title: "Spreadsheet replacement",
          text: "The logic you trust, moved into a tool several people can use at once.",
        },
        {
          title: "System connections",
          text: "Accounts, CRM and other tools sharing the same information.",
        },
        {
          title: "Upgrades to old software",
          text: "Replace an ageing system in stages, so the business keeps running.",
        },
        {
          title: "Data migration",
          text: "Existing records cleaned, moved and checked with your team.",
        },
        {
          title: "Handover",
          text: "Documentation, so you are not dependent on one person’s memory.",
        },
      ],
    },
    capabilities: [
      "Roles and permissions",
      "Reports",
      "System connections",
      "Data migration",
      "Change history",
    ],
    useCases: {
      title: "Systems businesses often need",
      items: [
        { title: "Job management", text: "Plan, assign and invoice work without three separate lists." },
        { title: "Order and stock control", text: "See what is available, reserved and due." },
        { title: "Client records", text: "Keep history, documents and next steps together." },
        { title: "Approvals", text: "Know who decided what, and when." },
      ],
    },
    decision: {
      title: "Buy a product or build your own?",
      yes: side("Build when", [
        "Your process is part of what sets you apart",
        "Workarounds cost real time every week",
        "Several systems need to act as one",
      ]),
      no: side("Buy when", [
        "Your needs are standard, such as payroll",
        "A product covers nearly everything",
        "You can change your process to suit it",
      ]),
    },
    approach: {
      title: "Replace one problem at a time",
      steps: [
        { title: "Map the work", text: "We agree a clear picture of how work flows, including exceptions." },
        {
          title: "Choose the first part",
          text: "We begin where the pain is greatest and the risk is manageable.",
        },
        { title: "Build with the users", text: "The people who will use it try each part as it is ready." },
        {
          title: "Move across safely",
          text: "Data is checked and the old system stays until you are confident.",
        },
      ],
    },
    faqs: [
      {
        question: "Is custom software only for large companies?",
        answer:
          "No. A small, focused tool can be enough to remove one costly problem. We suggest starting there and adding more only when it is useful.",
      },
      {
        question: "Can it work with our current software?",
        answer:
          "Usually. Many products offer a way to connect. We check this early, because it affects both cost and design.",
      },
      {
        question: "What if we want another team to maintain it later?",
        answer:
          "You receive documentation and handover notes, so another capable team can take over. Ownership is set out in the written proposal before paid work begins.",
      },
    ],
    related: ["ai-automation", "no-code-low-code", "cloud-services"],
    technical:
      "internal tools, Java, Spring Boot, Node.js, Python, APIs, data migration and legacy upgrades.",
    seoTitle: "Custom Software Development Company",
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design & Development",
    headline: "Get it right before you pay to build it",
    summary: "Clear, tested screens for websites, apps and software, designed and built to match.",
    rightIf: "people get lost, give up or call you for help",
    description:
      "Changing a design costs far less than changing a finished product. We map what your customers are trying to do, design the screens and let you try them, so problems show up early. We can then build the approved design, or hand it to your team.",
    receives: "approved designs and a clickable version you can try, ready to build.",
    scene: "UiUx",
    challenges: {
      title: "What poor design looks like in practice",
      items: [
        "Customers get lost or call for help",
        "Good features are never found",
        "Every screen looks like it came from a different company",
        "Developers and managers picture different results",
      ],
    },
    outcomes: [
      "Fewer expensive changes once building starts",
      "Customers who can finish what they came to do",
      "One consistent look that people recognise as yours",
    ],
    offer: {
      title: "From first sketch to finished screens",
      items: [
        {
          title: "Usability review",
          text: "Find where people hesitate or leave in your current website or app.",
        },
        {
          title: "Customer journeys",
          text: "A map of each step people take, and what they need at that moment.",
        },
        {
          title: "Clickable prototype",
          text: "A realistic version you can test with colleagues and customers.",
        },
        {
          title: "Visual design",
          text: "Finished screens for phones, tablets and computers in your brand style.",
        },
        {
          title: "Reusable parts",
          text: "One set of buttons, forms and layouts, so new screens stay consistent.",
        },
        {
          title: "Front-end build",
          text: "The approved design turned into working, responsive screens.",
        },
      ],
    },
    capabilities: [
      "User research",
      "Wireframes",
      "Clickable prototypes",
      "Design systems",
      "Accessible screens",
    ],
    useCases: {
      title: "Good moments to bring in design",
      items: [
        {
          title: "Before a new product",
          text: "Agree what it does and how it feels before the build is priced.",
        },
        { title: "Before a pitch", text: "Show investors or partners something they can click." },
        { title: "When sign-ups stall", text: "Simplify the steps between interest and first use." },
        {
          title: "When software feels old",
          text: "Refresh the screens without rebuilding everything behind them.",
        },
      ],
    },
    decision: {
      title: "How much design do you need?",
      yes: side("Invest in full design when", [
        "The product is new or complex",
        "Several types of people will use it",
        "Mistakes would be expensive to rebuild",
      ]),
      no: side("A light touch will do when", [
        "It is a small internal tool",
        "A proven template already fits",
        "Only one or two screens cause trouble",
      ]),
    },
    approach: {
      title: "Decide with something you can touch",
      steps: [
        { title: "Watch and ask", text: "We learn what people try to do and where they struggle." },
        { title: "Sketch the flow", text: "Simple outlines settle the order before anyone debates colour." },
        { title: "Test a prototype", text: "People try real tasks, and we change what confuses them." },
        { title: "Finish and hand over", text: "Developers receive organised files and written notes." },
      ],
    },
    faqs: [
      {
        question: "Can our own developers build it?",
        answer:
          "Yes. You receive organised files and notes, and we can answer your developers’ questions. We can also build it if you prefer one team.",
      },
      {
        question: "Do you need our brand guidelines?",
        answer:
          "They help, but they are not essential. If you only have a logo and colours, we can agree a simple set of rules for the screens.",
      },
      {
        question: "What is the difference between UI and UX?",
        answer:
          "UX is whether people can do what they came to do. UI is how the screens look and respond. Good products need both, so we work on them together.",
      },
    ],
    related: ["web-development", "mobile-apps", "saas-development"],
    technical:
      "UI/UX design, user journeys, wireframes, prototypes, design systems and front-end development.",
    seoTitle: "UI/UX Design and Development Services",
  },
  {
    slug: "ecommerce",
    title: "Online Store Development",
    headline: "Make it easier for customers to buy from you",
    summary: "Online stores with a simple checkout, and orders your team can manage in one place.",
    rightIf: "shoppers leave before they pay, or orders are hard to manage",
    description:
      "Shoppers leave when products are hard to find or checkout takes too long. We build online stores that are simple to buy from, and that keep products, payments, shipping and orders in one place for your team.",
    receives: "a complete online store, a clear checkout and simple tools to manage orders.",
    scene: "Ecommerce",
    challenges: {
      title: "Where online sales slip away",
      items: [
        "Shoppers fill a basket but don’t pay",
        "Products are hard to find or compare",
        "Delivery costs appear too late",
        "Stock, orders and shipping live in separate tools",
      ],
    },
    outcomes: [
      "Fewer obstacles between choosing a product and paying",
      "Less time spent matching orders, stock and deliveries",
      "A clear view of what is selling",
    ],
    offer: {
      title: "From product page to delivery",
      items: [
        {
          title: "Storefront",
          text: "Categories, search and product pages that answer a buyer’s questions.",
        },
        {
          title: "Checkout",
          text: "A short, clear route to payment, with delivery costs shown early.",
        },
        {
          title: "Payments and shipping",
          text: "Your chosen providers connected and tested with real scenarios.",
        },
        {
          title: "Order management",
          text: "Products, stock, orders and returns handled in one place.",
        },
        {
          title: "Store improvement",
          text: "Find the weak steps in an existing store and fix them in order of importance.",
        },
      ],
    },
    capabilities: [
      "Product catalogue",
      "Simple checkout",
      "Payment gateways",
      "Shipping options",
      "Sales reports",
    ],
    useCases: {
      title: "Stores for different ways of selling",
      items: [
        { title: "First online store", text: "Start with a focused range and room to grow." },
        { title: "Shop plus website", text: "Keep one stock count for the counter and the website." },
        { title: "Trade customers", text: "Offer agreed prices and quick repeat orders." },
        { title: "Made to order", text: "Collect sizes, options or artwork before payment." },
      ],
    },
    decision: {
      title: "Ready-made platform or custom store?",
      yes: side("Go custom when", [
        "Your pricing or products follow unusual rules",
        "The store must work closely with other systems",
        "Platform limits are already costing you sales",
      ]),
      no: side("Use a platform when", [
        "You sell standard products",
        "You want to test the market first",
        "Built-in features cover your needs",
      ]),
    },
    approach: {
      title: "Built around the moment of purchase",
      steps: [
        { title: "Walk the buyer’s path", text: "We list what a shopper needs at each step to feel sure." },
        { title: "Prepare the products", text: "Names, photos, options and stock are put in good order." },
        {
          title: "Test real orders",
          text: "Payments, refunds, delivery and emails are tried before opening.",
        },
        { title: "Open and improve", text: "We watch where shoppers stop and adjust." },
      ],
    },
    faqs: [
      {
        question: "Can you improve the store we already have?",
        answer:
          "Yes. We start by looking at where shoppers stop and what your team does by hand. A few focused changes may be enough.",
      },
      {
        question: "Which payment methods can we offer?",
        answer:
          "That depends on your country and payment provider. We compare suitable options and fees with you. The provider makes the final decision on your account.",
      },
      {
        question: "Can our team add products without help?",
        answer:
          "Yes. You get a simple admin area, and we show your team how to add products, prices and offers.",
      },
    ],
    related: ["web-development", "ai-automation", "ui-ux-design"],
    technical: "storefront development, payment gateways, shipping integrations and catalogue management.",
    seoTitle: "E-commerce Website Development",
  },
  {
    slug: "saas-development",
    title: "SaaS Product Development",
    headline: "Take your product idea to its first paying customers",
    summary: "A focused first version of your subscription software, with accounts and billing built in.",
    rightIf: "you have a software idea and need a first version to sell",
    description:
      "The biggest risk in a new product is spending the budget before customers have tried it. We help you choose what the first version really needs, then build it with accounts and billing planned from the start.",
    receives: "a focused first release with customer accounts and subscription billing.",
    scene: "Saas",
    challenges: {
      title: "Where new products run into trouble",
      items: [
        "The feature list keeps growing and nothing is released",
        "A prototype has to become a real product",
        "Billing or customer accounts were added as an afterthought",
        "Each new customer needs manual setup",
      ],
    },
    outcomes: [
      "Real customer feedback before you invest in more features",
      "A product that is ready to take subscriptions",
      "Less expensive rework as you add customers",
    ],
    offer: {
      title: "The foundations of a product people can buy",
      items: [
        {
          title: "First-version planning",
          text: "Decide what must be ready at launch, and what can wait for feedback.",
        },
        {
          title: "Customer accounts",
          text: "Sign-up, teams and roles, with each customer’s data kept separate.",
        },
        {
          title: "Subscription billing",
          text: "Plans, trials, invoices and upgrades through a payment provider.",
        },
        {
          title: "Owner’s dashboard",
          text: "See customers, usage and problems without asking a developer.",
        },
        {
          title: "Launch setup",
          text: "Hosting, backups and alerts if something goes wrong.",
        },
      ],
    },
    capabilities: [
      "First version (MVP)",
      "Subscription billing",
      "Team accounts",
      "Usage reports",
      "Room to grow",
    ],
    useCases: {
      title: "Ideas we can help you develop",
      items: [
        {
          title: "Industry specialists",
          text: "Turn a process you know well into software others will pay for.",
        },
        { title: "Service companies", text: "Offer clients a tool alongside your existing service." },
        { title: "Founders with a prototype", text: "Make it stable and ready for paying users." },
      ],
    },
    decision: {
      title: "Are you ready to build?",
      yes: side("Start building when", [
        "You can name your first customers",
        "They have confirmed the problem matters",
        "You can describe one main task to solve",
      ]),
      no: side("Test the idea first when", [
        "Nobody outside your team has seen it",
        "You are unsure who would pay",
        "A clickable design could answer the question",
      ]),
    },
    approach: {
      title: "Learn from customers as early as possible",
      steps: [
        { title: "Test the promise", text: "We write down who it is for and why they would pay." },
        {
          title: "Cut to the essentials",
          text: "Features that do not serve the first customers are set aside.",
        },
        {
          title: "Release to a few",
          text: "A small group uses the real product and tells you what matters.",
        },
        { title: "Open and extend", text: "Billing goes live and feedback decides what comes next." },
      ],
    },
    faqs: [
      {
        question: "What should an MVP include?",
        answer:
          "Only what a first customer needs to get value: usually one main task, an account and a way to pay. It should be small, but reliable enough to earn trust.",
      },
      {
        question: "Can you work from a prototype we already have?",
        answer:
          "Yes, including one made with AI or no-code tools. We review it and tell you which parts can stay and which need to be rebuilt.",
      },
      {
        question: "Will it cope if we grow quickly?",
        answer:
          "We make the early decisions that are hard to change later, such as how customer data is separated. We do not make you pay now for capacity you may never need.",
      },
    ],
    related: ["ui-ux-design", "ai-assisted-development", "cloud-services"],
    technical: "MVP development, multi-tenancy, user roles, deployment and monitoring.",
    seoTitle: "SaaS Product Development",
  },
  {
    slug: "no-code-low-code",
    title: "No-Code / Low-Code Development",
    headline: "Get a working tool without paying for a full custom build",
    summary: "Internal tools, portals and early products built on ready-made platforms.",
    rightIf: "you need something simple and useful, and a full build is too much",
    description:
      "Not every idea needs custom software. For internal tools, simple portals and early product tests, we build on ready-made platforms and add code only where it is needed. That means less to build, and changes your own team can make.",
    receives: "a working tool on a platform you can manage, with its limits explained up front.",
    example: {
      title: "An equipment request tool",
      steps: [
        "Staff choose an item in a simple form",
        "Their manager approves it on a phone",
        "The store team sees what to prepare",
        "Everyone can check the request’s status",
      ],
    },
    challenges: {
      title: "Needs that never reach the top of the list",
      items: [
        "A useful internal tool is too small for a big project",
        "Requests are managed in chat messages and spreadsheets",
        "You want to test an idea before investing in it",
        "A home-made tool works, but only its maker understands it",
      ],
    },
    outcomes: [
      "A lower-cost way to solve a contained problem",
      "Your team can make everyday changes",
      "Early feedback before you commit to a larger build",
    ],
    offer: {
      title: "What ready-made platforms do well",
      items: [
        {
          title: "Internal tools",
          text: "Requests, checklists, inventories and simple approvals.",
        },
        {
          title: "Client portals",
          text: "A private place to share documents, status and forms.",
        },
        {
          title: "Trial products",
          text: "A usable early version to put in front of real customers.",
        },
        {
          title: "Custom additions",
          text: "Code for the one or two steps the platform cannot handle.",
        },
        {
          title: "Tidy up and transfer",
          text: "Organise a home-made tool, or move it to custom software when it has outgrown the platform.",
        },
      ],
    },
    capabilities: [
      "Platform selection",
      "Forms and approvals",
      "Simple databases",
      "App connections",
      "Staff training",
    ],
    useCases: {
      title: "Tools that suit this route",
      items: [
        { title: "Operations", text: "Replace a shared spreadsheet with a form, list and status view." },
        { title: "Agencies", text: "Give clients one page for files, feedback and progress." },
        { title: "Startups", text: "Test a booking or matching idea with a small group." },
      ],
    },
    decision: {
      title: "Where this route works, and where it stops",
      yes: side("Choose no-code when", [
        "The process is simple and well defined",
        "A limited number of people will use it",
        "Speed and easy changes matter most",
      ]),
      no: side("Choose custom software when", [
        "The product is your main business",
        "You need unusual logic or very high volume",
        "You must be able to leave the platform easily",
      ]),
    },
    approach: {
      title: "Check the limits before you commit",
      steps: [
        { title: "Test the fit", text: "We try the hardest requirement on the platform first." },
        {
          title: "Compare long-term cost",
          text: "Monthly fees and user limits are set beside a custom build.",
        },
        { title: "Build with your team", text: "The people who will manage it learn as it takes shape." },
        { title: "Document the way out", text: "You know how to export your data if you ever move." },
      ],
    },
    faqs: [
      {
        question: "What is the difference between no-code and low-code?",
        answer:
          "No-code tools are set up with menus and drag-and-drop. Low-code tools also allow small pieces of code for things the menus cannot do. We often use a mix.",
      },
      {
        question: "Will we be locked into one platform?",
        answer:
          "To some extent, yes. You can normally export your data, but the tool itself would have to be rebuilt elsewhere. We explain this before you choose.",
      },
      {
        question: "Is it cheaper in the long run?",
        answer:
          "Often for small tools, not always for large ones. Monthly fees can grow with users and usage, so we compare both routes over a longer period.",
      },
    ],
    related: ["zapier-automation", "custom-software", "saas-development"],
    technical: "app builders, visual databases, workflow tools, API connections and custom components.",
    seoTitle: "No-Code and Low-Code Development Services",
  },
  {
    slug: "ai-assisted-development",
    title: "AI-Assisted Development",
    headline: "Build with the help of AI, checked by people who know code",
    summary: "AI speeds up routine coding, and a developer reviews what goes into your product.",
    rightIf: "you want a quicker start, or have an AI-built prototype to finish",
    description:
      "AI tools can now write working code quickly, but quick code is not always safe or easy to maintain. We use AI for routine parts and keep people responsible for the design, review and testing. We can also take a prototype you made with AI and prepare it for real customers.",
    receives: "reviewed, tested code and a clear list of anything that still carries risk.",
    example: {
      title: "From AI prototype to launch",
      steps: [
        "You share the prototype and its code",
        "We check security, data and structure",
        "Weak parts are fixed or rebuilt",
        "It is tested before customers sign up",
      ],
    },
    challenges: {
      title: "The gap between a demo and a product",
      items: [
        "A prototype looks finished but breaks with real users",
        "Nobody knows whether customer data is safe",
        "Each AI change fixes one thing and breaks another",
        "Routine coding uses up budget meant for important features",
      ],
    },
    outcomes: [
      "More of the budget goes to the parts that need thought",
      "You see working versions earlier in the project",
      "Code another developer can read and continue",
    ],
    offer: {
      title: "Speed where it is safe, care where it counts",
      items: [
        {
          title: "Prototype review",
          text: "A plain report on what works, what is risky and what to do first.",
        },
        {
          title: "Production readiness",
          text: "Logins, data access, errors and backups put in proper order.",
        },
        {
          title: "Early versions",
          text: "Quick working drafts to help you decide, clearly marked as drafts.",
        },
        {
          title: "Code review",
          text: "A developer reads AI-written code before it reaches your product.",
        },
        {
          title: "Tests and documentation",
          text: "Automatic checks and notes, so later changes are less risky.",
        },
      ],
    },
    capabilities: [
      "Human code review",
      "Security checks",
      "Automated tests",
      "Prototype repair",
      "Documentation",
    ],
    useCases: {
      title: "Who this helps",
      items: [
        { title: "Founders", text: "You built a demo with an AI tool and now have interested customers." },
        { title: "Small businesses", text: "You need a modest internal tool on a sensible budget." },
        { title: "Software teams", text: "You want to clear routine work, such as tests and small updates." },
      ],
    },
    decision: {
      title: "What we let AI do",
      yes: side("AI helps with", [
        "Repetitive code and first drafts",
        "Tests, documentation and small changes",
        "Exploring several options quickly",
      ]),
      no: side("People decide", [
        "How the system is structured",
        "Anything involving payments, logins or private data",
        "Whether it is ready for your customers",
      ]),
    },
    approach: {
      title: "Every change has a responsible person",
      steps: [
        { title: "Agree the rules", text: "We settle which AI tools may be used and what they may see." },
        { title: "Plan before prompting", text: "People set the structure, data and security design." },
        { title: "Generate, then review", text: "AI-written code is read, tested and corrected." },
        { title: "Hand over clean code", text: "You receive notes on how it works and what to watch." },
      ],
    },
    faqs: [
      {
        question: "Is this the same as vibe coding?",
        answer:
          "Not quite. Vibe coding usually means accepting what AI writes without looking closely. That is fine for a demo. For a real product, we review and test the code.",
      },
      {
        question: "Will AI make our project cheaper?",
        answer:
          "It can shorten routine parts. Planning, review and testing still take time, so we do not promise a fixed saving. The quote shows what is included.",
      },
      {
        question: "Will our code be shared with AI companies?",
        answer:
          "AI tools process the code they are given. We agree the tools and their data settings with you first, and can work without them where confidentiality requires it.",
      },
    ],
    related: ["saas-development", "custom-software", "no-code-low-code"],
    technical: "AI coding assistants, code review, automated testing, security checks and refactoring.",
    seoTitle: "AI-Assisted Development and Prototype Rescue",
  },
];
