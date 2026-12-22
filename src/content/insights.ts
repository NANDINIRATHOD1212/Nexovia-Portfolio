export type ContentBlock = { heading: string } | { text: string } | { list: string[] };

export type Insight = { slug: string; title: string; summary: string; body: ContentBlock[] };

export const insights: Insight[] = [
  {
    slug: "fix-or-rebuild",
    title: "Fix it or rebuild it?",
    summary: "How to tell whether your app needs repairs or a fresh start.",
    body: [
      {
        text: "Most struggling apps do not need to be thrown away. A rebuild is slower and riskier than it looks, because the old product contains years of small decisions that nobody wrote down.",
      },
      {
        heading: "Fix it when",
      },
      {
        list: [
          "Problems sit in a few places, such as a slow page or one fragile screen.",
          "The main technology is still maintained.",
          "New features are slow to add, but not impossible.",
        ],
      },
      {
        heading: "Rebuild when",
      },
      {
        list: [
          "Every small change breaks something unrelated.",
          "The framework or platform is no longer supported.",
          "The business has changed so much that the data model no longer fits.",
        ],
      },
      {
        heading: "A middle route",
      },
      {
        text: "Replace the product one part at a time. Start with the piece that causes the most trouble, run it beside the old system, then move to the next. You keep serving customers throughout.",
      },
      {
        text: "If you are unsure, list the last ten changes and how long each took. If the time keeps growing for similar work, the structure is the problem.",
      },
    ],
  },
  {
    slug: "native-or-cross-platform",
    title: "Native or cross-platform?",
    summary: "A plain guide for your first app: budget, speed and features.",
    body: [
      {
        text: "Native means separate apps for Android and iOS. Cross-platform means one codebase, in a tool such as Flutter or React Native, that runs on both.",
      },
      {
        heading: "Cross-platform suits most first apps",
      },
      {
        list: [
          "One team and one codebase usually costs less than two.",
          "Both stores can be updated together.",
          "Standard screens, forms, payments and maps all work well.",
        ],
      },
      {
        heading: "Choose native when",
      },
      {
        list: [
          "The app depends on heavy graphics, or on advanced camera or background work.",
          "You need new operating system features as soon as they ship.",
          "You only need one platform for now.",
        ],
      },
      {
        heading: "What people forget",
      },
      {
        text: "The app is often half the job. Accounts, data, notifications and the admin panel cost the same either way, so leave room for them in the budget.",
      },
    ],
  },
  {
    slug: "automation-or-agent",
    title: "Automation or AI agent?",
    summary: "Not every workflow needs an AI agent. Here is a quick way to decide.",
    body: [
      {
        text: "An automation follows fixed rules: when this happens, do that. An agent is given a goal and decides the steps itself. Agents are more flexible, and also harder to predict.",
      },
      {
        heading: "Use a simple automation when",
      },
      {
        list: [
          "You can write every rule on one page.",
          "The input always looks the same, such as a form or an order.",
          "A wrong result would be costly, and the rules are clear.",
        ],
      },
      {
        heading: "Consider an agent when",
      },
      {
        list: [
          "Inputs are messy: emails, documents, open questions.",
          "The next step depends on what the last one found.",
          "A person can review the result before it matters.",
        ],
      },
      {
        heading: "Start smaller than you think",
      },
      {
        text: "Automate the fixed parts first, then add AI only to the step that needs judgement. Limit what it can touch, keep a log, and leave the final approval with a person.",
      },
    ],
  },
];

export const getInsight = (slug: string) => insights.find((insight) => insight.slug === slug);
