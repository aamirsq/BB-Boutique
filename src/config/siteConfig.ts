import type {ProductCategory, SiteConfig} from '../types/boutique';

/**
 * ============================================================================
 * BOUTIQUE SETTINGS — EDIT THIS FILE TO CUSTOMIZE YOUR STORE
 * ============================================================================
 * Update the boutique name, welcome message, WhatsApp number, and social links
 * right here. No passwords, API keys, or secrets should ever be added to this
 * public file.
 */
export const siteConfig: SiteConfig = {
  brandName: 'BB Boutique',
  tagline: 'Women’s Pakistani & Indian Fashion',

  // Home page hero copy
  heroEyebrow: 'Curated Women’s Clothing & Designer Suits',
  heroHeadline: 'Heirloom weaves, tailored for today.',
  heroSubheadline:
    'Discover women’s shalwar kameez, designer suits, kurtis, sarees, lehengas, dupattas, and evening bags. Message us directly on WhatsApp or Facebook for sizing and fabric details.',
  heroImage: 'src/assets/images/hero_bahar_couture_1798119600922.jpg',
  heroImageAlt:
    'South Asian women wearing a deep burgundy Banarasi silk saree and an ivory embroidered shalwar kameez in a sunlit sandstone archway.',

  // --------------------------------------------------------------------------
  // CONTACT & SOCIAL LINKS (Replace placeholders with your real details)
  // --------------------------------------------------------------------------
  // WhatsApp: digits only with country code, e.g. '447700900123' (no + or spaces).
  // Leave blank ('') until you are ready to connect your real WhatsApp number.
  whatsappNumber: '',

  // Example: 'https://www.facebook.com/yourpage'
  facebookUrl: '',

  // Optional Instagram URL (not shown on Contact page)
  instagramUrl: '',

  // Single-line contact summary shown under Contact
  contactInfoLine:
    'Location: [address] | Hours: [hours] | Delivery: [details] | Please report damaged items promptly; our damage policy applies.',

  // Optional short placeholders kept for Footer reference
  emailPlaceholder: '',
  locationNote: 'Location: [address]',
  hoursNote: 'Hours: [hours]',

  // Set to false once you have replaced all sample demo items in src/data/products.ts.
  showDemoNotice: true,

  // About page content — customize this story in your own voice.
  about: {
    heading: 'Inspired by heritage textiles, chosen for quiet elegance.',
    image: 'src/assets/images/lookbook_festive_arch_1798119787299.jpg',
    imageAlt:
      'Woman wearing an ivory and champagne gold embroidered Pakistani organza shalwar kameez beside a sunlit sandstone archway.',
    paragraphs: [
      'Replace this section with your boutique’s story. Share what inspires your collection, how you select fabrics and embroidery, and how customers can reach you for personal styling advice.',
      'This boutique is designed exclusively for women’s clothing and coordinating bags—bringing together classic and designer Pakistani and Indian silhouettes with direct personal messaging on WhatsApp and Facebook.',
    ],
    highlights: [
      {
        title: 'Personal sizing help',
        text: 'Share your measurements or questions directly with us anytime.',
      },
      {
        title: 'Direct conversation',
        text: 'Every piece links straight to a prefilled message so you can ask about fabrics, colors, and details.',
      },
      {
        title: 'Curated women’s edit',
        text: 'Shalwar kameez, designer suits, kurtis, sarees, lehengas, dupattas, and coordinating bags.',
      },
    ],
  },

  // --------------------------------------------------------------------------
  // EDITORIAL LOOKBOOK (Predesigned images — swap any path with images/...)
  // --------------------------------------------------------------------------
  lookbook: [
    {
      id: 'festive-silks',
      title: 'Designer Pakistani suits',
      subtitle: 'Anarkalis, shararas, angrakhas, and festive embroidered ensembles.',
      image: 'src/assets/images/lookbook_festive_arch_1798119787299.jpg',
      imageAlt:
        'Editorial portrait of an ivory and gold embroidered shalwar kameez framed by a carved sandstone arch.',
      imagePosition: 'center top',
      categoryLink: 'designer-suits',
    },
    {
      id: 'heritage-drapes',
      title: 'Heritage silk drapes',
      subtitle: 'Luminous woven borders crafted for evenings and celebrations.',
      image: 'src/assets/images/lookbook_evening_drape_1798119789834.jpg',
      imageAlt:
        'Editorial portrait of a deep emerald silk saree with antique gold border in a sunlit travertine gallery.',
      imagePosition: 'center top',
      categoryLink: 'sarees',
    },
  ],

  // Macro embroidery detail banner (replace with your own close-up textile photo)
  craftsmanship: {
    eyebrow: 'Detail & weave',
    heading: 'Every border and motif, worth seeing up close.',
    description:
      'Tap any photo to open a full-screen zoom view and examine the zari, resham, and chikankari detailing before you message us.',
    image: 'src/assets/images/craft_zari_embroidery_1798119789192.jpg',
    imageAlt:
      'Macro close-up of antique gold zari floral embroidery on deep garnet silk beside sheer ivory organza.',
  },

  // Contact page copy
  contact: {
    heading: 'Connect with us directly.',
    intro:
      'Reach out on WhatsApp or Facebook for questions about sizing, fabrics, styling, or availability.',
    inquiryTopics: [],
    deliveryPolicyNote: '',
    returnsPolicyNote: '',
  },
};

export const productCategories: ProductCategory[] = [
  {
    id: 'shalwar-kameez',
    label: 'Shalwar Kameez',
    description: 'Classic three-piece stitched or unstitched ensembles.',
  },
  {
    id: 'designer-suits',
    label: 'Designer Suits',
    description: 'Anarkali pishwas, sharara, gharara, and angrakha styles.',
  },
  {
    id: 'kurtis',
    label: 'Kurtis',
    description: 'Everyday and festive embroidered tunics.',
  },
  {
    id: 'sarees',
    label: 'Sarees',
    description: 'Woven silk, organza, and classic draped weaves.',
  },
  {
    id: 'lehengas',
    label: 'Lehengas',
    description: 'Occasion and bridal-inspired flared skirts and cholis.',
  },
  {
    id: 'dupattas',
    label: 'Dupattas',
    description: 'Sheer organza, embroidered, and heirloom finishes.',
  },
  {
    id: 'bags',
    label: 'Bags',
    description: 'Embroidered potlis and evening clutches.',
  },
];
