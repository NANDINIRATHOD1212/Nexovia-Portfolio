"use client";
import { Field, Honeypot, PrivacyNote, SubmitButton } from "@/components/forms/fields";
import { FormResult } from "@/components/forms/FormResult";
import { useEnquiryForm } from "@/components/forms/useEnquiryForm";

export function ReviewForm() {
  const { errors, status, message, reset, formProps } = useEnquiryForm("review");
  return (
    <>
      <form {...formProps}>
        <div className="form-grid">
          <Field
            kind="review"
            name="link"
            label="Website or app link"
            inputMode="url"
            placeholder="yourwebsite.com or a store link"
            wide
            error={errors.link}
          />
          <Field
            kind="review"
            name="problem"
            label="Biggest problem you’re facing"
            wide
            error={errors.problem}
          >
            {(shared) => (
              <textarea
                name="problem"
                className="min-h-24"
                maxLength={1000}
                required
                placeholder="e.g. The site is slow and people leave at checkout"
                {...shared}
              />
            )}
          </Field>
          <Field kind="review" name="name" label="Full name" autoComplete="name" error={errors.name} />
          <Field
            kind="review"
            name="email"
            label="Where should we send the video?"
            type="email"
            autoComplete="email"
            placeholder="you@company.com"
            error={errors.email}
          />
        </div>
        <Honeypot />
        <SubmitButton sending={status === "sending"}>Request my free review</SubmitButton>
        <PrivacyNote>
          Please submit only a website or app you own or manage. We use these details only for your review.
        </PrivacyNote>
      </form>
      {(status === "sent" || status === "failed") && (
        <FormResult
          sent={status === "sent"}
          title="We have your review request."
          text="A developer will spend about 30 minutes on your website or app and record a short video covering three problems and how to fix them. We will email it to you."
          message={message}
          againLabel="Request another review"
          onReset={reset}
        />
      )}
    </>
  );
}
