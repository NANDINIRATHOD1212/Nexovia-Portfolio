"use client";
import { useEffect, useRef } from "react";
import { useEnquiry } from "@/components/forms/EnquiryContext";
import { Field, Honeypot, PrivacyNote, SubmitButton } from "@/components/forms/fields";
import { FormResult } from "@/components/forms/FormResult";
import { useEnquiryForm } from "@/components/forms/useEnquiryForm";
import { budgets, countryCodes, projectStages, serviceOptions } from "@/content/form-options";
import { industries } from "@/content/industries";

export function EnquiryForm() {
  const { errors, status, values, message, reset, formProps } = useEnquiryForm("project");
  const { pending } = useEnquiry();
  const lastSuggestion = useRef("");
  const { ref } = formProps;

  // Add suggestions from the starter or a service page without replacing the visitor's own words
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

  const select = (name: string, label: string, placeholder: string, options: readonly string[]) => (
    <Field kind="project" name={name} label={label} error={errors[name]}>
      {(shared) => (
        <select name={name} defaultValue="" {...shared}>
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option}>{option}</option>
          ))}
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
            name="company"
            label="Company name (optional)"
            autoComplete="organization"
            placeholder="Your company"
            error={errors.company}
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
          <Field kind="project" name="phone" label="Phone number (optional)" error={errors.phone}>
            {(shared) => (
              <div className="phone-row">
                <select name="countryCode" aria-label="Country code">
                  {countryCodes.map(([country, code]) => (
                    <option key={country} value={code}>
                      {country} {code}
                    </option>
                  ))}
                  <option value="">Other</option>
                </select>
                <input
                  type="tel"
                  name="phone"
                  maxLength={22}
                  autoComplete="tel"
                  inputMode="tel"
                  placeholder="Phone number"
                  {...shared}
                />
              </div>
            )}
          </Field>
          <Field
            kind="project"
            name="industry"
            label="Industry"
            list="industry-options"
            placeholder="e.g. Retail, Healthcare"
            error={errors.industry}
          />
          {select("budget", "Project budget (USD)", "Select a range", budgets)}
          {select("stage", "Project stage", "Select a stage", projectStages)}
          {select("service", "Service required", "Select a service", serviceOptions)}
          <Field kind="project" name="goals" label="Project goals" wide error={errors.goals}>
            {(shared) => (
              <textarea
                name="goals"
                maxLength={2000}
                required
                placeholder="What are you building, who is it for, and what should it change?"
                {...shared}
              />
            )}
          </Field>
        </div>
        <datalist id="industry-options">
          {industries.map(({ name }) => (
            <option key={name} value={name} />
          ))}
        </datalist>
        <Honeypot />
        <SubmitButton sending={status === "sending"}>Submit project enquiry</SubmitButton>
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
