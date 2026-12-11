/**
 * Dupal Wood Suppliers — shared data contracts.
 *
 * Every interface here mirrors a structure in src/content/*.json, which is
 * what the Decap CMS (public/admin/config.yml) edits. Keep the three in sync:
 * this file ↔ the JSON ↔ the CMS field definitions.
 */

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: string;
  description: string;
  /** First image is the cover; products support any number of photographs. */
  images: string[];
  /** Price in UGX per piece. `null` renders "Request a Quote". */
  price: number | null;
  currency: string;
  priceUnit: string;
  thickness: string;
  dimensions: string[];
  specifications: Record<string, string>;
  availability: string;
  featured: boolean;
  order: number;
}

export interface Finish {
  name: string;
  hex: string;
  family: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface CurrencyDef {
  code: string;
  label: string;
  /** How many UGX one unit of this currency is worth (1 for UGX itself). */
  ugxPerUnit: number;
}

export interface StatItem {
  value: string;
  label: string;
}

export interface WhyChooseUsItem {
  icon: string;
  title: string;
  text: string;
}

export interface LabelledText {
  title: string;
  text: string;
}

export interface SiteConfig {
  brand: {
    name: string;
    legalName: string;
    tagline: string;
  };
  contact: {
    phoneDisplay: string;
    phoneDigits: string;
    whatsappPrimaryDisplay: string;
    whatsappPrimaryDigits: string;
    whatsappSecondaryDisplay: string;
    whatsappSecondaryDigits: string;
    whatsappInternationalDisplay: string;
    whatsappInternationalDigits: string;
    email: string;
    addressLine: string;
    mapsEmbedQuery: string;
    businessHours: string;
  };
  currencies: CurrencyDef[];
  priceList: {
    lastUpdated: string;
    title: string;
    intro: string;
    orderNote: string;
  };
  home: {
    heroBadge: string;
    heroTitle: string;
    heroCategories: string;
    heroDescription: string;
    heroImage: string;
    showroomImage: string;
    stats: StatItem[];
    whyChooseUs: WhyChooseUsItem[];
    international: {
      title: string;
      text: string;
      bullets: string[];
      image: string;
    };
    quality: {
      title: string;
      text: string;
      points: LabelledText[];
      image: string;
    };
    cta: {
      ctaTitle: string;
      ctaText: string;
    };
  };
  about: {
    title: string;
    intro: string[];
    specializations: LabelledText[];
    values: LabelledText[];
    placeholders: { label: string; text: string }[];
    mainImage: string;
    secondaryImage: string;
  };
  shipping: {
    title: string;
    intro: string;
    steps: LabelledText[];
    checklist: string[];
    note: string;
    image: string;
  };
  social: {
    facebook: string;
    instagram: string;
    x: string;
  };
}
