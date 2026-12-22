// Shipping amounts provided by the business owner, December 2026.
export type ShippingLanguage = "en" | "es";

export const SHIPPING_AMOUNTS = {
  boxHomeDelivery: 5.92,
  boxPostOffice: 5.8,
  bookmarkOrdinaryLetter: 1.75,
  toteBagOrdinaryLetter: 3.7,
  sleeveOrdinaryLetter: 3.7,
} as const;

export interface ShippingOptionDefinition {
  id: string;
  methodKey: string;
  amount?: number;
  noteKey?: string;
  textKey?: string;
}

export interface ShippingGroupDefinition {
  id: string;
  titleKey: string;
  options: ShippingOptionDefinition[];
}

export const shippingGroups: ShippingGroupDefinition[] = [
  {
    id: "boxes",
    titleKey: "groups.boxes",
    options: [
      {
        id: "boxes-home-delivery",
        methodKey: "methods.homeDelivery",
        amount: SHIPPING_AMOUNTS.boxHomeDelivery,
      },
      {
        id: "boxes-post-office",
        methodKey: "methods.postOffice",
        amount: SHIPPING_AMOUNTS.boxPostOffice,
      },
    ],
  },
  {
    id: "bookmarks",
    titleKey: "groups.bookmarks",
    options: [
      {
        id: "bookmarks-ordinary-letter",
        methodKey: "methods.ordinaryLetter",
        amount: SHIPPING_AMOUNTS.bookmarkOrdinaryLetter,
        noteKey: "notes.customerRisk",
      },
      {
        id: "bookmarks-certified-home-delivery",
        methodKey: "methods.certifiedHomeDelivery",
        amount: SHIPPING_AMOUNTS.boxHomeDelivery,
      },
      {
        id: "bookmarks-certified-post-office",
        methodKey: "methods.certifiedPostOffice",
        amount: SHIPPING_AMOUNTS.boxPostOffice,
      },
      {
        id: "bookmarks-vinted",
        methodKey: "methods.vinted",
        textKey: "notes.vinted",
      },
    ],
  },
  {
    id: "tote-bags",
    titleKey: "groups.toteBags",
    options: [
      {
        id: "tote-bags-ordinary-letter",
        methodKey: "methods.ordinaryLetter",
        amount: SHIPPING_AMOUNTS.toteBagOrdinaryLetter,
        noteKey: "notes.customerRisk",
      },
      {
        id: "tote-bags-certified-home-delivery",
        methodKey: "methods.certifiedHomeDelivery",
        amount: SHIPPING_AMOUNTS.boxHomeDelivery,
      },
      {
        id: "tote-bags-certified-post-office",
        methodKey: "methods.certifiedPostOffice",
        amount: SHIPPING_AMOUNTS.boxPostOffice,
      },
      {
        id: "tote-bags-vinted",
        methodKey: "methods.vinted",
        textKey: "notes.vinted",
      },
    ],
  },
  {
    id: "sleeves",
    titleKey: "groups.sleeves",
    options: [
      {
        id: "sleeves-ordinary-letter",
        methodKey: "methods.ordinaryLetter",
        amount: SHIPPING_AMOUNTS.sleeveOrdinaryLetter,
        noteKey: "notes.customerRisk",
      },
      {
        id: "sleeves-certified-home-delivery",
        methodKey: "methods.certifiedHomeDelivery",
        amount: SHIPPING_AMOUNTS.boxHomeDelivery,
      },
      {
        id: "sleeves-certified-post-office",
        methodKey: "methods.certifiedPostOffice",
        amount: SHIPPING_AMOUNTS.boxPostOffice,
      },
      {
        id: "sleeves-vinted",
        methodKey: "methods.vinted",
        textKey: "notes.vinted",
      },
    ],
  },
];

export function formatShippingPrice(amount: number, language: ShippingLanguage): string {
  const formatted = amount.toFixed(2);
  return language === "es"
    ? `${formatted.replace(".", ",")} €`
    : `${formatted} €`;
}
