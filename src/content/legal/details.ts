/**
 * Company details shown in the Terms and the Privacy Policy.
 *
 * value: ""     not known yet. The page shows the placeholder, highlighted.
 * value: null   does not apply. The line is left out of the contact details.
 *
 * Fill these in from official records only. Until none are "" and legalReviewed is true in site.ts,
 * search engines are asked not to list the two pages.
 */
type Detail = { label: string; value: string | null; placeholder: string };

export const legalDetails: Record<string, Detail> = {
  legalName: { label: "Legal entity name", value: "", placeholder: "Confirm registered legal name" },
  registeredOffice: { label: "Registered office", value: "", placeholder: "Registered address" },
  corporateOffice: {
    label: "Corporate office",
    value: "",
    placeholder: "Office address, if applicable",
  },
  officialEmail: { label: "Business email", value: "", placeholder: "Official business email" },
  privacyEmail: { label: "Privacy email", value: "", placeholder: "Privacy contact email" },
  grievanceOfficer: {
    label: "Grievance Officer",
    value: "",
    placeholder: "Name and designation, if applicable",
  },
  effectiveDate: { label: "Effective date", value: "", placeholder: "Date" },
  jurisdiction: {
    label: "Jurisdiction",
    value: "",
    placeholder: "Confirm appropriate Indian jurisdiction",
  },
  enquiryRetention: { label: "Enquiry retention", value: "", placeholder: "Confirm retention period" },
};

/** Change this whenever the wording of either document changes. */
export const legalLastUpdated = "28 December 2026";

/**
 * Commercial defaults, used only when a proposal does not say otherwise.
 * They are drafting suggestions: the business and its adviser should confirm each one.
 */
export const legalDefaults: Record<string, string> = {
  invoiceDue: "14 days",
  acceptancePeriod: "10 business days",
  defectPeriod: "30 days",
  curePeriod: "15 days",
  cancelNotice: "15 days",
  refundTime: "30 days",
  inactivePeriod: "60 days",
  negotiationPeriod: "30 days",
  confidentialityPeriod: "three years",
  requestTime: "one month",
};

export const missingLegalDetails = Object.values(legalDetails).filter(({ value }) => value === "");
