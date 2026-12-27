import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <PageHero
      title="We can’t find that page"
      intro={<p>The link may be old, or the address may have a typing mistake.</p>}
      back={{ href: "/", label: "Home" }}
    >
      <div className="button-row">
        <Link className="btn btn-light" href="/">
          Go to the homepage
        </Link>
        <Link className="btn btn-ghost" href="/services">
          See how we can help
        </Link>
      </div>
    </PageHero>
  );
}
