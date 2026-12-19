// To turn the promo off: set enabled to false. To remove it for good: see the REMOVAL checklist in PromoBar.tsx.
export const REYES_PROMO = {
  enabled: true,
  endDate: "2027-01-06",
};

const madridDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Madrid",
  calendar: "gregory",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

export function isReyesPromoActive(now: Date = new Date()): boolean {
  if (!REYES_PROMO.enabled) return false;

  const dateParts = madridDateFormatter.formatToParts(now);
  const year = dateParts.find(({ type }) => type === "year")?.value;
  const month = dateParts.find(({ type }) => type === "month")?.value;
  const day = dateParts.find(({ type }) => type === "day")?.value;
  const today = `${year}-${month}-${day}`;

  return today <= REYES_PROMO.endDate;
}