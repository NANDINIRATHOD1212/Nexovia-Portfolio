import { Check, Clock, Lock, Mail, Phone, Search } from "lucide-react";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { DialogButton } from "@/components/ui/DialogButton";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="band">
      <div className="contact-card">
        <div className="contact-intro">
          <h2>Let’s build your next digital product.</h2>
          <p>
            Tell us what you need, even if the details aren’t clear yet. We’ll read your enquiry, reply by
            email and suggest a time to talk if we can help.
          </p>
          <ul className="contact-points">
            <li>
              <Search className="icon" aria-hidden />
              Every enquiry read personally
            </li>
            <li>
              <Lock className="icon" aria-hidden />
              NDA available on request
            </li>
            <li>
              <Clock className="icon" aria-hidden />
              Free initial consultation
            </li>
          </ul>
          <div className="contact-gains">
            <h3>WHAT YOU’LL GAIN FROM THE CONSULTATION</h3>
            <ul>
              <li>
                <Check className="icon" aria-hidden />A clearer view of your business and technical needs.
              </li>
              <li>
                <Check className="icon" aria-hidden />
                An assessment based on your own requirements.
              </li>
              <li>
                <Check className="icon" aria-hidden />
                An open discussion of scope, timelines and pricing.
              </li>
              <li>
                <Check className="icon" aria-hidden />
                Practical recommendations you can act on.
              </li>
            </ul>
          </div>
          <div className="contact-direct">
            <div className="button-row">
              <WhatsAppLink className="btn btn-light">
                <BrandIcon name="whatsapp" className="icon" />
                Chat on WhatsApp
              </WhatsAppLink>
              <DialogButton dialog="meet" className="btn btn-ghost">
                Book a meeting
              </DialogButton>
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
        <EnquiryForm />
      </div>
    </section>
  );
}
