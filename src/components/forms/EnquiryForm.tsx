"use client";
import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";
import { useEnquiry } from "@/components/forms/EnquiryContext";
import { Field, Honeypot, PrivacyNote, SubmitButton } from "@/components/forms/fields";
import { FormResult } from "@/components/forms/FormResult";
import { useEnquiryForm } from "@/components/forms/useEnquiryForm";
import { budgets, projectStages, serviceOptions } from "@/content/form-options";
import type { ServiceMenu } from "@/content/services";

/** Four required fields up front. Everything else sits under "Add more details". */
export function EnquiryForm({ menu, industryNames }: { menu: ServiceMenu; industryNames: string[] }) {
  const { errors, status, values, message, reset, formProps } = useEnquiryForm("project");
  const { pending } = useEnquiry();
  const lastSuggestion = useRef("");
  const { ref } = formProps;

  // Add suggestions from a service page without replacing the visitor's own words
  useEffect(() => {
    const form = ref.current;
    if (!pending || !form) return;
    const control = (name: string) => form.elements.namedItem(name) as HTMLInputElement;
    if (pending.service) control("service").value = pending.service;
    if (pending.stage) control("stage").value = pending.stage;
    if (pending.goals) {
      const own = control("goals").value.replace(lastSuggestion.current, "").trim();
      control("goals").value = own ? `${own}\n\n${pending.goals}` : pending.goals;
      lastSuggestion.current = pending.goals;
    }
  }, [pending, ref]);

  const select = (
    name: string,
    label: string,
    placeholder: string,
    options: readonly (string | { label: string; options: string[] })[],
    wide = false,
  ) => (
    <Field kind="project" name={name} label={label} wide={wide} error={errors[name]}>
      {(shared) => (
        <select name={name} defaultValue="" required={name === "service"} {...shared}>
          <option value="">{placeholder}</option>
          {options.map((option) =>
            typeof option === "string" ? (
              <option key={option}>{option}</option>
            ) : (
              <optgroup key={option.label} label={option.label}>
                {option.options.map((name) => (
                  <option key={name}>{name}</option>
                ))}
              </optgroup>
            ),
          )}
        </select>
      )}
    </Field>
  );

  return (
    <>
      <form {...formProps}>
        <div className="form-grid">
          <Field
            kind="project"
            name="name"
            label="Full name"
            autoComplete="name"
            placeholder="Your name"
            error={errors.name}
          />
          <Field
            kind="project"
            name="email"
            label="Email address"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            error={errors.email}
          />
          {select("service", "How can we help?", "Choose an option", serviceOptions(menu), true)}
          <Field kind="project" name="goals" label="What would you like to change?" wide error={errors.goals}>
            {(shared) => (
              <textarea
                name="goals"
                maxLength={2000}
                required
                placeholder="What is the problem, who does it affect, and what would a good result look like?"
                {...shared}
              />
            )}
          </Field>
        </div>
        <details className="form-more">
          <summary>
            Add more details (optional)
            <ChevronDown className="icon" aria-hidden />
          </summary>
          <div className="form-grid">
            <Field
              kind="project"
              name="company"
              label="Company"
              autoComplete="organization"
              placeholder="Your company"
              error={errors.company}
            />
            <Field
              kind="project"
              name="phone"
              label="Phone or WhatsApp"
              type="tel"
              maxLength={30}
              autoComplete="tel"
              inputMode="tel"
              placeholder="+91 98765 43210"
              error={errors.phone}
            />
            <Field
              kind="project"
              name="industry"
              label="Industry"
              list="industry-options"
              placeholder="e.g. Retail, Healthcare"
              error={errors.industry}
            />
            {select("budget", "Budget (USD)", "Select a range", budgets)}
            {select("stage", "Project stage", "Select a stage", projectStages)}
          </div>
        </details>
        <datalist id="industry-options">
          {industryNames.map((name) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <Honeypot />
        <SubmitButton sending={status === "sending"}>Send enquiry</SubmitButton>
        <PrivacyNote>* Required. We use these details only to reply to your enquiry.</PrivacyNote>
      </form>
      {(status === "sent" || status === "failed") && (
        <FormResult
          sent={status === "sent"}
          title={`Thanks, ${values.name.split(" ")[0]}. We have your enquiry.`}
          text="We will read it personally and reply by email with questions or a suggested next step."
          message={message}
          againLabel="Send another enquiry"
          onReset={reset}
        />
      )}
    </>
  );
}
