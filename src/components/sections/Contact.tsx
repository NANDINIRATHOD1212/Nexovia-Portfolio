import { Mail, Phone } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { DialogButton } from "@/components/ui/DialogButton";
import { Tick } from "@/components/ui/Tick";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { industryNames } from "@/content/industries";
import { serviceMenu } from "@/content/services";
import { site } from "@/content/site";

const points = [
  "Every enquiry read personally",
  "Free first consultation",
  "NDA available on request",
  "No obligation to hire us",
];

/** The form comes straight after the introduction, so on phones it is not pushed below the other options. */
export function Contact() {
  return (
    <section id="contact" className="band">
      <div className="contact-card">
        <div className="contact-intro">
          <p className="section-label">CONTACT US</p>
          <h2>Tell us what’s slowing you down</h2>
          <p>A rough description is enough. We’ll reply by email with questions or a sensible next step.</p>
          <ul className="contact-points">
            {points.map((text) => (
              <li key={text}>
                <Tick />
                {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="contact-form">
          <EnquiryForm menu={serviceMenu} industryNames={industryNames} />
        </div>
        <div className="contact-direct">
          <h3>Prefer to talk?</h3>
          <div className="contact-buttons">
            <DialogButton dialog="meet" className="btn btn-light">
              Book a meeting
            </DialogButton>
            <WhatsAppLink className="btn btn-ghost">
              <BrandIcon name="whatsapp" className="icon" />
              WhatsApp
            </WhatsAppLink>
          </div>
          <a className="contact-link" href={`mailto:${site.email}`}>
            <Mail className="icon" aria-hidden />
            {site.email}
          </a>
          <a className="contact-link" href={`tel:${site.phone.e164}`}>
            <Phone className="icon" aria-hidden />
            {site.phone.display}
          </a>
        </div>
      </div>
    </section>
  );
}
