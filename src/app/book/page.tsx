import { Check } from "lucide-react";
import { BookingPanel } from "@/components/forms/BookingPanel";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Meeting",
  description:
    "Book a free first conversation with Nexovia Technologies about your website, app, AI or automation project.",
  path: "/book",
});

const agenda = [
  "What you want to build, fix or automate",
  "Who will use it and what should change",
  "Scope, timeline and budget, discussed openly",
  "A sensible next step, even if that is not us",
];

export default function BookPage() {
  return (
    <>
      <PageHero
        title="Book a meeting"
        intro={<p>A free first conversation about your project. Choose a time that suits you.</p>}
        back={{ href: "/", label: "Home" }}
      />
      <section className="band">
        <div className="panel-page">
          <div>
            <h2 className="mb-5 text-[28px]">What we’ll talk about</h2>
            <ul className="detail-list">
              {agenda.map((item) => (
                <li key={item}>
                  <Check className="icon" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="panel">
            <BookingPanel />
          </div>
        </div>
      </section>
    </>
  );
}
