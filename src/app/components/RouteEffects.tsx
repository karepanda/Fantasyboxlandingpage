import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigationType } from "react-router";

const PAGE_TITLE_KEYS: Record<string, string> = {
  "/productos": "nav.products",
  "/como-funciona": "nav.howItWorks",
};

// Per-route document title, scroll position and focus. Must render before AnalyticsConsentBanner.
export function RouteEffects() {
  const { t, i18n } = useTranslation("common");
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();
  const initialKey = useRef(key);

  useEffect(() => {
    const titleKey = PAGE_TITLE_KEYS[pathname];
    document.title = titleKey ? `${t(titleKey)} · FantasyBox` : "FantasyBox";
  }, [pathname, t, i18n.language]);

  useEffect(() => {
    const target = hash ? document.getElementById(hash.slice(1)) : null;

    if (target) {
      target.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }

    // Keyboard and screen reader users start at the new content; the first load keeps the browser default.
    if (key === initialKey.current) return;
    const focusTarget = target ?? document.querySelector<HTMLElement>("main h1");
    focusTarget?.setAttribute("tabindex", "-1");
    focusTarget?.focus({ preventScroll: true });
  }, [key, hash, navigationType]);

  return null;
}
