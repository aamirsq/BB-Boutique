export type ProductCategoryId =
  | 'shalwar-kameez'
  | 'designer-suits'
  | 'kurtis'
  | 'sarees'
  | 'lehengas'
  | 'dupattas'
  | 'bags';

export type ProductAvailability = 'in-stock' | 'made-to-order' | 'sold-out';

export interface ProductCategory {
  id: ProductCategoryId;
  label: string;
  description: string;
}

export interface Product {
  /** Unique URL-friendly identifier, e.g. "emerald-silk-shalwar-kameez". */
  id: string;
  /** Product title shown on cards and the detail page. */
  name: string;
  /** One of the women's fashion categories listed above. */
  category: ProductCategoryId;
  /** Full editorial description displayed on the product detail page. */
  description: string;
  /** Optional short material/care note shown quietly on the detail page. */
  fabricOrDetail?: string;
  /**
   * Optional price. Leave undefined/empty to show "Contact for price".
   * Example when adding your real price: price: 145, currency: 'USD'
   */
  price?: number;
  currency?: string;
  /** Optional list of sizes (e.g. ['XS', 'S', 'M', 'L', 'Custom']). */
  sizes?: string[];
  /** Optional list of available colors. */
  colors?: string[];
  /**
   * One or more image paths or URLs.
   * For your own photos, place files inside public/images/ and use:
   *   images: ['images/my-dress-front.jpg', 'images/my-dress-detail.jpg']
   * You can also use direct https:// image URLs.
   */
  images: string[];
  /** Optional CSS object-position value to adjust image framing (e.g. 'center top'). */
  imagePosition?: string;
  /** Availability status displayed to shoppers. */
  availability: ProductAvailability;
  /** Set to true to feature this item on the home page. */
  featured?: boolean;
  /** Marks replaceable sample catalog entries. Remove or set to false for real items. */
  isDemo?: boolean;
}

export interface SiteConfig {
  /** Change the boutique name here and it updates everywhere on the site. */
  brandName: string;
  tagline: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroSubheadline: string;
  heroImage: string;
  heroImageAlt: string;
  /**
   * WhatsApp number in international format with digits only (no +, spaces, or dashes).
   * Example: '447700900123' or '15551234567' or '923001234567'.
   * Leave empty ('') while setting up the site — buttons will show an inquiry preview
   * with a copyable message until you enter your real number.
   */
  whatsappNumber: string;
  /** Public Facebook page URL, or leave empty ('') until ready. */
  facebookUrl: string;
  /** Public Instagram profile URL, or leave empty ('') until ready. */
  instagramUrl: string;
  /** Single-line summary displayed under the Contact page. */
  contactInfoLine: string;
  /** Optional boutique email placeholder. */
  emailPlaceholder: string;
  /** Optional city/location line placeholder (replace with your city or studio note). */
  locationNote: string;
  /** Optional response/hours note placeholder (do not invent promises). */
  hoursNote: string;
  /** Toggle the quiet notice reminding visitors that sample catalog items are replaceable demos. */
  showDemoNotice: boolean;
  about: {
    heading: string;
    image: string;
    imageAlt: string;
    paragraphs: string[];
    highlights: Array<{title: string; text: string}>;
  };
  /** Editorial arched lookbook cards shown on the home page (replace images anytime). */
  lookbook: Array<{
    id: string;
    title: string;
    subtitle: string;
    image: string;
    imageAlt: string;
    imagePosition?: string;
    categoryLink: ProductCategoryId;
  }>;
  /** Macro textile / embroidery craftsmanship highlight banner. */
  craftsmanship: {
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
  };
  contact: {
    heading: string;
    intro: string;
    inquiryTopics: string[];
    deliveryPolicyNote: string;
    returnsPolicyNote: string;
  };
}
