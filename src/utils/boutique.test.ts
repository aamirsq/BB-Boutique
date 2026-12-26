import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFacebookShareUrl,
  buildInquiryMessage,
  buildProductShareUrl,
  buildWhatsAppShareUrl,
  buildWhatsAppUrl,
  filterAndSortProducts,
  formatProductPrice,
  getShareableSiteUrl,
  isValidExternalUrl,
  parseHashRoute,
  resolveAssetUrl,
  sanitizeWhatsAppNumber,
} from './boutique';
import type {Product, ProductCategoryId} from '../types/boutique';

const categoryLabels: Record<ProductCategoryId, string> = {
  'shalwar-kameez': 'Shalwar Kameez',
  'designer-suits': 'Designer Suits',
  kurtis: 'Kurtis',
  sarees: 'Sarees',
  lehengas: 'Lehengas',
  dupattas: 'Dupattas',
  bags: 'Bags',
};

const sampleItems: Product[] = [
  {
    id: 'silk-suit',
    name: 'Emerald Silk Suit',
    category: 'shalwar-kameez',
    description: 'Hand-finished raw silk ensemble.',
    colors: ['Emerald'],
    images: ['images/suit.jpg'],
    availability: 'in-stock',
    featured: true,
  },
  {
    id: 'velvet-potli',
    name: 'Velvet Potli Bag',
    category: 'bags',
    description: 'Embroidered evening pouch.',
    colors: ['Green'],
    images: [],
    availability: 'sold-out',
    featured: false,
  },
  {
    id: 'banarasi-saree',
    name: 'Garnet Banarasi Saree',
    category: 'sarees',
    description: 'Woven gold zari saree.',
    price: 180,
    currency: 'USD',
    colors: ['Garnet'],
    images: ['images/saree.jpg'],
    availability: 'made-to-order',
    featured: true,
  },
];

test('resolveAssetUrl respects GitHub Pages project base path and external URLs', () => {
  assert.equal(resolveAssetUrl('images/saree.jpg', '/bb-boutique/'), '/bb-boutique/images/saree.jpg');
  assert.equal(resolveAssetUrl('/src/assets/images/hero.jpg', '/bb-boutique/'), '/bb-boutique/src/assets/images/hero.jpg');
  assert.equal(resolveAssetUrl('/src/assets/images/hero.jpg', '/'), '/src/assets/images/hero.jpg');
  assert.equal(resolveAssetUrl('https://cdn.example.com/photo.jpg', '/bb-boutique/'), 'https://cdn.example.com/photo.jpg');
  assert.equal(resolveAssetUrl('   ', '/'), '');
});

test('formatProductPrice displays Contact for price when omitted or invalid', () => {
  assert.equal(formatProductPrice({}), 'Contact for price');
  assert.equal(formatProductPrice({price: 0, currency: 'USD'}), 'Contact for price');
  assert.equal(formatProductPrice({price: -10, currency: 'USD'}), 'Contact for price');
  assert.equal(formatProductPrice({price: 180, currency: 'USD'}), '$180');
  assert.equal(formatProductPrice({price: 95.5, currency: 'GBP'}), '£95.50');
});

test('WhatsApp helpers reject placeholder numbers and encode valid inquiries', () => {
  assert.equal(sanitizeWhatsAppNumber(''), null);
  assert.equal(sanitizeWhatsAppNumber('YOUR_NUMBER'), null);
  assert.equal(sanitizeWhatsAppNumber('12345'), null);
  assert.equal(sanitizeWhatsAppNumber('+44 7700 900123'), '447700900123');

  const message = buildInquiryMessage({
    brandName: 'BB Boutique',
    productName: 'Garnet Banarasi Saree',
    selectedColor: 'Garnet',
    productUrl: 'https://example.github.io/bb-boutique/#/product/banarasi-saree',
  });
  assert.ok(message.includes('BB Boutique'));
  assert.ok(message.includes('Garnet Banarasi Saree'));
  assert.ok(message.includes('Garnet'));
  assert.ok(message.includes('#/product/banarasi-saree'));

  assert.equal(buildWhatsAppUrl('', message), null);
  const waUrl = buildWhatsAppUrl('+44 7700 900123', message);
  assert.ok(waUrl?.startsWith('https://wa.me/447700900123?text='));
  assert.ok(waUrl?.includes(encodeURIComponent('Garnet Banarasi Saree')));
});

test('filterAndSortProducts filters by category, availability, and search query', () => {
  const byCategory = filterAndSortProducts(
    sampleItems,
    {category: 'sarees', search: '', availability: 'all', sort: 'featured'},
    categoryLabels
  );
  assert.equal(byCategory.length, 1);
  assert.equal(byCategory[0].id, 'banarasi-saree');

  const availableOnly = filterAndSortProducts(
    sampleItems,
    {category: 'all', search: '', availability: 'available', sort: 'featured'},
    categoryLabels
  );
  assert.equal(availableOnly.length, 2);
  assert.ok(availableOnly.every((item) => item.availability !== 'sold-out'));

  const bySearch = filterAndSortProducts(
    sampleItems,
    {category: 'all', search: 'zari', availability: 'all', sort: 'featured'},
    categoryLabels
  );
  assert.equal(bySearch.length, 1);
  assert.equal(bySearch[0].id, 'banarasi-saree');

  const sortedAlpha = filterAndSortProducts(
    sampleItems,
    {category: 'all', search: '', availability: 'all', sort: 'name-asc'},
    categoryLabels
  );
  assert.deepEqual(
    sortedAlpha.map((p) => p.id),
    ['silk-suit', 'banarasi-saree', 'velvet-potli']
  );
});

test('parseHashRoute and buildProductShareUrl support deep GitHub Pages links', () => {
  assert.deepEqual(parseHashRoute(''), {page: 'home'});
  assert.deepEqual(parseHashRoute('#/'), {page: 'home'});
  assert.deepEqual(parseHashRoute('#/shop'), {page: 'shop'});
  assert.deepEqual(parseHashRoute('#/shop?category=sarees'), {page: 'shop', category: 'sarees'});
  assert.deepEqual(parseHashRoute('#/shop?category=mens'), {page: 'shop'});
  assert.deepEqual(parseHashRoute('#/product/emerald-suit'), {page: 'product', productId: 'emerald-suit'});
  assert.deepEqual(parseHashRoute('#/about'), {page: 'about'});
  assert.deepEqual(parseHashRoute('#/contact'), {page: 'contact'});

  assert.equal(
    buildProductShareUrl('emerald-suit', 'https://owner.github.io/bb-boutique/#/shop'),
    'https://owner.github.io/bb-boutique/#/product/emerald-suit'
  );
  assert.equal(isValidExternalUrl('https://instagram.com/baharboutique'), true);
  assert.equal(isValidExternalUrl(''), false);
  assert.equal(isValidExternalUrl('javascript:alert(1)'), false);
});

test('share helpers generate valid WhatsApp, Facebook, and short site URLs', () => {
  const siteUrl = getShareableSiteUrl('https://aamirsq.github.io/geebatool/#/shop?category=sarees');
  assert.equal(siteUrl, 'https://aamirsq.github.io/geebatool/');

  const waShare = buildWhatsAppShareUrl('Check out BB Boutique', siteUrl);
  assert.ok(waShare.startsWith('https://wa.me/?text='));
  assert.ok(waShare.includes(encodeURIComponent('Check out BB Boutique')));
  assert.ok(waShare.includes(encodeURIComponent('https://aamirsq.github.io/geebatool/')));

  const fbShare = buildFacebookShareUrl('https://aamirsq.github.io/geebatool/#/product/silk-suit');
  assert.equal(
    fbShare,
    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://aamirsq.github.io/geebatool/#/product/silk-suit')}`
  );
});
