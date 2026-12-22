"use client";
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { LazyMotion, domAnimation } from "framer-motion";
import { SiteDialog } from "@/components/forms/SiteDialog";

export type DialogName = "meet" | "review";
export type Prefill = { service?: string; stage?: string; goals?: string };

type EnquiryContextValue = {
  openDialog: (name: DialogName) => void;
  /** Values waiting to be added to the enquiry form. The id changes on every request. */
  pending: (Prefill & { id: number }) | null;
  prefill: (values: Prefill) => void;
};

const EnquiryContext = createContext<EnquiryContextValue | null>(null);

export function useEnquiry() {
  const value = useContext(EnquiryContext);
  if (!value) throw new Error("useEnquiry must be used inside EnquiryProvider");
  return value;
}

export function EnquiryProvider({ children }: { children: ReactNode }) {
  const [dialog, setDialog] = useState<DialogName | null>(null);
  const [pending, setPending] = useState<EnquiryContextValue["pending"]>(null);
  const prefill = useCallback(
    (values: Prefill) => setPending((last) => ({ ...values, id: (last?.id ?? 0) + 1 })),
    [],
  );
  const value = useMemo(() => ({ openDialog: setDialog, pending, prefill }), [pending, prefill]);

  return (
    <EnquiryContext value={value}>
      <LazyMotion features={domAnimation} strict>
        {children}
        {dialog && <SiteDialog name={dialog} onClose={() => setDialog(null)} />}
      </LazyMotion>
    </EnquiryContext>
  );
}
