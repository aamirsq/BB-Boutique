import {useEffect, useState} from 'react';
import {ArrowLeft, MessageCircle, ZoomIn} from 'lucide-react';
import {BoutiqueImage} from '../components/BoutiqueImage';
import {ImageLightbox} from '../components/ImageLightbox';
import {ProductCard} from '../components/ProductCard';
import {ShareBar} from '../components/ShareBar';
import {SocialLinks} from '../components/SocialLinks';
import {siteConfig} from '../config/siteConfig';
import type {Product, ProductCategoryId} from '../types/boutique';
import {buildProductShareUrl} from '../utils/boutique';

interface ProductDetailPageProps {
  product?: Product;
  allProducts: Product[];
  categoryLabels: Record<ProductCategoryId, string>;
  onNavigate: (hash: string) => void;
  onViewProduct: (productId: string) => void;
  onInquireProduct: (
    product: Product,
    options?: {selectedSize?: string; selectedColor?: string}
  ) => void;
  onUnconfiguredSocial: (platform: string) => void;
}

export function ProductDetailPage({
  product,
  allProducts,
  categoryLabels,
  onNavigate,
  onViewProduct,
  onInquireProduct,
  onUnconfiguredSocial,
}: ProductDetailPageProps) {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');

  useEffect(() => {
    setActiveImageIndex(0);
    setLightboxOpen(false);
    setSelectedSize(product?.sizes?.[0] || '');
    setSelectedColor(product?.colors?.[0] || '');
  }, [product?.id]);

  if (!product) {
    return (
      <section className="mx-auto max-w-3xl px-5 py-20 text-center sm:px-8">
        <h1 className="font-display text-4xl font-medium text-[#1F1C1A]">Item not found</h1>
        <p className="mt-3 text-sm text-[#5C534C]">
          This piece may have been removed or its link may have changed.
        </p>
        <button
          type="button"
          onClick={() => onNavigate('#/shop')}
          className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#5B1C28] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43131C]"
        >
          Back to collection
        </button>
      </section>
    );
  }

  const categoryLabel = categoryLabels[product.category];
  const images = product.images.length > 0 ? product.images : [''];
  const currentImage = images[activeImageIndex] || images[0] || '';

  const relatedProducts = allProducts
    .filter((item) => item.id !== product.id)
    .sort((a, b) => Number(b.category === product.category) - Number(a.category === product.category))
    .slice(0, 3);

  const shareUrl = buildProductShareUrl(product.id);

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
      {/* Breadcrumb navigation */}
      <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-sm text-[#5C534C]">
        <a
          href="#/shop"
          onClick={(e) => {
            e.preventDefault();
            onNavigate('#/shop');
          }}
          className="inline-flex items-center gap-1.5 transition-colors hover:text-[#5B1C28]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Collection</span>
        </a>
        <span aria-hidden="true">/</span>
        <a
          href={`#/shop?category=${encodeURIComponent(product.category)}`}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(`#/shop?category=${encodeURIComponent(product.category)}`);
          }}
          className="transition-colors hover:text-[#5B1C28]"
        >
          {categoryLabel}
        </a>
      </nav>

      {/* Main Detail Split */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left: Image Gallery */}
        <div className="lg:col-span-7">
          <button
            type="button"
            onClick={() => {
              if (currentImage) {
                setLightboxOpen(true);
              }
            }}
            aria-label={`Zoom photo of ${product.name}`}
            className="group relative block w-full overflow-hidden rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1C28]"
          >
            <BoutiqueImage
              src={currentImage}
              alt={`${product.name} — view ${activeImageIndex + 1}`}
              fallbackTitle={product.name}
              fallbackCategory={categoryLabel}
              objectPosition={activeImageIndex === 0 ? product.imagePosition || 'center top' : 'center 20%'}
              loading="eager"
              className="aspect-[3/4] w-full"
              imgClassName="group-hover:scale-[1.02]"
            />
            {currentImage ? (
              <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-sm bg-[#1F1C1A]/75 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-xs transition-opacity group-hover:bg-[#1F1C1A]">
                <ZoomIn className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Zoom detail</span>
              </span>
            ) : null}
          </button>

          {images.length > 1 ? (
            <div className="mt-4 flex flex-wrap gap-3" role="group" aria-label="Product images">
              {images.map((img, index) => (
                <button
                  key={`${img}-${index}`}
                  type="button"
                  onClick={() => setActiveImageIndex(index)}
                  aria-label={`View image ${index + 1} of ${images.length}`}
                  aria-pressed={activeImageIndex === index}
                  className={`h-24 w-20 overflow-hidden rounded-sm border-2 transition-colors ${
                    activeImageIndex === index
                      ? 'border-[#5B1C28]'
                      : 'border-transparent hover:border-[#E4DDD3]'
                  }`}
                >
                  <BoutiqueImage
                    src={img}
                    alt={`${product.name} thumbnail ${index + 1}`}
                    fallbackTitle={product.name}
                    objectPosition={index === 0 ? product.imagePosition || 'center top' : 'center 20%'}
                    className="h-full w-full"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Right: Contiguous Showcase & Inquiry Module */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#5C534C]">
              <span>{categoryLabel}</span>
              {product.isDemo ? (
                <>
                  <span aria-hidden="true">·</span>
                  <span>Replaceable demo</span>
                </>
              ) : null}
            </div>

            <h1 className="mt-2 font-display text-3xl font-medium leading-tight text-[#1F1C1A] sm:text-4xl">
              {product.name}
            </h1>

            <p className="mt-5 text-sm leading-relaxed text-[#5C534C] sm:text-[15px]">
              {product.description}
            </p>

            {product.fabricOrDetail ? (
              <p className="mt-4 border-t border-[#E4DDD3] pt-4 text-xs text-[#5C534C]">
                {product.fabricOrDetail}
              </p>
            ) : null}

            {/* Optional Size Selector */}
            {product.sizes && product.sizes.length > 0 ? (
              <div className="mt-6">
                <p className="mb-2 text-xs font-medium text-[#1F1C1A]">
                  Size preference{selectedSize ? `: ${selectedSize}` : ''}
                </p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Select size">
                  {product.sizes.map((size) => {
                    const active = selectedSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        aria-pressed={active}
                        className={`min-h-[40px] rounded-sm border px-3.5 py-1.5 text-sm transition-colors ${
                          active
                            ? 'border-[#5B1C28] bg-[#5B1C28] text-white'
                            : 'border-[#E4DDD3] bg-[#FFFFFF] text-[#1F1C1A] hover:border-[#5B1C28]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Optional Color Selector */}
            {product.colors && product.colors.length > 0 ? (
              <div className="mt-5">
                <p className="mb-2 text-xs font-medium text-[#1F1C1A]">
                  Color{selectedColor ? `: ${selectedColor}` : ''}
                </p>
                <div className="flex flex-wrap gap-2" role="group" aria-label="Select color">
                  {product.colors.map((color) => {
                    const active = selectedColor === color;
                    return (
                      <button
                        key={color}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        aria-pressed={active}
                        className={`min-h-[40px] rounded-sm border px-3.5 py-1.5 text-sm transition-colors ${
                          active
                            ? 'border-[#5B1C28] bg-[#F2EDE6] font-medium text-[#5B1C28]'
                            : 'border-[#E4DDD3] bg-[#FFFFFF] text-[#1F1C1A] hover:border-[#5B1C28]'
                        }`}
                      >
                        {color}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* Primary WhatsApp Message Button */}
            <div className="mt-7">
              <button
                type="button"
                onClick={() =>
                  onInquireProduct(product, {
                    selectedSize: selectedSize || undefined,
                    selectedColor: selectedColor || undefined,
                  })
                }
                className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm bg-[#5B1C28] px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-[#43131C]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Message on WhatsApp</span>
              </button>
            </div>

            <div className="mt-6 border-t border-[#E4DDD3] pt-5">
              <ShareBar
                label="Share this piece"
                title={`${product.name} — ${siteConfig.brandName}`}
                url={shareUrl}
              />
            </div>

            <div className="mt-6 border-t border-[#E4DDD3] pt-5">
              <p className="mb-3 text-xs font-medium text-[#5C534C]">Or reach us on</p>
              <SocialLinks
                compact
                showInstagram={false}
                onOpenWhatsApp={() =>
                  onInquireProduct(product, {
                    selectedSize: selectedSize || undefined,
                    selectedColor: selectedColor || undefined,
                  })
                }
                onUnconfiguredSocial={onUnconfiguredSocial}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      {relatedProducts.length > 0 ? (
        <section
          aria-labelledby="related-heading"
          className="mt-20 border-t border-[#E4DDD3] pt-14"
        >
          <h2 id="related-heading" className="font-display text-3xl font-medium text-[#1F1C1A]">
            More from the collection
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                categoryLabel={categoryLabels[item.category]}
                onViewProduct={onViewProduct}
                onInquire={onInquireProduct}
              />
            ))}
          </div>
        </section>
      ) : null}

      <ImageLightbox
        open={lightboxOpen}
        images={product.images}
        activeIndex={activeImageIndex}
        title={product.name}
        onChangeIndex={setActiveImageIndex}
        onClose={() => setLightboxOpen(false)}
      />
    </div>
  );
}
