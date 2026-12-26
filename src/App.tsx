import {useEffect, useMemo, useState} from 'react';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {InquiryModal} from './components/InquiryModal';
import {productCategories, siteConfig} from './config/siteConfig';
import {products} from './data/products';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {ProductDetailPage} from './pages/ProductDetailPage';
import {ShopPage} from './pages/ShopPage';
import type {Product, ProductCategoryId} from './types/boutique';
import {
  buildInquiryMessage,
  buildProductShareUrl,
  buildWhatsAppUrl,
  parseHashRoute,
} from './utils/boutique';

interface InquiryDialogState {
  open: boolean;
  title: string;
  message: string;
  notice?: string;
}

export default function App() {
  const [hash, setHash] = useState<string>(() =>
    typeof window !== 'undefined' ? window.location.hash : '#/'
  );
  const [dialog, setDialog] = useState<InquiryDialogState>({
    open: false,
    title: '',
    message: '',
  });

  useEffect(() => {
    const handleHashChange = () => {
      setHash(window.location.hash || '#/');
      window.scrollTo({top: 0, behavior: 'auto'});
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const route = useMemo(() => parseHashRoute(hash), [hash]);

  const categoryLabels = useMemo(() => {
    return productCategories.reduce(
      (acc, cat) => {
        acc[cat.id] = cat.label;
        return acc;
      },
      {} as Record<ProductCategoryId, string>
    );
  }, []);

  const navigate = (nextHash: string) => {
    if (window.location.hash === nextHash) {
      window.scrollTo({top: 0, behavior: 'auto'});
      return;
    }
    window.location.hash = nextHash;
  };

  const viewProduct = (productId: string) => {
    navigate(`#/product/${encodeURIComponent(productId)}`);
  };

  const openWhatsAppOrPreview = (title: string, message: string) => {
    const liveUrl = buildWhatsAppUrl(siteConfig.whatsappNumber, message);
    if (liveUrl) {
      window.open(liveUrl, '_blank', 'noopener,noreferrer');
      return;
    }
    setDialog({
      open: true,
      title,
      message,
      notice:
        'WhatsApp number is not set yet. Copy this message below, or add your number in src/config/siteConfig.ts so this button opens WhatsApp directly.',
    });
  };

  const handleInquireProduct = (
    product: Product,
    options?: {selectedSize?: string; selectedColor?: string}
  ) => {
    const message = buildInquiryMessage({
      brandName: siteConfig.brandName,
      productName: product.name,
      productUrl: buildProductShareUrl(product.id),
      selectedSize: options?.selectedSize,
      selectedColor: options?.selectedColor,
      availability: product.availability,
    });
    openWhatsAppOrPreview(`Ask about ${product.name}`, message);
  };

  const handleGeneralInquiry = (topic?: string, note?: string) => {
    const message = buildInquiryMessage({
      brandName: siteConfig.brandName,
      topic: topic || 'General boutique inquiry',
      customNote: note,
    });
    openWhatsAppOrPreview(`Message ${siteConfig.brandName}`, message);
  };

  const handleUnconfiguredSocial = (platform: string) => {
    const fieldName = platform === 'Facebook' ? 'facebookUrl' : 'instagramUrl';
    setDialog({
      open: true,
      title: `${platform} link not added yet`,
      message: `Hello! I would like to connect with ${siteConfig.brandName} on ${platform}.`,
      notice: `Replace ${fieldName} in src/config/siteConfig.ts with your real ${platform} profile URL so this button links directly to your page.`,
    });
  };

  const activeProduct =
    route.page === 'product'
      ? products.find((item) => item.id === route.productId)
      : undefined;

  return (
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#1F1C1A]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        onOpenGeneralInquiry={() => handleGeneralInquiry()}
      />

      <main className="flex-1">
        {route.page === 'home' ? (
          <HomePage
            products={products}
            categoryLabels={categoryLabels}
            onNavigate={navigate}
            onViewProduct={viewProduct}
            onInquireProduct={(product) => handleInquireProduct(product)}
            onOpenGeneralInquiry={() => handleGeneralInquiry()}
            onUnconfiguredSocial={handleUnconfiguredSocial}
          />
        ) : null}

        {route.page === 'shop' ? (
          <ShopPage
            products={products}
            categoryLabels={categoryLabels}
            initialCategory={route.category}
            onViewProduct={viewProduct}
            onInquireProduct={(product) => handleInquireProduct(product)}
          />
        ) : null}

        {route.page === 'product' ? (
          <ProductDetailPage
            product={activeProduct}
            allProducts={products}
            categoryLabels={categoryLabels}
            onNavigate={navigate}
            onViewProduct={viewProduct}
            onInquireProduct={handleInquireProduct}
            onUnconfiguredSocial={handleUnconfiguredSocial}
          />
        ) : null}

        {route.page === 'about' ? (
          <AboutPage
            onNavigate={navigate}
            onOpenGeneralInquiry={() => handleGeneralInquiry()}
          />
        ) : null}

        {route.page === 'contact' ? (
          <ContactPage
            onSendGeneralInquiry={(topic, note) => handleGeneralInquiry(topic, note)}
            onUnconfiguredSocial={handleUnconfiguredSocial}
          />
        ) : null}
      </main>

      <Footer
        onNavigate={navigate}
        onOpenGeneralInquiry={() => handleGeneralInquiry()}
        onNotifyUnconfiguredSocial={handleUnconfiguredSocial}
      />

      <InquiryModal
        open={dialog.open}
        title={dialog.title}
        message={dialog.message}
        notice={dialog.notice}
        onClose={() => setDialog((prev) => ({...prev, open: false}))}
      />
    </div>
  );
}
