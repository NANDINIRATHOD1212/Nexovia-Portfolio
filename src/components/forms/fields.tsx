import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { enquiryFields, type EnquiryKind } from "@/lib/validation";

type FieldProps = {
  kind: EnquiryKind;
  name: string;
  label: string;
  /** Keeps ids unique when two forms share a page */
  prefix?: string;
  error?: string;
  wide?: boolean;
  children?: (props: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby": string | undefined;
  }) => ReactNode;
} & Omit<ComponentProps<"input">, "children" | "name">;

/** Label, control and error message. Required and length rules come from lib/validation. */
export function Field({ kind, name, label, prefix = kind, error, wide, children, ...input }: FieldProps) {
  const rule = enquiryFields[kind][name];
  const id = `${prefix}-${name}`;
  const errorId = `${id}-error`;
  const shared = { id, "aria-invalid": Boolean(error), "aria-describedby": error ? errorId : undefined };
  return (
    <div className={`field ${wide ? "is-wide" : ""} ${error ? "has-error" : ""}`}>
      <label htmlFor={id}>
        {label}
        {rule.required && (
          <span className="text-brand" aria-hidden>
            {/* A non-breaking space keeps the star beside the last word */}
            {"\u00a0*"}
          </span>
        )}
      </label>
      {children ? (
        children(shared)
      ) : (
        <input type="text" name={name} maxLength={rule.max} required={rule.required} {...input} {...shared} />
      )}
      {error && (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

/** Hidden from people. Automated spam tends to fill it in. */
export function Honeypot() {
  return (
    <div className="honeypot" aria-hidden>
      <label>
        Leave this empty
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}

export function SubmitButton({ sending, children }: { sending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      className={`btn btn-primary submit-button ${sending ? "is-busy" : ""}`}
      aria-disabled={sending}
    >
      <i />
      <span aria-live="polite">{sending ? "Sending…" : children}</span>
      <ArrowRight className="icon" aria-hidden />
    </button>
  );
}

export function PrivacyNote({ children }: { children: ReactNode }) {
  return (
    <p className="note">
      {children} See the{" "}
      <Link href="/privacy-policy" className="underline">
        Privacy Policy
      </Link>
      .
    </p>
  );
}
