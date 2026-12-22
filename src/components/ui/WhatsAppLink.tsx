import type { ReactNode } from "react";
import { whatsappLink } from "@/lib/whatsapp";

type Props = { children: ReactNode; className?: string; message?: string; id?: string; label?: string };

export function WhatsAppLink({ children, className, message, id, label }: Props) {
  return (
    <a
      id={id}
      className={className}
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener"
      aria-label={label}
    >
      {children}
    </a>
  );
}
