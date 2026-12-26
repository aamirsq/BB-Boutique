import type {Product} from '../types/boutique';

/**
 * ============================================================================
 * SAMPLE PRODUCT CATALOG — EDIT THIS FILE TO ADD OR UPDATE ITEMS
 * ============================================================================
 * Every item below is a REPLACEABLE DEMO EXAMPLE using predesigned boutique
 * images so you can preview the complete site right away. This catalog is
 * designed as a showcase with direct WhatsApp and Facebook inquiries (no online
 * selling, checkout, or pricing).
 *
 * HOW TO SWAP AN IMAGE:
 *   1. Drop your own photo into `public/images/` (e.g. `my-dress.jpg`).
 *   2. Replace the image path in that item's `images` array with:
 *        images: ['images/my-dress.jpg']
 *      (You can list multiple images per product or paste an https:// URL.)
 *
 * See README.md for step-by-step instructions for adding, editing, or
 * removing items.
 */
export const products: Product[] = [
  {
    id: 'emerald-ivory-raw-silk-shalwar-kameez',
    name: 'Emerald & Ivory Silk Shalwar Kameez',
    category: 'shalwar-kameez',
    description:
      'Replaceable demo entry: A three-piece raw silk shalwar kameez pairing deep forest green and ivory panels with delicate antique-gold border embroidery and a sheer organza dupatta.',
    fabricOrDetail: 'Demo fabric note: Raw silk suit with organza dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: ['Emerald & Ivory'],
    images: [
      'src/assets/images/product_shalwar_kameez_1798119601955.jpg',
      'src/assets/images/lookbook_festive_arch_1798119787299.jpg',
    ],
    imagePosition: 'center top',
    availability: 'in-stock',
    featured: true,
    isDemo: true,
  },
  {
    id: 'blush-champagne-anarkali-pishwas',
    name: 'Champagne Organza Anarkali Suit',
    category: 'designer-suits',
    description:
      'Replaceable demo entry: A designer Pakistani Anarkali pishwas shalwar kameez crafted in soft blush champagne organza with flared embroidered panels, zari neckline detailing, and a scalloped sheer dupatta.',
    fabricOrDetail: 'Demo fabric note: Embroidered organza pishwas with scalloped dupatta.',
    sizes: ['XS', 'S', 'M', 'L', 'Custom sizing'],
    colors: ['Blush Champagne'],
    images: [
      'src/assets/images/product_designer_anarkali_1798266873731.jpg',
      'src/assets/images/lookbook_festive_arch_1798119787299.jpg',
    ],
    imagePosition: 'center top',
    availability: 'in-stock',
    featured: true,
    isDemo: true,
  },
  {
    id: 'midnight-navy-velvet-sharara-suit',
    name: 'Midnight Navy Velvet Sharara Suit',
    category: 'designer-suits',
    description:
      'Replaceable demo entry: A designer Pakistani velvet kameez paired with wide-legged raw silk gharara-sharara trousers finished with antique-gold borders and a matching tissue organza dupatta.',
    fabricOrDetail: 'Demo fabric note: Velvet kameez, silk sharara, and tissue dupatta.',
    sizes: ['S', 'M', 'L', 'XL'],
    colors: ['Midnight Navy'],
    images: ['src/assets/images/product_designer_sharara_1798266872389.jpg'],
    imagePosition: 'center top',
    availability: 'in-stock',
    featured: true,
    isDemo: true,
  },
  {
    id: 'ivory-rose-angrakha-shalwar-kameez',
    name: 'Ivory & Rose Angrakha Suit',
    category: 'designer-suits',
    description:
      'Replaceable demo entry: A Pakistani designer angrakha-style shalwar kameez featuring a tasseled wrap neckline, floral resham embroidery, straight cigarette trousers, and a contrasting dusty-rose organza dupatta.',
    fabricOrDetail: 'Demo fabric note: Embroidered raw silk suit with dusty-rose organza dupatta.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Ivory & Dusty Rose'],
    images: ['src/assets/images/product_designer_angrakha_1798266871965.jpg'],
    imagePosition: 'center top',
    availability: 'in-stock',
    featured: true,
    isDemo: true,
  },
  {
    id: 'garnet-banarasi-zari-saree',
    name: 'Garnet Banarasi Zari Saree',
    category: 'sarees',
    description:
      'Replaceable demo entry: A deep maroon woven Banarasi silk saree featuring floral antique-gold zari motifs across the pallu and border, styled for evening gatherings and weddings.',
    fabricOrDetail: 'Demo fabric note: Woven silk saree with matching border finish.',
    sizes: ['Standard drape'],
    colors: ['Garnet Maroon'],
    images: [
      'src/assets/images/product_banarasi_saree_1798119601919.jpg',
      'src/assets/images/craft_zari_embroidery_1798119789192.jpg',
      'src/assets/images/lookbook_evening_drape_1798119789834.jpg',
    ],
    imagePosition: 'center top',
    availability: 'in-stock',
    featured: true,
    isDemo: true,
  },
  {
    id: 'rosewood-velvet-lehenga',
    name: 'Rosewood Velvet Lehenga',
    category: 'lehengas',
    description:
      'Replaceable demo entry: A muted rosewood plum velvet lehenga set with champagne-gold motif embroidery, tailored blouse, and scalloped translucent net dupatta.',
    fabricOrDetail: 'Demo fabric note: Velvet skirt & choli with net dupatta.',
    sizes: ['S', 'M', 'L', 'Custom sizing'],
    colors: ['Rosewood Plum'],
    images: ['src/assets/images/product_bridal_lehenga_1798119601356.jpg'],
    imagePosition: 'center top',
    availability: 'in-stock',
    featured: true,
    isDemo: true,
  },
  {
    id: 'sage-chikankari-kurti',
    name: 'Sage Chikankari Kurti',
    category: 'kurtis',
    description:
      'Replaceable demo entry: A breathable sage-mist cotton-silk kurti finished with intricate white floral threadwork around the neckline, pearl button placket, and delicate cuffs.',
    fabricOrDetail: 'Demo fabric note: Cotton silk tunic with white threadwork.',
    sizes: ['XS', 'S', 'M', 'L'],
    colors: ['Sage Mist'],
    images: ['src/assets/images/product_kurti_chikankari_1798119603196.jpg'],
    imagePosition: 'center center',
    availability: 'in-stock',
    featured: false,
    isDemo: true,
  },
  {
    id: 'scalloped-ivory-organza-dupatta',
    name: 'Scalloped Ivory Organza Dupatta',
    category: 'dupattas',
    description:
      'Replaceable demo entry: A lightweight ivory sheer organza dupatta finished with scalloped edges and antique-gold botanical embroidery to layer over silk suits or kurtis.',
    fabricOrDetail: 'Demo fabric note: Sheer embroidered organza.',
    sizes: ['Standard length'],
    colors: ['Ivory & Gold'],
    images: [
      'src/assets/images/product_organza_dupatta_1798119790330.jpg',
      'src/assets/images/craft_zari_embroidery_1798119789192.jpg',
    ],
    imagePosition: 'center center',
    availability: 'in-stock',
    featured: false,
    isDemo: true,
  },
  {
    id: 'emerald-velvet-potli-bag',
    name: 'Emerald Velvet Embroidered Potli',
    category: 'bags',
    description:
      'Replaceable demo entry: A deep emerald velvet drawstring potli handbag accented with antique-gold floral embroidery and braided pearl-tassel ties.',
    fabricOrDetail: 'Demo detail note: Velvet pouch with tassel drawstring.',
    colors: ['Deep Emerald'],
    images: ['src/assets/images/product_velvet_potli_1798119790122.jpg'],
    imagePosition: 'center center',
    availability: 'in-stock',
    featured: false,
    isDemo: true,
  },
];
