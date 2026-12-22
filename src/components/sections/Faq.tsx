import { FaqList } from "@/components/sections/FaqList";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";

export function Faq() {
  return (
    <section id="faq" className="band tint">
      <div className="sticky-column">
        <h2>Frequently asked questions</h2>
        <p className="lead">Don’t see your question? Send us a message and we’ll answer it personally.</p>
        <WhatsAppLink className="btn btn-secondary">
          <BrandIcon name="whatsapp" className="icon" />
          Ask on WhatsApp
        </WhatsAppLink>
      </div>
      <FaqList />
    </section>
  );
}
