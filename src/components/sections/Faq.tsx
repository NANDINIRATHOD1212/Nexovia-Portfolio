import { FaqList } from "@/components/sections/FaqList";
import { JsonLd } from "@/components/ui/JsonLd";
import { faqs } from "@/content/faq";
import { faqSchema } from "@/lib/seo";

export function Faq() {
  return (
    <section id="faq" className="band tint">
      <JsonLd data={faqSchema(faqs)} />
      <div className="sticky-column">
        <p className="section-label">FAQ</p>
        <h2>Your questions, answered</h2>
        <p className="lead">
          Don’t see your question?{" "}
          <a
            href="#contact"
            className="font-semibold whitespace-nowrap text-brand underline underline-offset-4"
          >
            Ask us directly
          </a>
          .
        </p>
      </div>
      <FaqList />
    </section>
  );
}
