import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigationType } from "react-router";

const PAGE_TITLE_KEYS: Record<string, string> = {
  "/productos": "nav.products",
  "/como-funciona": "nav.howItWorks",
};

// Per-route document title and scroll position. Must render before AnalyticsConsentBanner.
export function RouteEffects() {
  const { t, i18n } = useTranslation("common");
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  useEffect(() => {
    const titleKey = PAGE_TITLE_KEYS[pathname];
    document.title = titleKey ? `${t(titleKey)} · FantasyBox` : "FantasyBox";
  }, [pathname, t, i18n.language]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (navigationType !== "POP") {
      window.scrollTo(0, 0);
    }
  }, [key, hash, navigationType]);

  return null;
}
