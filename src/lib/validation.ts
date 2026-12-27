/**
 * Enquiry rules shared by the browser forms and the API route,
 * so both sides always accept and reject the same input.
 */
export type EnquiryKind = "project" | "review" | "meeting";
export type EnquiryValues = Record<string, string>;

type FieldRule = {
  label: string;
  max: number;
  required?: boolean;
  type?: "email" | "phone" | "link";
  error?: string;
};

const nameRule: FieldRule = { label: "Name", max: 120, required: true, error: "Please enter your name." };
const emailRule: FieldRule = {
  label: "Email",
  max: 254,
  required: true,
  type: "email",
  error: "Enter an email we can reply to, like you@company.com.",
};

export const enquiryFields: Record<EnquiryKind, Record<string, FieldRule>> = {
  project: {
    name: nameRule,
    company: { label: "Company", max: 120 },
    email: emailRule,
    phone: {
      label: "Phone",
      max: 30,
      type: "phone",
      error: "Enter a valid phone number, or leave this blank.",
    },
    industry: { label: "Industry", max: 120 },
    budget: { label: "Budget (USD)", max: 40 },
    stage: { label: "Stage", max: 40 },
    service: {
      label: "Service",
      max: 60,
      required: true,
      error: "Choose an option, or pick “Not sure yet”.",
    },
    goals: {
      label: "Message",
      max: 2000,
      required: true,
      error: "Tell us a little about what you need. One sentence is enough.",
    },
  },
  review: {
    name: nameRule,
    email: emailRule,
    link: {
      label: "Link",
      max: 500,
      required: true,
      type: "link",
      error: "Add a link we can open, like yourwebsite.com.",
    },
    problem: {
      label: "Biggest problem",
      max: 1000,
      required: true,
      error: "Tell us the main problem, so we look in the right place.",
    },
  },
  meeting: {
    name: nameRule,
    email: emailRule,
    time: { label: "Suggested time", max: 120, required: true, error: "Please choose a time." },
  },
};

const patterns = {
  email: /^[^\s@.]+(\.[^\s@.]+)*@([a-z0-9-]+\.)+[a-z]{2,}$/i,
  phone: /^\+?\d{6,15}$/,
  link: /^(https?:\/\/)?[^\s./]+\.[^\s]{2,}$/i,
};

export function isEnquiryKind(value: unknown): value is EnquiryKind {
  return value === "project" || value === "review" || value === "meeting";
}

/** Returns an error message, or an empty string when the value is acceptable. */
export function validateField(kind: EnquiryKind, name: string, raw: string): string {
  const rule = enquiryFields[kind][name];
  if (!rule) return "";
  const value = raw.trim();
  const message = rule.error ?? "Please check this field.";
  if (!value) return rule.required ? message : "";
  if (value.length > rule.max) return `Please use ${rule.max} characters or fewer.`;
  if (rule.type === "phone") return patterns.phone.test(value.replace(/[\s().-]/g, "")) ? "" : message;
  if (rule.type) return patterns[rule.type].test(value) ? "" : message;
  return "";
}

export function validateEnquiry(kind: EnquiryKind, input: Record<string, unknown>) {
  const values: EnquiryValues = {};
  const errors: Record<string, string> = {};
  for (const name of Object.keys(enquiryFields[kind])) {
    const raw = input[name];
    values[name] = typeof raw === "string" ? raw.trim() : "";
    const error = validateField(kind, name, values[name]);
    if (error) errors[name] = error;
  }
  return { values, errors, valid: Object.keys(errors).length === 0 };
}

const headings: Record<EnquiryKind, string> = {
  project: "New project enquiry",
  review: "RESCUE: free review request",
  meeting: "Meeting request",
};

/** Plain-text version of an enquiry, used for the email, WhatsApp and the copy button. */
export function formatEnquiry(kind: EnquiryKind, values: EnquiryValues): string {
  const lines = Object.entries(enquiryFields[kind])
    .filter(([name]) => values[name])
    .map(([name, rule]) => `${rule.label}: ${values[name]}`);
  return [headings[kind], ...lines].join("\n");
}

/** Single-line subject. Line breaks are removed so user input cannot add email headers. */
export function enquirySubject(kind: EnquiryKind, values: EnquiryValues): string {
  return `${headings[kind]} from ${values.name}`.replace(/[\r\n]+/g, " ").slice(0, 150);
}
