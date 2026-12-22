"use client";
import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";
import { useEnquiry, type DialogName } from "@/components/forms/EnquiryContext";

const pages: Record<DialogName, string> = { meet: "/book", review: "/free-review" };

type Props = { dialog: DialogName; children: ReactNode; className?: string; onOpen?: () => void };

/** Opens a dialog. It is also a real link, so it works in a new tab or before scripts load. */
export function DialogButton({ dialog, children, className, onOpen }: Props) {
  const { openDialog } = useEnquiry();
  const handleClick = (event: MouseEvent) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    onOpen?.();
    openDialog(dialog);
  };
  return (
    <Link href={pages[dialog]} className={className} onClick={handleClick} prefetch={false}>
      {children}
    </Link>
  );
}
