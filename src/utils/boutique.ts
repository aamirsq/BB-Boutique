import type {Product, ProductAvailability, ProductCategoryId} from '../types/boutique';

export interface ProductFilterOptions {
  category: ProductCategoryId | 'all';
  search: string;
  availability: ProductAvailability | 'all' | 'available';
  sort: 'featured' | 'name-asc' | 'name-desc';
}

export const AVAILABILITY_LABELS: Record<ProductAvailability, string> = {
  'in-stock': 'In stock',
  'made-to-order': 'Made to order',
  'sold-out': 'Sold out',
};

/**
 * Resolves a local image path (e.g. "images/saree.jpg" or "/src/assets/images/...")
 * against Vite's configured BASE_URL so assets work both locally and on a
 * GitHub Pages project subpath (e.g. "/bb-boutique/").
 * External URLs (https://, http://, data:) are returned unchanged.
 */
export function resolveAssetUrl(rawPath: string, baseUrl: string = '/'): string {
  const trimmed = rawPath.trim();
  if (!trimmed) {
    return '';
  }
  if (/^(https?:|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const normalizedBase = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;
  const cleanedPath = trimmed.replace(/^\/+/, '');
  return `${normalizedBase}${cleanedPath}`;
}

/**
 * Formats a product price or falls back to "Contact for price".
 */
export function formatProductPrice(product: Pick<Product, 'price' | 'currency'>): string {
  if (typeof product.price !== 'number' || Number.isNaN(product.price) || product.price <= 0) {
    return 'Contact for price';
  }
  const currency = (product.currency || 'USD').toUpperCase();
  try {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency,
      maximumFractionDigits: Number.isInteger(product.price) ? 0 : 2,
    }).format(product.price);
  } catch {
    return `${currency} ${product.price}`;
  }
}

/**
 * Strips non-digit characters and returns a valid WhatsApp phone string
 * only if it looks like a real international number (8–15 digits).
 */
export function sanitizeWhatsAppNumber(raw: string): string | null {
  const digits = raw.replace(/\D/g, '');
  if (digits.length < 8 || digits.length > 15) {
    return null;
  }
  return digits;
}

/**
 * Returns true if the supplied string is a configured http(s) URL.
 */
export function isValidExternalUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export interface WhatsAppInquiryPayload {
  brandName: string;
  productName?: string;
  productUrl?: string;
  selectedSize?: string;
  selectedColor?: string;
  topic?: string;
  customNote?: string;
  availability?: ProductAvailability;
}

/**
 * Builds the prefilled inquiry message sent to WhatsApp.
 */
export function buildInquiryMessage(payload: WhatsAppInquiryPayload): string {
  const lines: string[] = [];

  if (payload.productName) {
    const actionPhrase =
      payload.availability === 'sold-out'
        ? 'I saw this item is marked sold out and would like to ask if it will return or if similar pieces are available:'
        : 'I would like to inquire about this item:';
    lines.push(`Hello ${payload.brandName}, ${actionPhrase}`);
    lines.push('');
    lines.push(`Item: ${payload.productName}`);
    if (payload.selectedSize) {
      lines.push(`Size: ${payload.selectedSize}`);
    }
    if (payload.selectedColor) {
      lines.push(`Color: ${payload.selectedColor}`);
    }
    if (payload.productUrl) {
      lines.push(`Link: ${payload.productUrl}`);
    }
    if (payload.customNote?.trim()) {
      lines.push(`Question: ${payload.customNote.trim()}`);
    }
  } else {
    lines.push(`Hello ${payload.brandName}, I have a question.`);
    if (payload.topic?.trim()) {
      lines.push(`Topic: ${payload.topic.trim()}`);
    }
    if (payload.customNote?.trim()) {
      lines.push('');
      lines.push(payload.customNote.trim());
    }
  }

  return lines.join('\n');
}

/**
 * Returns the wa.me URL when a valid WhatsApp number is configured, or null
 * when the owner has not yet entered a real number in siteConfig.ts.
 */
export function buildWhatsAppUrl(rawNumber: string, message: string): string | null {
  const cleanNumber = sanitizeWhatsAppNumber(rawNumber);
  if (!cleanNumber) {
    return null;
  }
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

/**
 * Builds a public WhatsApp share link so visitors can forward the boutique or
 * a specific outfit to any contact or group without needing the owner's number.
 */
export function buildWhatsAppShareUrl(text: string, url: string): string {
  const content = text.trim() ? `${text.trim()}\n${url}` : url;
  return `https://wa.me/?text=${encodeURIComponent(content)}`;
}

/**
 * Builds a Facebook share dialog link for the boutique or a specific outfit.
 */
export function buildFacebookShareUrl(url: string): string {
  return `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
}

/**
 * Returns the clean root URL of the current boutique site without query noise.
 */
export function getShareableSiteUrl(currentHref?: string): string {
  const raw = currentHref || (typeof window !== 'undefined' ? window.location.href : '');
  if (!raw) {
    return '';
  }
  try {
    const parsed = new URL(raw);
    return `${parsed.origin}${parsed.pathname}`;
  } catch {
    return raw;
  }
}

/**
 * Filters and sorts catalog products cleanly for the Shop page.
 */
export function filterAndSortProducts(
  items: Product[],
  options: ProductFilterOptions,
  categoryLabels: Record<ProductCategoryId, string>
): Product[] {
  const query = options.search.trim().toLowerCase();

  const filtered = items.filter((item) => {
    if (options.category !== 'all' && item.category !== options.category) {
      return false;
    }

    if (options.availability === 'available') {
      if (item.availability === 'sold-out') {
        return false;
      }
    } else if (options.availability !== 'all' && item.availability !== options.availability) {
      return false;
    }

    if (query) {
      const categoryLabel = categoryLabels[item.category] || '';
      const haystack = [
        item.name,
        item.description,
        categoryLabel,
        item.fabricOrDetail || '',
        ...(item.colors || []),
        ...(item.sizes || []),
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(query)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  if (options.sort === 'name-asc') {
    sorted.sort((a, b) => a.name.localeCompare(b.name));
  } else if (options.sort === 'name-desc') {
    sorted.sort((a, b) => b.name.localeCompare(a.name));
  } else {
    sorted.sort((a, b) => {
      const aScore = (a.featured ? 2 : 0) + (a.availability === 'sold-out' ? -1 : 0);
      const bScore = (b.featured ? 2 : 0) + (b.availability === 'sold-out' ? -1 : 0);
      if (bScore !== aScore) {
        return bScore - aScore;
      }
      return a.name.localeCompare(b.name);
    });
  }

  return sorted;
}

/**
 * Builds a shareable hash URL pointing directly to a product page on both
 * root hosting and GitHub Pages project subpaths.
 */
export function buildProductShareUrl(productId: string, currentHref?: string): string {
  const encodedId = encodeURIComponent(productId);
  if (currentHref) {
    try {
      const url = new URL(currentHref);
      url.hash = `#/product/${encodedId}`;
      return url.toString();
    } catch {
      return `#/product/${encodedId}`;
    }
  }
  if (typeof window !== 'undefined' && window.location) {
    const url = new URL(window.location.href);
    url.hash = `#/product/${encodedId}`;
    return url.toString();
  }
  return `#/product/${encodedId}`;
}

export type AppRoute =
  | {page: 'home'}
  | {page: 'shop'; category?: ProductCategoryId}
  | {page: 'product'; productId: string}
  | {page: 'about'}
  | {page: 'contact'};

const VALID_CATEGORIES = new Set<string>([
  'shalwar-kameez',
  'designer-suits',
  'kurtis',
  'sarees',
  'lehengas',
  'dupattas',
  'bags',
]);

/**
 * Parses a hash route string like "#/shop?category=sarees" or "#/product/my-item".
 * Hash routing ensures deep links shared on WhatsApp never 404 on GitHub Pages.
 */
export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return {page: 'home'};
  }

  const [pathPart, queryPart = ''] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const first = segments[0]?.toLowerCase() || '';

  if (first === 'shop') {
    const params = new URLSearchParams(queryPart);
    const category = params.get('category') || '';
    if (VALID_CATEGORIES.has(category)) {
      return {page: 'shop', category: category as ProductCategoryId};
    }
    return {page: 'shop'};
  }

  if (first === 'product' && segments[1]) {
    return {page: 'product', productId: decodeURIComponent(segments[1])};
  }

  if (first === 'about') {
    return {page: 'about'};
  }

  if (first === 'contact') {
    return {page: 'contact'};
  }

  return {page: 'home'};
}
