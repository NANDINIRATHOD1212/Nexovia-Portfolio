"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { ServicesMenu } from "@/components/layout/ServicesMenu";
import { DialogButton } from "@/components/ui/DialogButton";
import { Logo } from "@/components/ui/Logo";
import type { ServiceMenu } from "@/content/services";
import { menu } from "@/content/site";

/** Homepage sections in page order. Sections without a menu item highlight nothing. */
const sections: Record<string, string> = {
  home: "",
  review: "",
  services: "/services",
  industries: "",
  "how-we-work": "/#how-we-work",
  about: "/#about",
  stack: "",
  faq: "/#faq",
  contact: "",
};

export function Header({ menu: services }: { menu: ServiceMenu }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [section, setSection] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 16);
      let current = "";
      for (const [id, href] of Object.entries(sections)) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top < window.innerHeight * 0.4) current = href;
      }
      setSection(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [pathname]);

  const isCurrent = (href: string) =>
    isHome ? section === href : pathname.startsWith(href.replace("/#", "/"));

  return (
    <>
      <header id="site-header" className={scrolled || !isHome ? "is-active" : ""}>
        <Logo />
        <nav aria-label="Main">
          {menu.map(({ label, href }) => (
            <div key={label}>
              <Link
                href={href}
                className={isCurrent(href) ? "is-current" : ""}
                aria-current={isCurrent(href) ? "true" : undefined}
              >
                {label}
              </Link>
              {href === "/services" && <ServicesMenu menu={services} />}
            </div>
          ))}
        </nav>
        <div className="header-actions">
          <a className="btn btn-secondary header-secondary" href="#contact">
            Discuss your project
          </a>
          <DialogButton dialog="review" className="btn btn-primary">
            Get your free review
          </DialogButton>
        </div>
        <button
          type="button"
          id="menu-button"
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          onClick={() => setMenuOpen(true)}
        >
          <Menu className="icon" aria-hidden />
        </button>
      </header>
      <MobileMenu open={menuOpen} services={services} onClose={() => setMenuOpen(false)} />
    </>
  );
}
