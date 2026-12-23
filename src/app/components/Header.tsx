import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link, NavLink, useLocation } from "react-router";
import logo from "../../imports/fb-logo.webp";
import { LanguageSwitcher } from "./LanguageSwitcher";

const LINKS = [
  { to: "/productos", labelKey: "nav.products" },
  { to: "/como-funciona", labelKey: "nav.howItWorks" },
];

export function Header() {
  const { t } = useTranslation("common");
  const { key } = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setIsOpen(false), [key]);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <header className="fb-site-header bg-white/80 backdrop-blur-sm border-b border-gray-200">
      <div className="fb-header-content">
        <button
          ref={toggleRef}
          type="button"
          className="fb-nav-toggle"
          aria-expanded={isOpen}
          aria-controls="fb-main-nav"
          aria-label={t("nav.menu")}
          onClick={() => setIsOpen((open) => !open)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <Link to="/" aria-label={t("nav.home")}>
          <img src={logo} width={375} height={375} alt="FantasyBox logo" className="h-12 w-auto md:h-14" />
        </Link>

        <nav id="fb-main-nav" aria-label={t("nav.menu")} className={`fb-nav${isOpen ? " fb-nav-open" : ""}`}>
          {LINKS.map((link) => (
            <NavLink key={link.to} to={link.to} className="fb-nav-link">
              {t(link.labelKey)}
            </NavLink>
          ))}
        </nav>

        <LanguageSwitcher />
      </div>
    </header>
  );
}
