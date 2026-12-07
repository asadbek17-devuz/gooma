export type Locale = "uz" | "en";

export type ProductStatus = "faol" | "ishlab";

export type Localized<T> = Record<Locale, T>;

export interface Principle {
  title: string;
  text: string;
}

export type RoadmapKey = "now" | "next" | "future";

export interface RoadmapStage {
  key: RoadmapKey;
  title: string;
  items: string[];
  text?: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
    ogAlt: string;
    keywords: string[];
  };
  nav: {
    home: string;
    about: string;
    products: string;
    path: string;
    contact: string;
    login: string;
    menu: string;
    close: string;
    openMenu: string;
    skipToContent: string;
    theme: string;
    language: string;
  };
  hero: {
    title: string;
    intro: string;
    cta: string;
    secondary: string;
    scroll: string;
  };
  about: {
    index: string;
    label: string;
    title: string;
    manifesto: string[];
    emphasis: string[];
    videoLabel: string;
    soundOn: string;
    soundOff: string;
  };
  principles: {
    index: string;
    label: string;
    title: string;
    intro: string;
    items: Principle[];
  };
  enter: {
    label: string;
    title: string;
    intro: string;
    prompt: string;
    skip: string;
    replay: string;
    next: string;
    previous: string;
    academy: string;
    verify: string;
    verifyHint: string;
    byteUnit: string;
    received: string;
    multi: string;
    root: string;
    sceneNames: [string, string, string, string, string, string, string, string];
    captions: [string, string, string, string, string, string, string, string];
  };
  products: {
    index: string;
    label: string;
    title: string;
    intro: string;
    view: string;
    status: Record<ProductStatus, string>;
  };
  roadmap: {
    index: string;
    label: string;
    title: string;
    intro: string;
    stages: RoadmapStage[];
  };
  contact: {
    title: string;
    intro: string;
    form: {
      name: string;
      contact: string;
      message: string;
      namePlaceholder: string;
      contactPlaceholder: string;
      messagePlaceholder: string;
      submit: string;
      submitting: string;
      note: string;
      honeypot: string;
      errors: {
        name: string;
        contact: string;
        message: string;
        generic: string;
        network: string;
        rate: string;
      };
      successTitle: string;
      successText: string;
      again: string;
    };
    contactsTitle: string;
    steps: {
      title: string;
      items: { title: string; text: string }[];
    };
    labels: {
      phone: string;
      telegram: string;
      instagram: string;
      email: string;
      address: string;
    };
  };
  footer: {
    tagline: string;
    nav: string;
    social: string;
    rights: string;
    made: string;
    backToTop: string;
    ctaTitle: string;
    cta: string;
  };
  productPage: {
    back: string;
    what: string;
    audience: string;
    status: string;
    highlights: string;
    visit: string;
    visitSoon: string;
    soonNote: string;
    indexLabel: string;
  };
  dashboard: {
    title: string;
    text: string;
    back: string;
    status: string;
  };
  notFound: {
    code: string;
    title: string;
    text: string;
    home: string;
  };
  kit: {
    title: string;
    subtitle: string;
    buttons: string;
    links: string;
    icons: string;
    cards: string;
    fields: string;
    badges: string;
    divider: string;
    loading: string;
    disabled: string;
    error: string;
    filled: string;
    placeholder: string;
  };
  common: {
    home: string;
    back: string;
  };
}

export interface Product {
  slug: string;
  name: Localized<string>;
  status: ProductStatus;
  tagline: Localized<string>;
  description: Localized<string>;
  audience: Localized<string>;
  highlights: Localized<string[]>;
  siteUrl: string | null;
  todo?: string;
}

export interface ContactInfo {
  phone: string | null;
  telegram: string | null;
  instagram: string | null;
  email: string | null;
  address: Localized<string> | null;
}
