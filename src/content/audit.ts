export type Finding = { x: number; y: number; title: string; fix: string };

/** Illustrative examples for the review dashboard. These are not real client results. */
export const auditAreas: { name: string; findings: Finding[] }[] = [
  {
    name: "Performance",
    findings: [
      {
        x: 72,
        y: 46,
        title: "Main image file is far larger than needed",
        fix: "Serve a resized, modern format.",
      },
      {
        x: 20,
        y: 14,
        title: "Scripts delay the first view of the page",
        fix: "Load non-essential scripts later.",
      },
      {
        x: 26,
        y: 52,
        title: "Text jumps while the page loads",
        fix: "Preload the fonts and reserve space.",
      },
    ],
  },
  {
    name: "UX issues",
    findings: [
      {
        x: 60,
        y: 14,
        title: "The most useful page is buried in the menu",
        fix: "Move it to the main navigation.",
      },
      {
        x: 24,
        y: 76,
        title: "Main button is hard to tap on a phone",
        fix: "Give it a larger touch area.",
      },
      {
        x: 30,
        y: 58,
        title: "Body text is too faint to read easily",
        fix: "Raise the contrast.",
      },
    ],
  },
  {
    name: "Conversion",
    findings: [
      {
        x: 24,
        y: 80,
        title: "The main action looks like a label",
        fix: "Make it the strongest element.",
      },
      {
        x: 70,
        y: 62,
        title: "Price appears only after several clicks",
        fix: "Show it beside the product.",
      },
      {
        x: 84,
        y: 14,
        title: "Guests must register to buy",
        fix: "Offer guest checkout.",
      },
    ],
  },
  {
    name: "Technical",
    findings: [
      {
        x: 16,
        y: 14,
        title: "Several outdated packages in use",
        fix: "Plan an upgrade path.",
      },
      {
        x: 74,
        y: 36,
        title: "Images have no text alternatives",
        fix: "Describe each one.",
      },
      {
        x: 40,
        y: 84,
        title: "Failed payments are not recorded",
        fix: "Add error monitoring.",
      },
    ],
  },
];
