import type { ContentBlock } from "./insights";
import { site } from "./site";

/** Have a legal professional review both documents, then set legalReviewed to true in site.ts. */
export const privacyPolicy: ContentBlock[] = [
  { heading: "What we collect" },
  {
    text: "When you contact us we receive the details you enter: your name, your email address, and optionally your company, phone number, industry, budget and project description. If you request a review, we also receive the link you share. If you book a meeting, we receive the time you choose.",
  },
  {
    text: "Our server also uses your IP address for a short time to limit spam. This website does not use advertising or analytics cookies.",
  },
  { heading: "How we use it" },
  {
    text: "We use these details to reply to you, prepare a review or proposal, and arrange a meeting. We do not sell them.",
  },
  { heading: "Who can see it" },
  {
    text: "The Nexovia team can see your details. They also pass through the services that run this website: Resend delivers enquiry emails, Google provides our inbox, Cal.com handles online bookings, and our hosting provider runs the site.",
  },
  {
    text: "If you choose to contact us on WhatsApp, WhatsApp handles your message under its own privacy policy.",
  },
  { heading: "How long we keep it" },
  {
    text: "We keep enquiries only for as long as we need them to reply to you and manage any project that follows.",
  },
  { heading: "Your choices" },
  {
    text: `You can ask to see, correct or delete your details at any time by writing to ${site.email}.`,
  },
];

export const terms: ContentBlock[] = [
  { heading: "Using this website" },
  {
    text: "The content on this website is general information about our services. It is not a binding offer.",
  },
  { heading: "Free reviews" },
  {
    text: "A free review is an opinion based on a short look at what you share. It is not a full audit, and it does not guarantee any result. Requesting one does not oblige you to buy anything. Please submit only a website or app that you own or manage.",
  },
  { heading: "Paid work" },
  {
    text: "Paid work begins only after both sides agree to a written proposal covering scope, price, timeline, ownership and support.",
  },
  { heading: "Names and logos" },
  {
    text: "Third-party names and logos belong to their respective owners and identify technologies we work with.",
  },
  { heading: "Contact" },
  { text: `Questions about these terms: ${site.email}.` },
];
