
// Type-safe namespace declarations

export interface CommonTranslations {
  nav: {
    home: string;
    menu: string;
    products: string;
    howItWorks: string;
  };
  notFound: {
    title: string;
    back: string;
  };
  language: string;
  buttonExplore: string;
  buttonRequest: string;
  buttonLearnMore: string;
  ctaRequestBox: string;
  ctaRequestSet: string;
  ctaRequestSleeve: string;
  footerNote: string;
}

export interface HeroTranslations {
  title: string;
  subtitle: string;
  description: string;
  cta: string;
  imageAlt: string;
}

export interface ProductsTranslations {
  title: string;
  chooseBook: string;
  buttonText: string;
  viewImage: string;
  previousImage: string;
  nextImage: string;
  includesLabel: string;
  footerNote: string;
  classicBox: {
    name: string;
    desc: string;
    price: string;
    includes: {
      book: string;
      bookmark: string;
      indexFlags: string;
      stickyNotes: string;
      pen: string;
      bookSleeve: string;
    };
  };
  cozyBox: {
    name: string;
    desc: string;
    price: string;
    includes: {
      everything: string;
      candle: string;
      journal: string;
      stationery: string;
    };
  };
  bookmarks: {
    buttonText: string;
    name: string;
    desc: string;
    highlight: string;
    price: string;
    footerNote: string;
    includes: {
      collection: string;
      styles: string;
      packaging: string;
    };
  };
  sleeve: {
    buttonText: string;
    name: string;
    desc: string;
    price: string;
    footerNote: string;
    includes: {
      fit: string;
      material: string;
      colors: string;
    };
  };
  toteBags: {
    buttonText: string;
    name: string;
    desc: string;
    originalPrice: string;
    salePrice: string;
    footerNote: string;
    includes: {
      size: string;
      fastening: string;
      purpose: string;
    };
  };
  contentDialog: {
    trigger: string;
    close: string;
    description: string;
    important: {
      title: string;
      notIncluded: string;
      pricing: string;
    };
    classic: {
      title: string;
      items: {
        sleeve: ContentItemTranslations;
        bookmark: ContentItemTranslations;
        annotationKit: ContentItemTranslations & {
          details: {
            highlighter: string;
            transparentNotes: string;
            indexFlags: string;
            gelPen: string;
            coloredPencil: string;
          };
        };
        cornerProtectors: ContentItemTranslations;
        stickers: ContentItemTranslations;
        specialGifts: ContentItemTranslations;
      };
    };
    cozy: {
      title: string;
      items: {
        classicContents: ContentItemTranslations;
        candle: ContentItemTranslations;
        readingJournal: ContentItemTranslations;
        specialGifts: ContentItemTranslations;
      };
    };
  };
}

interface ContentItemTranslations {
  title: string;
  description: string;
}


export interface AestheticTranslations {
  title: string;
  subtitle: string;
  finishedProducts: {
    orderButton: string;
    BlackAndWhite: {
      name: string;
      productType: string;
      price: string;
      colorName: string;
    };
    sleeveRedWhite: {
      name: string;
      productType: string;
      price: string;
      colorName: string;
    };
    PinkGreenCover: {
      name: string;
      productType: string;
      price: string;
      colorName: string;
    };
    kindleVmb: {
      name: string;
      productType: string;
      price: string;
      colorName: string;
    };
  };
}

export interface HowItWorksTranslations {
  title: string;
  steps: {
    one: {
      title: string;
      desc: string;
    };
    two: {
      title: string;
      desc: string;
    };
    three: {
      title: string;
      desc: string;
    };
    four: {
      title: string;
      desc: string;
    }
  };
}

export interface WhatsInsideTranslations {
  title: string;
  subtitle: string;
  items: {
    book: string;
    bookmark: string;
    flags: string;
    notes: string;
    pen: string;
    bookSleeve: string;
    extras: string;
    packaging: string;
  };
}

export interface EmotionalTranslations {
  title: string;
  tagline: string;
  description: string;
  waiting: string;
}

export interface FaqTranslations {
  title: string;
  questions: {
    one: {
      q: string;
      a: string;
    };
    two: {
      q: string;
      a: string;
    };
    three: {
      q: string;
      a: string;
    };
    four: {
      q: string;
      a: string;
    };
  };
}

export interface CtaTranslations {
  title: string;
  subtitle: string;
  buttonText: string;
}

export interface FooterTranslations {
  copyright: string;
  tagline: string;
  privacyTitle: string;
  privacyText: string;
}

export interface RequestFormTranslations {
  dataUse: {
    title: string;
    purpose: string;
    legalBasis: string;
    retention: string;
    recipients: string;
    rights: string;
  };
  success: {
    title: string;
    message: string;
    close: string;
  };
  header: {
    title: string;
    closeAriaLabel: string;
  };
  sections: {
    shipmentDetails: string;
    bookSelection: string;
    readerType: string;
    chooseColor: string;
    chooseCollection: string;
    chooseToteDesign: string;
    doubtsOrComments: string;
  };
  fields: {
    fullName: {
      label: string;
      placeholder: string;
      required: string;
    };
    email: {
      label: string;
      placeholder: string;
      required: string;
      invalid: string;
    };
    shippingAddress: {
      label: string;
      placeholder: string;
      required: string;
    };
    city: {
      label: string;
      placeholder: string;
      required: string;
    };
    zipCode: {
      label: string;
      placeholder: string;
      required: string;
    };
    phoneNumber: {
      label: string;
      placeholder: string;
      required: string;
    };
    bookTitle: {
      label: string;
      placeholder: string;
      required: string;
    };
    readerType: {
      required: string;
      physical: string;
      electronic: string;
    };
    readerModel: {
      label: string;
      placeholder: string;
      required: string;
    };
    selectedColor: {
      required: string;
    };
    collection: {
      winter: string;
      halloween: string;
      autumn: string;
      required: string;
    };
    toteDesign: {
      one: string;
      two: string;
      three: string;
      four: string;
      five: string;
      six: string;
      required: string;
    };
    doubts: {
      placeholder: string;
    };
  };
  errors: {
    submit: string;
  };
  actions: {
    sending: string;
    submit: string;
  };
}

export interface PrivacyTranslations {
  title: string;
  description: string;
  reject: string;
  accept: string;
}

export interface PromoTranslations {
  text: string;
  button: string;
}

export interface ShippingTranslations {
  title: string;
  groups: {
    boxes: string;
    bookmarks: string;
    toteBags: string;
    sleeves: string;
  };
  methods: {
    homeDelivery: string;
    postOffice: string;
    ordinaryLetter: string;
    certifiedHomeDelivery: string;
    certifiedPostOffice: string;
    vinted: string;
  };
  notes: {
    customerRisk: string;
    vinted: string;
  };
  notices: {
    approximate: string;
    mainland: string;
    notIncluded: string;
  };
}

export interface Resources {
  common: CommonTranslations;
  hero: HeroTranslations;
  products: ProductsTranslations;
  aesthetic: AestheticTranslations;
  howItWorks: HowItWorksTranslations;
  whatsInside: WhatsInsideTranslations;
  emotional: EmotionalTranslations;
  faq: FaqTranslations;
  cta: CtaTranslations;
  footer: FooterTranslations;
  requestForm: RequestFormTranslations;
  privacy: PrivacyTranslations;
  promo: PromoTranslations;
  shipping: ShippingTranslations;
}

// Declare module to enable type-safe useTranslation hook
//declare module 'i18next' {
  //interface i18n {
    //t(key: string, defaultValue?: string, options?: any): string;
  //}
//}
