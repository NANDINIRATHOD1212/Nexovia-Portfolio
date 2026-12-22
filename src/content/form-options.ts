import { services } from "./services";

export const budgets = [
  "Under $1,000",
  "$1,000–$5,000",
  "$5,000–$10,000",
  "$10,000–$25,000",
  "$25,000+",
  "Not decided yet",
] as const;

export const projectStages = [
  "Just an idea",
  "Planning stage",
  "Existing product",
  "Redesign or improvement",
  "Ready to start",
] as const;

export const serviceOptions = [...services.map((service) => service.enquiryOption), "Other"];

export const countryCodes = [
  ["IN", "+91"],
  ["US", "+1"],
  ["CA", "+1"],
  ["GB", "+44"],
  ["AE", "+971"],
  ["SA", "+966"],
  ["QA", "+974"],
  ["KW", "+965"],
  ["BH", "+973"],
  ["OM", "+968"],
  ["DE", "+49"],
  ["FR", "+33"],
  ["NL", "+31"],
  ["ES", "+34"],
  ["IT", "+39"],
  ["IE", "+353"],
  ["SE", "+46"],
  ["CH", "+41"],
  ["AU", "+61"],
  ["NZ", "+64"],
  ["SG", "+65"],
  ["ZA", "+27"],
] as const;
