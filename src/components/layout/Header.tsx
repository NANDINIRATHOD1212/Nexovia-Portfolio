"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { MobileMenu } from "@/components/layout/MobileMenu";
import { DialogButton } from "@/components/ui/DialogButton";
import { Logo } from "@/components/ui/Logo";
import { navigation } from "@/content/site";

/** Homepage sections in page order. An empty value means no menu item is highlighted there. */
const sections: Record<string, string> = {
  home: "/",
  services: "/#services",
  approach: "/#approach",
  why: "",
  industries: "/#industries",
  process: "",
  about: "/#about",
  insights: "/#insights",
  starter: "",
  contact: "#contact",
};

export function Header() {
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
    isHome
      ? section === href
      : section === "#contact"
        ? href === "#contact"
        : href !== "/" && pathname.startsWith(href.replace("/#", "/"));

  return (
    <>
      <header id="site-header" className={scrolled || !isHome ? "is-active" : ""}>
        <Logo />
        <nav aria-label="Main">
          {navigation.map(({ label, href }) => (
            <Link
              key={label}
              href={href}
              className={isCurrent(href) ? "is-current" : ""}
              aria-current={isCurrent(href) ? "true" : undefined}
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <DialogButton dialog="meet" className="btn btn-secondary hide-tablet">
            Book a meeting
          </DialogButton>
          <a className="btn btn-primary" href="#contact">
            Start a project
          </a>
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
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
