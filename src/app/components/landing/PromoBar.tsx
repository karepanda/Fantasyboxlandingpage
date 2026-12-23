/*
 * REMOVAL checklist:
 * (1) Delete this file.
 * (2) Delete the <PromoBar /> line and its import in App.tsx.
 * (3) Delete src/app/config/promo.ts.
 * (4) Delete the "promo" namespace in en/es locales, src/i18n/config.ts, and src/i18n/types.ts.
 * (5) Delete the CSS block marked PROMO-BAR START through PROMO-BAR END in fantasybox.css.
 */
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { isReyesPromoActive } from "../../config/promo";
import { FantasyButton } from "./FantasyButton";

const madridDateTimeFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Madrid",
  calendar: "gregory",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hourCycle: "h23",
});

function getNextMadridMidnight(now: Date): number {
  const dateParts = madridDateTimeFormatter.formatToParts(now);
  const year = Number(dateParts.find(({ type }) => type === "year")?.value);
  const month = Number(dateParts.find(({ type }) => type === "month")?.value);
  const day = Number(dateParts.find(({ type }) => type === "day")?.value);
  const nextDate = new Date(Date.UTC(year, month - 1, day + 1));
  let nextMidnight = nextDate.getTime();

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const localParts = madridDateTimeFormatter.formatToParts(new Date(nextMidnight));
    const localTimestamp = Date.UTC(
      Number(localParts.find(({ type }) => type === "year")?.value),
      Number(localParts.find(({ type }) => type === "month")?.value) - 1,
      Number(localParts.find(({ type }) => type === "day")?.value),
      Number(localParts.find(({ type }) => type === "hour")?.value),
      Number(localParts.find(({ type }) => type === "minute")?.value),
      Number(localParts.find(({ type }) => type === "second")?.value),
    );
    const adjustment = nextDate.getTime() - localTimestamp;

    if (adjustment === 0) break;
    nextMidnight += adjustment;
  }

  return nextMidnight;
}

export function PromoBar() {
  const { t } = useTranslation("promo");
  const [isActive, setIsActive] = useState(() => isReyesPromoActive());
  const barRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isActive) return;

    const bar = barRef.current;
    if (!bar) return;

    const root = document.documentElement;
    const updateLayoutVariables = () => {
      root.style.setProperty("--fb-promo-height", `${bar.getBoundingClientRect().height}px`);
    };

    updateLayoutVariables();
    const resizeObserver = new ResizeObserver(updateLayoutVariables);
    resizeObserver.observe(bar);

    return () => {
      resizeObserver.disconnect();
      root.style.removeProperty("--fb-promo-height");
    };
  }, [isActive]);

  useEffect(() => {
    if (!isActive) return;

    let timeoutId: number;
    const checkPromoExpiry = () => {
      if (!isReyesPromoActive()) {
        setIsActive(false);
        return;
      }

      const now = new Date();
      timeoutId = window.setTimeout(checkPromoExpiry, getNextMadridMidnight(now) - now.getTime());
    };

    const now = new Date();
    timeoutId = window.setTimeout(checkPromoExpiry, getNextMadridMidnight(now) - now.getTime());

    return () => window.clearTimeout(timeoutId);
  }, [isActive]);

  const scrollToFinishedProducts = () => {
    const section = document.getElementById("productos-terminados");
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    section?.scrollIntoView({ behavior });
  };

  if (!isActive) return null;

  return (
    <div className="fb-promo-bar" ref={barRef}>
      <p className="fb-promo-bar__text">{t("text")}</p>
      <FantasyButton variant="primary" className="fb-promo-button" onClick={scrollToFinishedProducts}>
        {t("button")}
      </FantasyButton>
    </div>
  );
}