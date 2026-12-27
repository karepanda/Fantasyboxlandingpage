

import classicBox768 from "../../imports/classic-rosa-768.webp";
import cozyBox768 from "../../imports/cozy-purple-768.webp";
import winterBookmarks768 from "../../imports/set-winter-768.webp";
import halloweenBookmarks768 from "../../imports/set-halloween-768.webp";
import autumnBookmarks768 from "../../imports/set-autunm-768.webp";
import bookSleeve768 from "../../imports/bookSleeve-768.webp";
import sleeveBlackWhite768 from "../../imports/fundas Pequenas VMB-BGN-768.webp";
import sleeveRedWhite768 from "../../imports/bookSleeve roja-768.webp";
import coverPinkBrown768 from "../../imports/funda-pinkAndBrown-768.webp";
import sleeveKindle768 from "../../imports/funda kindle VMB-768.webp";
import tote1Image from "../../imports/tote1-768.jpg";
import tote2Image from "../../imports/tote2-480.jpg";
import tote3Image from "../../imports/tote3-480.jpg";
import tote4Image from "../../imports/tote4-480.jpg";
import tote5Image from "../../imports/tote5-480.jpg";
import tote6Image from "../../imports/tote6-480.jpg";
import type { AnalyticsProductId } from "@/lib/analytics.ts";

export interface ProductImage {
  src: string;
  width: number;
  height: number;
}

function createProductImage(
  src: string,
  width: number,
  height: number,
): ProductImage {
  return {
    src,
    width,
    height,
  };
}

const classicBoxImage = createProductImage(
  classicBox768,
  768,
  1024,
);
const cozyBoxImage = createProductImage(
  cozyBox768,
  768,
  1024,
);
const winterBookmarksImage = createProductImage(
  winterBookmarks768,
  768,
  1024,
);
const halloweenBookmarksImage = createProductImage(
  halloweenBookmarks768,
  768,
  1024,
);
const autumnBookmarksImage = createProductImage(
  autumnBookmarks768,
  768,
  1024,
);
const bookSleeveImage = createProductImage(
  bookSleeve768,
  768,
  576,
);
const sleeveBlackWhiteImage = createProductImage(
  sleeveBlackWhite768,
  768,
  1024,
);
const sleeveRedWhiteImage = createProductImage(
  sleeveRedWhite768,
  768,
  1024,
);
const coverPinkBrownImage = createProductImage(
  coverPinkBrown768,
  768,
  1024,
);
const sleeveKindleImage = createProductImage(
  sleeveKindle768,
  768,
  1024,
);

export interface GalleryItem<Value extends string = string> {
  value: Value;
  labelKey: string; // Key in the requestForm namespace
  image: ProductImage;
}

export type BookmarkCollection = GalleryItem<"winter" | "halloween" | "autumn">;

export type BookmarkCollectionValue = BookmarkCollection["value"];

export const BOOKMARK_COLLECTIONS: BookmarkCollection[] = [
  {
    value: "winter",
    labelKey: "fields.collection.winter",
    image: winterBookmarksImage,
  },
  {
    value: "halloween",
    labelKey: "fields.collection.halloween",
    image: halloweenBookmarksImage,
  },
  {
    value: "autumn",
    labelKey: "fields.collection.autumn",
    image: autumnBookmarksImage,
  },
];

// Each value is sent to Google Apps Script: do not change it.
export const TOTE_DESIGN_OPTIONS: GalleryItem[] = [
  {
    value: "Tote 1 - En este momento prefiero estar leyendo",
    labelKey: "fields.toteDesign.one",
    image: createProductImage(tote1Image, 768, 960),
  },
  {
    value: "Tote 2 - Me gustan mas los libros que las personas",
    labelKey: "fields.toteDesign.two",
    image: createProductImage(tote2Image, 480, 600),
  },
  {
    value: "Tote 3 - Un libro al dia mantiene la realidad alejada",
    labelKey: "fields.toteDesign.three",
    image: createProductImage(tote3Image, 480, 600),
  },
  {
    value: "Tote 4 - Traigo un libro en caso de que me aburra",
    labelKey: "fields.toteDesign.four",
    image: createProductImage(tote4Image, 480, 600),
  },
  {
    value: "Tote 5 - Mi unica terapia es leer",
    labelKey: "fields.toteDesign.five",
    image: createProductImage(tote5Image, 480, 600),
  },
  {
    value: "Tote 6 - Es un 10/10 pero desaparece cuando cierro el libro",
    labelKey: "fields.toteDesign.six",
    image: createProductImage(tote6Image, 480, 526),
  },
];

export interface ProductContentItem {
  icon: string;
  title: string;
  description: string;
  details?: string[];
}

export interface ProductContents {
  title: string;
  items: ProductContentItem[];
  importantTitle: string;
  importantText: string[];
}

export interface Product {
  analyticsId: AnalyticsProductId;
  name: string;
  productType?: string;
  desc: string;
  highlight?: string;
  price?: string;
  originalPrice?: string;
  includes: string[];
  img: ProductImage;
  gallery?: GalleryItem[];
  footerNote?: string;
  buttonText?: string;
  contents?: ProductContents;
}

const importantPurchaseInformation = {
  importantTitle: "contentDialog.important.title",
  importantText: [
    "contentDialog.important.notIncluded",
    "contentDialog.important.pricing",
  ],
};

export const products: Product[] = [
  {
    analyticsId: "classic_box",
    name: "classicBox.name",
    desc: "classicBox.desc",
    highlight: "chooseBook",
    price: "classicBox.price",
    includes: [
      "contentDialog.classic.items.sleeve.title",
      "contentDialog.classic.items.bookmark.title",
      "contentDialog.classic.items.annotationKit.title",
      "contentDialog.classic.items.cornerProtectors.title",
      "contentDialog.classic.items.stickers.title",
      "contentDialog.classic.items.specialGifts.title",
    ],
    img: classicBoxImage,
    footerNote: "footerNote",
    buttonText: "buttonText",
    contents: {
      title: "contentDialog.classic.title",
      items: [
        {
          icon: "🧶",
          title: "contentDialog.classic.items.sleeve.title",
          description: "contentDialog.classic.items.sleeve.description",
        },
        {
          icon: "🔖",
          title: "contentDialog.classic.items.bookmark.title",
          description: "contentDialog.classic.items.bookmark.description",
        },
        {
          icon: "📝",
          title: "contentDialog.classic.items.annotationKit.title",
          description: "contentDialog.classic.items.annotationKit.description",
          details: [
            "contentDialog.classic.items.annotationKit.details.highlighter",
            "contentDialog.classic.items.annotationKit.details.transparentNotes",
            "contentDialog.classic.items.annotationKit.details.indexFlags",
            "contentDialog.classic.items.annotationKit.details.gelPen",
            "contentDialog.classic.items.annotationKit.details.coloredPencil",
          ],
        },
        {
          icon: "⭐",
          title: "contentDialog.classic.items.cornerProtectors.title",
          description: "contentDialog.classic.items.cornerProtectors.description",
        },
        {
          icon: "🎀",
          title: "contentDialog.classic.items.stickers.title",
          description: "contentDialog.classic.items.stickers.description",
        },
        {
          icon: "💌",
          title: "contentDialog.classic.items.specialGifts.title",
          description: "contentDialog.classic.items.specialGifts.description",
        },
      ],
      ...importantPurchaseInformation,
    },
  },
  {
    analyticsId: "cozy_box",
    name: "cozyBox.name",
    desc: "cozyBox.desc",
    highlight: "chooseBook",
    price: "cozyBox.price",
    includes: [
      "cozyBox.includes.everything",
      "contentDialog.cozy.items.candle.title",
      "contentDialog.cozy.items.readingJournal.title",
      "contentDialog.cozy.items.specialGifts.title",
    ],
    img: cozyBoxImage,
    footerNote: "footerNote",
    buttonText: "buttonText",
    contents: {
      title: "contentDialog.cozy.title",
      items: [
        {
          icon: "🧶",
          title: "contentDialog.cozy.items.classicContents.title",
          description: "contentDialog.cozy.items.classicContents.description",
          details: [
            "contentDialog.classic.items.sleeve.title",
            "contentDialog.classic.items.bookmark.title",
            "contentDialog.classic.items.annotationKit.details.highlighter",
            "contentDialog.classic.items.annotationKit.details.transparentNotes",
            "contentDialog.classic.items.annotationKit.details.indexFlags",
            "contentDialog.classic.items.annotationKit.details.gelPen",
            "contentDialog.classic.items.annotationKit.details.coloredPencil",
            "contentDialog.classic.items.cornerProtectors.title",
            "contentDialog.classic.items.stickers.title",
          ],
        },
        {
          icon: "🕯️",
          title: "contentDialog.cozy.items.candle.title",
          description: "contentDialog.cozy.items.candle.description",
        },
        {
          icon: "📖",
          title: "contentDialog.cozy.items.readingJournal.title",
          description: "contentDialog.cozy.items.readingJournal.description",
        },
        {
          icon: "💌",
          title: "contentDialog.cozy.items.specialGifts.title",
          description: "contentDialog.cozy.items.specialGifts.description",
        },
      ],
      ...importantPurchaseInformation,
    },
  },
  {
    analyticsId: "bookmarks",
    name: "bookmarks.name",
    // Keep the Google Apps Script routing value independent of the display title.
    productType: "BookMarks",
    desc: "bookmarks.desc",
    highlight: "bookmarks.highlight",
    price: "bookmarks.price",
    includes: [
      "bookmarks.includes.collection",
      "bookmarks.includes.styles",
      "bookmarks.includes.packaging",
    ],
    img: winterBookmarksImage,
    gallery: BOOKMARK_COLLECTIONS,
    footerNote: "bookmarks.footerNote",
    buttonText: "bookmarks.buttonText",
  },
  {
    analyticsId: "tote_bags",
    name: "toteBags.name",
    productType: "Tote Bags",
    desc: "toteBags.desc",
    price: "toteBags.salePrice",
    originalPrice: "toteBags.originalPrice",
    includes: [
      "toteBags.includes.size",
      "toteBags.includes.fastening",
      "toteBags.includes.purpose",
    ],
    img: TOTE_DESIGN_OPTIONS[0].image,
    gallery: TOTE_DESIGN_OPTIONS,
    footerNote: "toteBags.footerNote",
    buttonText: "toteBags.buttonText",
  },
  {
    analyticsId: "knitted_sleeve",
    name: "sleeve.name",
    desc: "sleeve.desc",
    price: "sleeve.price",
    includes: [
      "sleeve.includes.fit",
      "sleeve.includes.material",
      "sleeve.includes.colors",
    ],
    img: bookSleeveImage,
    footerNote: "sleeve.footerNote",
    buttonText: "sleeve.buttonText",
  },
];

export interface FinishedProduct {
  analyticsId: AnalyticsProductId;
  name: string;
  productType: string;
  price: string;
  colorName: string;
  colorValue: string;
  note?: string;
  img: ProductImage;
}

export const finishedProducts: FinishedProduct[] = [
  {
    analyticsId: "black_white_sleeve",
    name: "finishedProducts.BlackAndWhite.name",
    productType: "finishedProducts.BlackAndWhite.productType",
    price: "finishedProducts.BlackAndWhite.price",
    colorName: "finishedProducts.BlackAndWhite.colorName",
    colorValue: "#7D7D7D",
    img: sleeveBlackWhiteImage,
  },
  {
    analyticsId: "red_white_sleeve",
    name: "finishedProducts.sleeveRedWhite.name",
    productType: "finishedProducts.sleeveRedWhite.productType",
    price: "finishedProducts.sleeveRedWhite.price",
    colorName: "finishedProducts.sleeveRedWhite.colorName",
    colorValue: "#4F6F52",
    img: sleeveRedWhiteImage,
  },
  {
    analyticsId: "pink_brown_cover",
    name: "finishedProducts.PinkBrownCover.name",
    productType: "finishedProducts.PinkBrownCover.productType",
    price: "finishedProducts.PinkBrownCover.price",
    colorName: "finishedProducts.PinkBrownCover.colorName",
    colorValue: "#F4B6C8",
    note: "finishedProducts.PinkBrownCover.note",
    img: coverPinkBrownImage,
  },
  {
    analyticsId: "kindle_vmb_sleeve",
    name: "finishedProducts.kindleVmb.name",
    productType: "finishedProducts.kindleVmb.productType",
    price: "finishedProducts.kindleVmb.price",
    colorName: "finishedProducts.kindleVmb.colorName",
    colorValue: "#7D6A9B",
    img: sleeveKindleImage,
  },
];
