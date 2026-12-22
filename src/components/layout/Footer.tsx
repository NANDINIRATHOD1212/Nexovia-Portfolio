import Link from "next/link";
import { ArrowUp, Mail, Phone } from "lucide-react";
import { PauseMotion } from "@/components/layout/PauseMotion";
import { BrandIcon } from "@/components/ui/BrandIcon";
import { Logo } from "@/components/ui/Logo";
import { OrbitCanvas } from "@/components/ui/OrbitCanvas";
import { WhatsAppLink } from "@/components/ui/WhatsAppLink";
import { services } from "@/content/services";
import { navigation, site } from "@/content/site";

const footerLinks = navigation.filter(({ label }) => label !== "Industries");
const socialLinks = (["linkedin", "instagram"] as const).filter((name) => site.social[name]);

export function Footer() {
  return (
    <footer className="band">
      <OrbitCanvas variant="footer" />
      <div className="footer-grid">
        <div>
          <Logo />
          <p>
            A remote-first software company building AI solutions, websites, mobile apps and custom software
            for startups and growing businesses.
          </p>
          <div className="availability">
            <i></i>Remote-first. Open to clients worldwide.
          </div>
        </div>
        <div>
          <h3>Quick links</h3>
          <ul>
            {footerLinks.map(({ label, href }) => (
              <li key={label}>
                <Link href={href}>{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Our services</h3>
          <ul>
            {services.map(({ slug, title }) => (
              <li key={slug}>
                <Link href={`/services/${slug}`}>{title}</Link>
              </li>
            ))}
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
        Engineering <span>Without Borders.</span>
      </p>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Nexovia Technologies. All rights reserved.</span>
        <Link href="/privacy-policy">Privacy Policy</Link>
        <Link href="/terms-and-conditions">Terms &amp; Conditions</Link>
        <PauseMotion />
        <a className="to-top" href="#top" aria-label="Back to top">
          <ArrowUp className="icon" aria-hidden />
        </a>
      </div>
    </footer>
  );
}
