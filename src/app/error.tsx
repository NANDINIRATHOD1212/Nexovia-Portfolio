"use client";
import { PageHero } from "@/components/ui/PageHero";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <PageHero
      title="Something went wrong"
      intro={<p>Please try again. If it keeps happening, message us on WhatsApp.</p>}
      back={{ href: "/", label: "Home" }}
    >
      <button type="button" className="btn btn-light" onClick={reset}>
        Try again
      </button>
    </PageHero>
  );
}
