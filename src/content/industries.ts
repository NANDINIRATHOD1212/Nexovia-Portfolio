import { Building2, HeartPulse, Landmark, Layers, ShoppingBag, Truck, type LucideIcon } from "lucide-react";

export type Industry = {
  id: string;
  icon: LucideIcon;
  name: string;
  /** Who this covers, shown above the name */
  audience: string;
  /** The problem in the customer's words, then how we help. Leave the technology out. */
  description: string;
  /** Three parts of the business we can improve. Capabilities, not results. */
  areas: { title: string; text: string }[];
  /** What the client could gain. Describe the aim; do not add figures without evidence. */
  gains: string[];
  /** Most relevant service page */
  service: { slug: string; label: string };
  /** `focus` keeps the people in view when the photo is cropped on desktop */
  image: { src: string; alt: string; focus?: string };
};

/** Homepage industry tabs. Photos: Unsplash, free for commercial use. */
export const industries: Industry[] = [
  {
    id: "healthcare",
    icon: HeartPulse,
    name: "Healthcare",
    audience: "Clinics and care providers",
    description:
      "Phone bookings, paper forms and missed appointments take hours from the front desk. We make booking, intake and follow-up simpler.",
    areas: [
      { title: "Booking", text: "Patients choose a time online" },
      { title: "Intake", text: "Forms completed before the visit" },
      { title: "Follow-up", text: "Reminders sent automatically" },
    ],
    gains: [
      "Fewer routine phone calls",
      "Less retyping of patient details",
      "Records open only to the staff who need them",
    ],
    service: { slug: "web-development", label: "Explore patient portals" },
    image: { src: "/industries/healthcare.jpg", alt: "Bright, modern dental clinic treatment room" },
  },
  {
    id: "finance",
    icon: Landmark,
    name: "Finance",
    audience: "Advisers, lenders and accountants",
    description:
      "Work stalls when documents arrive by email and approvals wait in an inbox. We bring requests, documents and decisions into one process.",
    areas: [
      { title: "Onboarding", text: "One secure place for documents" },
      { title: "Approvals", text: "A clear owner for every step" },
      { title: "Reporting", text: "Figures gathered for you" },
    ],
    gains: [
      "Clients can see where their request stands",
      "Less chasing for missing paperwork",
      "A record of who approved what, and when",
    ],
    service: { slug: "ai-automation", label: "Explore process automation" },
    image: {
      src: "/industries/finance.jpg",
      alt: "Adviser taking notes in a meeting with a client",
      focus: "62% 50%",
    },
  },
  {
    id: "retail",
    icon: ShoppingBag,
    name: "Retail & E-commerce",
    audience: "Shops, brands and online stores",
    description:
      "Sales slip away when checkout is slow or the stock count is wrong. We make buying easier and keep shop, website and orders in step.",
    areas: [
      { title: "Buying", text: "Fewer steps from basket to payment" },
      { title: "Stock", text: "One count for shop and website" },
      { title: "Orders", text: "Updates sent to every customer" },
    ],
    gains: [
      "Fewer reasons to abandon a basket",
      "Less time matching orders to stock",
      "A clear view of what is selling",
    ],
    service: { slug: "ecommerce", label: "Explore online stores" },
    image: {
      src: "/industries/retail.jpg",
      alt: "Customer paying by phone at a shop counter",
      focus: "6% 50%",
    },
  },
  {
    id: "technology",
    icon: Layers,
    name: "SaaS & Technology",
    audience: "Software companies and startups",
    description:
      "New users leave when setup is confusing. We help you launch a focused first version, guide users to early value and reduce repeat questions.",
    areas: [
      { title: "First version", text: "Only what customers need first" },
      { title: "Onboarding", text: "A clear path for new users" },
      { title: "Support", text: "Quick answers to common questions" },
    ],
    gains: [
      "Learn from real users before building more",
      "Fewer repeat support requests",
      "Customers manage their own plan and billing",
    ],
    service: { slug: "saas-development", label: "Explore subscription software" },
    image: { src: "/industries/technology.jpg", alt: "Product team talking around a desk in an open office" },
  },
  {
    id: "logistics",
    icon: Truck,
    name: "Logistics",
    audience: "Transport, delivery and warehousing",
    description:
      "Plans change by the hour while teams rely on spreadsheets and phone calls. We connect orders, dispatch and delivery updates.",
    areas: [
      { title: "Dispatch", text: "Jobs planned and assigned in one place" },
      { title: "On the road", text: "Proof of delivery from a phone" },
      { title: "Customers", text: "Status updates without a call" },
    ],
    gains: [
      "Fewer “Where is my order?” calls",
      "Delays spotted earlier",
      "Less paperwork at the end of the day",
    ],
    service: { slug: "custom-software", label: "Explore custom software" },
    image: { src: "/industries/logistics.jpg", alt: "Parcels sorted on shelves in a busy warehouse" },
  },
  {
    id: "real-estate",
    icon: Building2,
    name: "Real Estate",
    audience: "Agents, developers and property managers",
    description:
      "Enquiries arrive from many places, and a slow reply can cost the viewing. We bring every lead into one list and make viewings easy to book.",
    areas: [
      { title: "Enquiries", text: "Every lead in one list" },
      { title: "Viewings", text: "Booked without back-and-forth" },
      { title: "Listings", text: "Updated once, shown everywhere" },
    ],
    gains: [
      "Fewer enquiries missed or forgotten",
      "Buyers and tenants know what happens next",
      "Owner updates that take less time to prepare",
    ],
    service: { slug: "crm-development", label: "Explore CRM systems" },
    image: { src: "/industries/real-estate.jpg", alt: "Bright living room of a home ready for viewing" },
  },
];

/** Suggestions for the enquiry form's industry field. */
export const industryNames = [...industries.map(({ name }) => name), "Education"];
