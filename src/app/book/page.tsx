import { Check } from "lucide-react";
import { BookingPanel } from "@/components/forms/BookingPanel";
import { PageHero } from "@/components/ui/PageHero";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Book a Meeting",
  description:
    "Book a free first conversation with Nexovia Technologies about what is slowing your business down and how to fix it.",
  path: "/book",
});

const agenda = [
  "What is slowing your business down",
  "Who it affects and what a good result looks like",
  "Possible solutions, timeline and budget, discussed openly",
  "A sensible next step, even if that is not us",
];

export default function BookPage() {
  return (
    <>
      <PageHero
        label="BOOK A MEETING"
        title="Let’s talk about your business"
        intro={
          <p>
            A free first conversation about what you want to improve. No technical knowledge or preparation
            needed. Choose a time that suits you.
          </p>
        }
        back={{ href: "/", label: "Home" }}
      />
      <section className="band">
        <div className="panel-page">
          <div className="panel-intro">
            <h2>What we’ll talk about</h2>
            <ul className="detail-list">
              {agenda.map((item) => (
                <li key={item}>
                  <Check className="icon" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="note">
              Prefer to write first? <a href="#contact">Send us a message</a> instead.
            </p>
          </div>
          <div className="panel">
            <h2 className="panel-title">Choose a time</h2>
            <BookingPanel />
          </div>
        </div>
      </section>
    </>
  );
}
