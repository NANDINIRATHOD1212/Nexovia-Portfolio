"use client";
import { useEffect, useRef, useState, type FocusEvent, type FormEvent } from "react";
import {
  formatEnquiry,
  validateEnquiry,
  validateField,
  type EnquiryKind,
  type EnquiryValues,
} from "@/lib/validation";

type Status = "idle" | "sending" | "sent" | "failed";

/** Validation, submission and result state shared by the three forms. */
export function useEnquiryForm(kind: EnquiryKind) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [values, setValues] = useState<EnquiryValues>({});
  const formRef = useRef<HTMLFormElement>(null);
  const openedAt = useRef(0);

  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const setError = (name: string, error: string) =>
    setErrors((current) => {
      const next = { ...current };
      if (error) next[name] = error;
      else delete next[name];
      return next;
    });

  const onBlur = (event: FocusEvent<HTMLFormElement>) => {
    const { name, value } = event.target as unknown as HTMLInputElement;
    if (name && (value.trim() || errors[name])) setError(name, validateField(kind, name, value));
  };

  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const { name, value } = event.target as HTMLInputElement;
    if (errors[name]) setError(name, validateField(kind, name, value));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>;

    const result = validateEnquiry(kind, data);
    setErrors(result.errors);
    if (!result.valid) {
      // The first problem in the order the visitor sees the fields
      const field = Array.from(form.elements).find(
        (element) => (element.getAttribute("name") ?? "") in result.errors,
      ) as HTMLInputElement | undefined;
      // A hidden value, such as the meeting time, is set by the visible choices beside it
      const first =
        field?.type === "hidden"
          ? field.closest(".field")?.querySelector<HTMLElement>("input:not([type=hidden])")
          : field;
      // A field inside a closed "more details" panel cannot take focus until the panel opens
      const panel = first?.closest("details");
      if (panel) panel.open = true;
      first?.focus();
      return;
    }

    setValues(result.values);
    setStatus("sending");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.values,
          kind,
          website: data.website,
          elapsed: Date.now() - openedAt.current,
        }),
        // Longer than the server waits for the email service, so a dropped connection still ends in a clear result
        signal: AbortSignal.timeout(20_000),
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  };

  const reset = (clear: boolean) => {
    if (clear) formRef.current?.reset();
    setErrors({});
    setStatus("idle");
  };

  return {
    errors,
    status,
    values,
    reset,
    message: formatEnquiry(kind, values),
    formProps: {
      ref: formRef,
      onSubmit,
      onBlur,
      onInput,
      noValidate: true,
      hidden: status === "sent" || status === "failed",
    },
  };
}
