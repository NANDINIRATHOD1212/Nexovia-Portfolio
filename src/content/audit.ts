/** Parts of the sample shop page that a finding can point to. AuditPreview outlines the matching part. */
export type Spot =
  "address" | "promo" | "menu" | "image" | "price" | "description" | "buy" | "account" | "payment";

export type Finding = { spot: Spot; where: string; title: string; why: string; fix: string };

/**
 * Illustrative examples for the review preview. These are not real client results.
 * Within one area, each finding needs a different spot.
 */
export const auditAreas: { name: string; findings: Finding[] }[] = [
  {
    name: "Speed",
    findings: [
      {
        spot: "promo",
        where: "Top banner",
        title: "The page stays blank while extras load",
        why: "Banners and pop-ups load first, so people wait to see the product.",
        fix: "Show the product first, extras later.",
      },
      {
        spot: "image",
        where: "Product photo",
        title: "Customers wait for one oversized image",
        why: "The file is far larger than the space it fills.",
        fix: "Use a smaller version that looks the same.",
      },
      {
        spot: "description",
        where: "Description",
        title: "Text jumps as people start to read",
        why: "Late-loading content pushes the words down the page.",
        fix: "Reserve the space before the page loads.",
      },
    ],
  },
  {
    name: "Ease of use",
    findings: [
      {
        spot: "menu",
        where: "Main menu",
        title: "The most useful page is buried in the menu",
        why: "Delivery and returns are hidden under “More”.",
        fix: "Move them to the main navigation.",
      },
      {
        spot: "description",
        where: "Description",
        title: "Text is too faint to read easily",
        why: "Pale grey on white is tiring, especially outdoors on a phone.",
        fix: "Use a darker colour.",
      },
      {
        spot: "buy",
        where: "Buy button",
        title: "The main button is hard to tap on a phone",
        why: "It sits close to another button and is easy to miss.",
        fix: "Make it larger, with more space around it.",
      },
    ],
  },
  {
    name: "Sales",
    findings: [
      {
        spot: "buy",
        where: "Buy button",
        title: "Shoppers can miss the “Buy” button",
        why: "It is paler than the wishlist button above it, so the eye goes to the wrong action.",
        fix: "Make it the strongest thing on the page.",
      },
      {
        spot: "price",
        where: "Price",
        title: "The price appears only after several clicks",
        why: "People can’t tell whether it fits their budget, so they may look elsewhere.",
        fix: "Show it beside the product.",
      },
      {
        spot: "account",
        where: "Checkout notice",
        title: "New customers must register before they can pay",
        why: "It adds a chore at the moment someone is ready to buy.",
        fix: "Let them check out as a guest.",
      },
    ],
  },
  {
    name: "Reliability",
    findings: [
      {
        spot: "address",
        where: "Whole website",
        title: "Outdated software is a security risk",
        why: "Known weaknesses stay open until the software is updated.",
        fix: "Plan a safe, staged update.",
      },
      {
        spot: "image",
        where: "Product photo",
        title: "Blind customers can’t tell what is on sale",
        why: "Screen readers have no description to read out.",
        fix: "Add a short description to each image.",
      },
      {
        spot: "payment",
        where: "Payment",
        title: "Nobody is told when a payment fails",
        why: "The order is lost and no one follows it up.",
        fix: "Record failures and alert the team.",
      },
    ],
  },
];
