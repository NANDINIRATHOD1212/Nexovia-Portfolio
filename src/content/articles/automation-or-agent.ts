import type { Insight } from "./types";

export const automationOrAgent: Insight = {
  slug: "automation-or-agent",
  category: "Automation and AI",
  title: "Workflow automation or an AI agent?",
  summary:
    "Which of your processes need fixed rules, which benefit from AI, and which justify an agent? Six everyday business examples show how to tell them apart.",
  readMore: "Find the right fit",
  seo: {
    title: "Workflow Automation vs AI Agents: How to Choose",
    description:
      "Do you need workflow automation, an AI step or an AI agent? Compare reliability, cost and risk using six everyday business processes.",
    primaryKeyword: "workflow automation vs AI agents",
    secondaryKeywords: [
      "business process automation",
      "AI agents for business",
      "AI-powered workflow automation",
    ],
    intent:
      "Informational and commercial: a leader deciding how to reduce manual work, and whether AI is needed.",
  },
  reviewed: "2026-12-27",
  services: ["ai-automation", "agentic-ai", "ai-integration"],
  end: {
    title: "Have a process in mind?",
    text: "Describe one task that takes too much of your team’s time. We will tell you whether it suits simple automation, an AI step or an agent, and whether it is worth changing at all.",
  },
  body: [
    {
      text: "In most companies, skilled people spend part of each day moving information around. They copy an enquiry into the CRM, chase an approval, rename an attachment, rebuild the Monday report. Nobody was hired to do this, yet the work grows with every new customer.",
    },
    {
      text: "There are now two broad ways to take it off their hands. Workflow automation follows rules you write. An AI agent is given a goal and works out the steps. The second attracts more attention, but the first is often the better purchase. Many good solutions use a little of both.",
    },
    { heading: "What traditional automation does" },
    {
      text: "Workflow automation has a trigger, a set of rules and one or more actions. When this happens, check these conditions, then do that. The path is decided in advance, so the same input gives the same result each time.",
    },
    {
      text: "It works by connecting the systems you already use, normally through their APIs, which are the approved doors that let one program talk to another. Some typical examples:",
    },
    {
      list: [
        "**CRM:** when a form is submitted, create the contact, assign it by region and set a follow-up task.",
        "**ERP:** when stock falls below its minimum, prepare a purchase order for approval.",
        "**Email:** when an order ships, send the tracking details.",
        "**Approvals:** when an expense exceeds a limit, send it to the finance manager and remind them after two days.",
      ],
    },
    {
      text: "The strength is predictability. You can test each route, explain it to an auditor and see where it stopped. The weakness is the same thing seen from the other side. When reality does not match a rule, such as an unexpected file format or an email that asks three things at once, the automation stops, or it follows the wrong route with complete confidence.",
    },
    { heading: "What an AI agent does" },
    {
      text: "An AI agent uses a large language model, the technology behind tools such as ChatGPT, to decide what to do next. You give it a goal, some information and a set of tools. It chooses a step, looks at the result and chooses again, until it finishes or reaches a limit.",
    },
    {
      list: [
        "**The model** reads the situation and proposes the next step. It works from patterns in language, not from guaranteed facts.",
        "**Tools** are the actions you allow, such as searching orders, reading a document or drafting an email.",
        "**Context** is what it knows for this task: the request, your policies and the results so far.",
        "**Boundaries** set what it may do alone, what needs approval and when it must stop.",
      ],
    },
    { subheading: "How this differs from a chatbot" },
    {
      text: "A chatbot holds a conversation. It may be very good at answering questions, but the exchange ends with a reply. An agent uses the reply as one step in a job. Asked about a late order, a chatbot explains the delivery policy. An agent could look up the order, check the courier’s status, draft an apology and prepare a refund for someone to approve. Many products are sold as agents when they are really chatbots, so ask which tools the product can use and what it can change.",
    },
    { subheading: "The option in between" },
    {
      text: "AI-assisted automation is easy to overlook. Here the path stays fixed, but one step uses AI to handle something rules cannot, such as deciding which department an email belongs to. The AI answers a narrow question, and ordinary software does the rest. For many businesses this is the most useful of the three.",
    },
    { heading: "Automation and AI agents compared" },
    {
      table: {
        caption: "What each approach means in daily use",
        columns: ["Factor", "Workflow automation", "AI agent"],
        rows: [
          [
            "Predictability",
            "Same input, same path, same result.",
            "May take a different route to a similar request.",
          ],
          [
            "Flexibility",
            "Handles only the cases you planned for.",
            "Copes better with new wording and unusual combinations.",
          ],
          [
            "Complexity",
            "Easy to follow when small. Hard to manage with dozens of exceptions.",
            "Fewer written rules, but more work on instructions, tools and limits.",
          ],
          [
            "Implementation cost",
            "Mostly process mapping and connections.",
            "Those same connections, plus test cases, safeguards and review screens.",
          ],
          [
            "Running cost",
            "Usually steady and easy to forecast.",
            "Depends on usage, as each step may call a paid model.",
          ],
          [
            "Maintenance",
            "Update it when a process or connected app changes.",
            "The same, plus new tests when the model or instructions change.",
          ],
          [
            "Reliability",
            "High for clear rules and clean data.",
            "Varies by task. An early mistake can carry through later steps.",
          ],
          [
            "Data privacy",
            "Data passes between the systems you connect.",
            "Data may also go to an AI provider, so its terms and settings matter.",
          ],
          [
            "Error handling",
            "Failures are usually visible: a step stops and raises an alert.",
            "A wrong answer can look right, so checks must be designed in.",
          ],
          [
            "Human oversight",
            "Needed for exceptions.",
            "Needed for exceptions and any action that is hard to undo.",
          ],
          [
            "Best suited to",
            "Frequent, stable, rule-based work.",
            "Varied work with several steps, where someone can check the result.",
          ],
        ],
      },
    },
    { heading: "Six everyday processes, and what suits each" },
    { subheading: "1. Sending invoice reminders" },
    {
      text: "**Best fit: traditional automation.** The due date, amount and customer are already recorded. A schedule and a few rules, such as no reminders while a dispute is open, cover the work. AI would add cost and the chance of a wrong figure in a message about money.",
    },
    { subheading: "2. Processing customer enquiries" },
    {
      text: "**Best fit: AI-assisted automation.** People write in their own words, so rules based on keywords miss a lot. AI can pick out the need, location and urgency. Fixed rules can then create the CRM record and assign it. A person replies with the facts already in front of them.",
    },
    { subheading: "3. Categorising support requests" },
    {
      text: "**Best fit: AI-assisted automation.** Choosing one label from an agreed list is a narrow task that is easy to measure. Test it on a few hundred past requests and compare the labels with your team’s. Send uncertain cases to a person. An agent would be more than the job requires.",
    },
    { subheading: "4. Extracting information from documents" },
    {
      text: "**Best fit: depends on the documents.** If every form has the same layout, standard extraction tools and rules are enough. If invoices arrive from many suppliers in different layouts, AI can find the fields. In both cases, let ordinary software check the result: do the lines add up, does the supplier exist, does the purchase order match?",
    },
    { subheading: "5. Producing business reports" },
    {
      text: "**Best fit: automation for the numbers, AI for a first draft of the words.** Figures should come directly from your systems with fixed calculations. AI can then draft a summary of what changed for someone to edit. Do not ask a language model to calculate the totals.",
    },
    { subheading: "6. Managing complex, multi-step work" },
    {
      text: "**Best fit: possibly an agent, with approvals.** Take a supplier problem: a delivery is short, the contract has special terms and three customers are waiting. The next step depends on what each check finds. An agent can gather the facts, compare options and draft messages. A person should still decide what is promised and what is paid.",
    },
    {
      cta: {
        text: "Sometimes a process needs fewer steps, not more technology. Mapping one from start to finish is a useful place to begin.",
        label: "Explore workflow automation",
        href: "/services/ai-automation",
      },
    },
    { heading: "When to choose automation" },
    {
      list: [
        "You can write the rules down and people agree on them.",
        "The information arrives in a consistent form.",
        "The task happens often enough to repay the setup.",
        "The result must be the same each time, for example in payroll, tax or stock.",
        "You need to explain exactly why something happened.",
      ],
    },
    {
      text: "A useful test is to ask two experienced colleagues how they would handle ten real cases. If they give the same answers for the same reasons, you have rules. Automate them.",
    },
    { heading: "When to choose an AI agent" },
    {
      list: [
        "The inputs are messy: emails, documents, notes, open questions.",
        "The next step depends on what the last one revealed.",
        "Writing rules for each case would take more effort than doing the work.",
        "Mistakes can be caught before they cause harm.",
        "The task is valuable enough to justify testing and supervision.",
      ],
    },
    {
      text: "The fourth point is the one most often skipped. An agent that drafts is a very different risk from an agent that sends, pays or deletes. If nobody has time to review its work, it is too early to hand over the task.",
    },
    { heading: "Why a hybrid is often the most reliable" },
    {
      text: "Suppose an agent handles an entire refund request. It reads the message, finds the order, applies the policy, calculates the amount and issues the payment. Every step depends on a model making a good judgement, and the errors can build on each other.",
    },
    {
      text: "Now divide the work. AI reads the message and identifies the order and reason. Ordinary software checks the purchase date, applies the policy and calculates the amount. Small, clear cases are approved by rule, and the rest go to a person with a short summary. The customer sees the same service, but AI is used in only one place, where its flexibility is worth the uncertainty.",
    },
    {
      text: "Anthropic, a company that builds these models, gives similar advice. It recommends starting with the simplest solution and adding complexity only when it is needed. It also points out that agents trade speed and cost for better performance on open-ended tasks.",
    },
    { heading: "Security and risk" },
    {
      text: "Automation moves data. An agent can also decide what to do with it, so its limits need the same care as those of a new employee with system access.",
    },
    {
      list: [
        "**Data privacy.** Establish what is sent to the AI provider, where it is processed, how long it is kept and whether it may be used for training. Remove personal details the task does not need.",
        "**Permission boundaries.** Give access only to the records and actions the job requires. Enforce those limits in the connected systems, not only in the agent’s instructions.",
        "**Human approval.** Require it for payments, contracts, deletions and messages sent in your company’s name.",
        "**Audit logs.** Record what the agent saw, which tools it used, what it changed and who approved it.",
        "**Hallucinations.** Models can state false information fluently. Ask for sources, check facts against your own systems and let the agent say it does not know.",
        "**Hidden instructions.** An email or web page can contain text written to mislead the agent. OWASP calls this indirect prompt injection and says it is unclear whether any foolproof prevention exists. That makes tight permissions essential.",
        "**Incorrect actions.** Prefer actions that can be undone, set limits on amounts and numbers, and have a way to stop everything quickly.",
        "**Testing and monitoring.** Test with real past cases, including the awkward ones. Keep checking samples after launch, because models, data and customers change.",
      ],
    },
    { heading: "Choose the process first, the technology second" },
    {
      text: "Projects tend to disappoint when they begin with a tool looking for a use. Begin with one process and work through these steps:",
    },
    {
      steps: [
        "**Pick one process** with a clear owner, a real cost and enough volume to matter.",
        "**Follow it from start to finish** and remove steps that no longer serve a purpose.",
        "**Mark each step** as a rule, an interpretation or a decision. Rules suit automation, interpretation may suit AI, and important decisions stay with a person.",
        "**Record how it performs today:** time taken, errors, delays. Without this you cannot tell whether anything has improved.",
        "**Run a small trial** beside the existing process and compare the results.",
        "**Extend only what works**, and add independence gradually.",
      ],
    },
    {
      text: "For some processes the honest answer is to leave them alone, because they happen rarely or are about to change. Bring in outside help when several systems are involved, when sensitive data is at stake, or when you need an unbiased view of a supplier’s claims. An [AI consulting](/services/ai-consulting) conversation should be able to end with a recommendation not to use AI.",
    },
    {
      sources: [
        {
          title: "Building effective AI agents",
          publisher: "Anthropic",
          url: "https://www.anthropic.com/engineering/building-effective-agents",
        },
        {
          title: "LLM01:2025 Prompt Injection",
          publisher: "OWASP",
          url: "https://genai.owasp.org/llmrisk/llm01-prompt-injection/",
        },
        {
          title: "LLM06:2025 Excessive Agency",
          publisher: "OWASP",
          url: "https://genai.owasp.org/llmrisk/llm062025-excessive-agency/",
        },
      ],
    },
  ],
};
