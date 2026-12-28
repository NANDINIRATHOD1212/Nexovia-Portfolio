"use client";
import { useEnquiry } from "@/components/forms/EnquiryContext";

/** Goes to the enquiry form with this service already selected. */
export function ServiceCta({ service }: { service: string }) {
  const { prefill } = useEnquiry();
  return (
    <a className="btn btn-light" href="#contact" onClick={() => prefill({ service })}>
      Discuss your project
    </a>
  );
}
