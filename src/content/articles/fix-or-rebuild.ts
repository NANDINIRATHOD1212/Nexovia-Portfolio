import type { Insight } from "./types";

export const fixOrRebuild: Insight = {
  slug: "fix-or-rebuild",
  category: "Software strategy",
  title: "Fix or rebuild your software?",
  summary:
    "How to find out what is really wrong with an ageing system, and whether repairs, gradual modernisation or a full rebuild is the better investment.",
  readMore: "Compare your options",
  seo: {
    title: "Fix or Rebuild Software? A Decision Guide",
    description:
      "Should you repair, modernise or rebuild an ageing application? Compare cost, risk and timing, with a decision table and four worked scenarios.",
    primaryKeyword: "fix or rebuild software",
    secondaryKeywords: [
      "legacy software modernisation",
      "software maintenance vs rebuilding",
      "application modernisation strategy",
    ],
    intent: "Commercial investigation: an owner or CTO weighing up investment in an existing system.",
  },
  reviewed: "2026-12-27",
  services: ["custom-software", "technology-consulting", "cloud-services"],
  end: {
    title: "Want a second pair of eyes on your system?",
    text: "Send us your website or app and your biggest problem with it. A developer will look at it and show you three issues, with a suggested fix for each. You can use the findings with any team.",
    review: true,
  },
  body: [
    {
      text: "The warning signs rarely arrive together. A report that opened instantly now takes a minute. A small change is quoted at three weeks. The one developer who understands the system goes on holiday, and everyone hopes nothing breaks. At some point someone asks whether it is time to start again.",
    },
    {
      text: "It is an expensive question to answer by instinct. Repair a system with failing foundations and you pay for the same problem repeatedly. Rebuild one that needed three weeks of focused work and you spend a large budget to arrive back where you started. The useful first step is neither. It is finding out what kind of problem you have.",
    },
    { heading: "Work out what is actually wrong" },
    {
      text: "Slow, unreliable and hard to change describe symptoms. Seven different causes can sit behind them, and they call for very different spending.",
    },
    {
      table: {
        caption: "Common causes, how they show themselves and what they usually need",
        columns: ["Cause", "What you notice", "Usual response"],
        rows: [
          [
            "Minor technical issues",
            "One slow page, a report that fails, a form that loses data. The rest works.",
            "Targeted fixes",
          ],
          [
            "Technical debt",
            "Changes still get done, but similar work takes longer than it did a year ago.",
            "Clean up the parts you change most often",
          ],
          [
            "Poor architecture",
            "Changing invoices breaks deliveries. Nobody can predict what a change will affect.",
            "Separate the parts, then replace the worst",
          ],
          [
            "Scalability limits",
            "Fine on a quiet day, unusable at month end or during a promotion.",
            "Find the bottleneck. Often the database or one process",
          ],
          [
            "Security weaknesses",
            "Shared logins, missing updates, no record of who changed what.",
            "Fix the urgent gaps now, whatever you decide later",
          ],
          [
            "Outdated technology",
            "The supplier no longer issues updates, and few developers want the work.",
            "Upgrade if there is a supported path. Otherwise plan a replacement",
          ],
          [
            "Product limitations",
            "The software works as designed, but the business has moved on.",
            "Redesign the process first, then extend or replace",
          ],
        ],
      },
    },
    {
      text: "Technical debt deserves a closer look, because it is often used as a reason to rebuild everything. Martin Fowler describes it as financial debt: the extra effort needed for each new feature is the interest. The comparison has a practical consequence. You pay interest only when you touch the code. An untidy module that has run quietly for five years costs you very little. The same mess in the pricing rules you change every month is expensive.",
    },
    {
      text: "Two of these causes are not really about code. If the business process has changed, better engineering will only give you a faster version of the wrong system. And a security gap should not wait for the end of a long strategy discussion. OWASP, the application security foundation, includes unsupported and out-of-date components in its current list of the ten most serious risks.",
    },
    { heading: "Option 1: fix the existing application" },
    {
      text: "Fixing means keeping the system and spending on specific weaknesses: a slow query, an unreliable connection, a confusing screen, a missing backup. It suits a system that is basically sound and has a short list of known problems.",
    },
    { subheading: "When it makes sense" },
    {
      list: [
        "The problems sit in a few places you can name.",
        "The underlying technology still receives security updates.",
        "Developers can make a change and predict its effects.",
        "The system still matches the way the business works.",
      ],
    },
    { subheading: "What you gain, and what you give up" },
    {
      text: "The advantage is speed and low disruption. Staff keep the screens they know, data stays where it is, and each improvement can be judged by itself. If the first fix does not help, you can stop.",
    },
    {
      text: "The limitation is that repairs do not change the design. They can also hide a deeper fault: adding server capacity makes a poorly built report tolerable until the data doubles. The main risk is drift, where every repair is reasonable but nobody adds them up.",
    },
    { subheading: "Cost and timeline" },
    {
      text: "Work can often be priced and approved one item at a time. The uncertainty is in the diagnosis, because the cause of a fault may lie somewhere unexpected. Ask for a short, paid investigation with written findings before approving a long list of fixes. Set a review date too. If similar problems return after two or three rounds, treat that as evidence about the foundations.",
    },
    { heading: "Option 2: rebuild the application" },
    {
      text: "A rebuild replaces the system with a new one. It offers the most freedom, and it asks the most of the business while the work is under way.",
    },
    { subheading: "When it makes sense" },
    {
      list: [
        "The technology is unsupported and has no realistic upgrade path.",
        "Small changes regularly break unrelated parts, even with careful developers.",
        "The business model or process has changed so much that most of the system no longer fits.",
        "The system is small enough to replace in one manageable project.",
      ],
    },
    { subheading: "What you gain, and what you give up" },
    {
      text: "You can design around today’s business, choose technology with a long support life and remove features nobody uses. A well-planned rebuild also makes it easier to recruit, document and test.",
    },
    {
      text: "What surprises owners is how much knowledge lives in the old system. The odd rule that rounds one customer’s invoices differently may look like a mistake. It may also be a contract term from 2017. Every such rule has to be found, questioned and either kept or dropped. This is why a new version that looks nearly finished can still be months from replacing the old one.",
    },
    { subheading: "Moving the data" },
    {
      text: "Data migration is a project within the project. Old records contain duplicates, blank fields and codes whose meaning has changed. Decide early how much history you need, who will settle unclear records and how you will prove that totals match. Then rehearse the move with a full copy of the data more than once.",
    },
    { subheading: "Keeping the business running" },
    {
      text: "While the new system is being built, the old one still needs support and urgent changes, so you fund both for a time. Plan the switch around your calendar, not the developers’. Know how you would return to the old system in the first days, and what happens to orders entered in between.",
    },
    { subheading: "Cost and timeline" },
    {
      text: "Rebuilds normally cost more at the start and deliver their value later. The figure to question is not only the build price. Include migration, staff training, running two systems, and the improvements that will be on hold. Be careful with any fixed quote given before someone has studied the existing rules and data.",
    },
    { heading: "Option 3: modernise in stages" },
    {
      text: "Between the two sits an approach that is easy to overlook: replacing the system one part at a time while it keeps running. Developers call it the strangler fig pattern, a name given by Martin Fowler after a plant that gradually grows around a host tree.",
    },
    {
      text: "In practice, a thin layer is placed in front of the old application. It sends each request to the old system or to a new component. At first, nearly everything goes to the old one. As new parts prove themselves, more is redirected, until the old system can be switched off or left with a small, stable role.",
    },
    { subheading: "A sensible order of work" },
    {
      steps: [
        "**Make it safe to change.** Add backups, basic monitoring and tests around the most important processes.",
        "**Create clean connections.** Put modern APIs around the old system, so that new parts do not depend on its internal structure.",
        "**Replace one valuable area.** Choose something that causes real pain but has clear limits, such as reporting or customer notifications.",
        "**Move its data and users.** Compare old and new results side by side before relying on the new part.",
        "**Repeat or stop.** After each stage, decide whether the next one is still worth paying for.",
      ],
    },
    {
      text: "The business benefit is control. You receive something useful at each stage, spread the spending and can change direction. The cost is a period of added complexity. Two systems must exchange data correctly, and temporary connections have to be built, then removed. A half-finished modernisation that nobody completes can be worse than either alternative.",
    },
    {
      text: "It is also not right for every system. Microsoft’s architecture guidance advises against the pattern when requests to the old system cannot be intercepted, or when the system is small and simple to replace in one go.",
    },
    {
      cta: {
        text: "Not sure whether your system could be replaced in stages? An outside review can map its parts and risks before you commit to a budget.",
        label: "Explore technology consulting",
        href: "/services/technology-consulting",
      },
    },
    { heading: "A decision table you can use" },
    {
      text: "Find the row closest to your situation. If several apply, give most weight to the one with the greatest business impact.",
    },
    {
      table: {
        caption: "Recommended approach by system condition",
        columns: ["System condition", "Business impact", "Recommended approach", "Reasoning"],
        rows: [
          [
            "Sound overall, a few known faults",
            "Daily annoyance, limited financial risk",
            "Fix",
            "The foundations are doing their job, so pay only for the faults",
          ],
          [
            "Supported technology, changes getting slower",
            "New ideas take too long to reach customers",
            "Fix, with regular clean-up",
            "Improving the busiest areas lowers the cost of every later change",
          ],
          [
            "Large, tangled and essential",
            "Every change carries risk, and downtime stops work",
            "Modernise in stages",
            "Too important to switch in one step, too costly to leave alone",
          ],
          [
            "Sound core, one part under strain",
            "Growth is limited by a single function",
            "Replace that part",
            "A full rebuild would spend money on parts that already cope",
          ],
          [
            "Unsupported, with no upgrade path",
            "Security and recruitment risk rises each year",
            "Rebuild, or modernise in stages if large",
            "Repairs cannot restore updates the supplier has stopped providing",
          ],
          [
            "Works well, but for a business you no longer run",
            "Staff work around it with spreadsheets",
            "Redesign the process, then rebuild or buy",
            "The mismatch is in the purpose, not the code",
          ],
        ],
      },
    },
    { heading: "Four situations, worked through" },
    {
      text: "These are illustrative examples, not client projects. They show how the same complaint can lead to different decisions.",
    },
    { subheading: "A slow inventory system" },
    {
      text: "A wholesaler’s stock screen takes 40 seconds to load on busy mornings, and staff want a new system. An investigation finds that the screen recalculates stock from every movement since the system began. Storing daily balances and fixing the query solves it. **Decision: fix.** The complaint sounded like a failing system, but the cause was one design choice.",
    },
    { subheading: "An outdated CRM" },
    {
      text: "A services company has a CRM built ten years ago. It runs, but its framework no longer receives updates, and salespeople keep their real notes elsewhere. Listing what they need shows that most of it is standard contact and pipeline management. **Decision: replace with an existing product**, and build [custom software](/services/custom-software) only for the quoting that sets the company apart. Rebuilding is not always the alternative to fixing. Sometimes buying is.",
    },
    { subheading: "A growing SaaS application" },
    {
      text: "A subscription product serves its first few hundred customers well, but large imports now slow the application for everyone. The product is sound and new features arrive on time. **Decision: replace one part.** Imports move to a separate background process that can be scaled by itself. Rewriting the product would stop new features for months at the point when customers are asking for them.",
    },
    { subheading: "A legacy application that is hard to maintain" },
    {
      text: "A manufacturer relies on software that handles orders, production and invoicing in one tangled codebase. Two people understand it, and one is about to retire. **Decision: modernise in stages**, beginning by recording what those two people know. Invoicing moves first because its rules are clear and its results can be checked against the old system to the last cent.",
    },
    { heading: "Mistakes that make either choice expensive" },
    {
      list: [
        "**Letting frustration set the scope.** Staff are right about the pain but not always about the cause.",
        "**Rebuilding every feature.** Ask which ones were used in the last year. Leave the rest behind.",
        "**Adding a wish list to a rebuild.** Matching the old system is hard enough without redesigning everything at the same time.",
        "**Changing technology to solve a process problem.** If approvals are slow because nobody owns them, new software will not help.",
        "**Switching without a way back.** The first week is when hidden rules appear.",
      ],
    },
    { heading: "Making the final decision" },
    {
      text: "The cheapest quote is not always the lowest cost. Compare the options over three to five years and include what the business pays indirectly: staff time lost to workarounds, the cost of downtime, delayed improvements, and the growing difficulty of finding people to maintain old technology. A modest repair can win that comparison. So can a rebuild that looked too expensive when only the first invoice was considered.",
    },
    {
      steps: [
        "**Review the last ten changes.** Note how long each took and what else it broke. A clear upward trend points to the foundations.",
        "**Check support dates** for every major component, so that a deadline does not make the decision for you.",
        "**Name the business reason.** Lower risk, faster changes, more capacity or a new process. If you cannot name it, wait.",
        "**Price all three options**, including doing nothing for another year.",
        "**Choose the smallest step that tests the decision**, and agree in advance what result would change your mind.",
      ],
    },
    {
      text: "Outside help is most useful when your team is divided, when the people who built the system have gone, or when the only advice you have comes from someone selling one of the answers. Ask any adviser to show the evidence, explain what would change their view and leave you with findings you can take to another supplier.",
    },
    {
      sources: [
        {
          title: "Technical Debt",
          publisher: "Martin Fowler",
          url: "https://martinfowler.com/bliki/TechnicalDebt.html",
        },
        {
          title: "Strangler Fig",
          publisher: "Martin Fowler",
          url: "https://martinfowler.com/bliki/StranglerFigApplication.html",
        },
        {
          title: "Strangler Fig pattern",
          publisher: "Microsoft Azure Architecture Center",
          url: "https://learn.microsoft.com/en-us/azure/architecture/patterns/strangler-fig",
        },
        {
          title: "A03:2025 Software Supply Chain Failures",
          publisher: "OWASP Top 10",
          url: "https://owasp.org/Top10/2025/A03_2025-Software_Supply_Chain_Failures/",
        },
      ],
    },
  ],
};
