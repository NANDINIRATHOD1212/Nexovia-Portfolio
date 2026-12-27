import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

type Props = {
  title: string;
  /** Short line above the title, such as the service name */
  label?: string;
  intro?: ReactNode;
  back: { href: string; label: string };
  children?: ReactNode;
  aside?: ReactNode;
};

export function PageHero({ title, label, intro, back, children, aside }: Props) {
  return (
    <section className={`band page-hero ${aside ? "" : "is-compact"}`}>
      <Link className="back-link" href={back.href}>
        <ArrowLeft className="icon" aria-hidden />
        {back.label}
      </Link>
      <div>
        <div>
          {label && <p className="section-label">{label}</p>}
          <h1>{title}</h1>
          {intro}
          {children}
        </div>
        {aside}
      </div>
    </section>
  );
}
