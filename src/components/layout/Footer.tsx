import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { PauseMotion } from "@/components/layout/PauseMotion";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { serviceCategories } from "@/content/services";
import { navigation, site } from "@/content/site";

const socialLinks = (["linkedin", "instagram"] as const).filter((name) => site.social[name]);

export function Footer() {
  return (
    <footer className="band">
      <div className="footer-grid">
        <div>
          <Logo />
          <p>
            We help growing businesses win customers, cut manual work and replace tools that no longer fit.
          </p>
          <p>Based in India. Open to clients worldwide.</p>
        </div>
        <div>
          <h3>Quick links</h3>
          <ul>
            {navigation.map(({ label, href }) => (
              <li key={label}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Services</h3>
          <ul>
            {serviceCategories.map(({ id, name }) => (
              <li key={id}>
                <Link href={`/services#${id}`}>{name}</Link>
              </li>
            ))}
            <li>
              <Link href="/services" className="font-semibold">
                All services
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Contact us</h3>
          <ul>
            <li>
              <a href={`mailto:${site.email}`}>
                <Mail className="icon" aria-hidden />
                {site.email}
              </a>
            </li>
            <li>
              <a href={`tel:${site.phone.e164}`}>
                <Phone className="icon" aria-hidden />
                {site.phone.display}
              </a>
            </li>
            <li>
              <WhatsAppLink>
                <BrandIcon name="whatsapp" className="icon" />
                WhatsApp
              </WhatsAppLink>
            </li>
            {socialLinks.map((name) => (
              <li key={name}>
                <a href={site.social[name]} target="_blank" rel="noopener">
                  <BrandIcon name={name} className="icon" />
                  {name === "linkedin" ? "LinkedIn" : "Instagram"}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="footer-tagline" data-reveal>
        Built Around <span>Your Business</span>
      </p>
      <div className="footer-bottom">
        <p>© {new Date().getFullYear()} Nexovia Technologies. All rights reserved.</p>
        <div>
          <Link href="/privacy-policy">Privacy Policy</Link>
          <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
          <PauseMotion />
          <a href="#top">
            Back to top <ArrowUp className="icon" aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
