import {ArrowRight, MessageCircle} from 'lucide-react';
import {BoutiqueImage} from '../components/BoutiqueImage';
import {ProductCard} from '../components/ProductCard';
import {SocialLinks} from '../components/SocialLinks';
import {productCategories, siteConfig} from '../config/siteConfig';
import type {Product, ProductCategoryId} from '../types/boutique';

interface HomePageProps {
  products: Product[];
  categoryLabels: Record<ProductCategoryId, string>;
  onNavigate: (hash: string) => void;
  onViewProduct: (productId: string) => void;
  onInquireProduct: (product: Product) => void;
  onOpenGeneralInquiry: () => void;
  onUnconfiguredSocial: (platform: string) => void;
}

export function HomePage({
  products,
  categoryLabels,
  onNavigate,
  onViewProduct,
  onInquireProduct,
  onOpenGeneralInquiry,
  onUnconfiguredSocial,
}: HomePageProps) {
  const featuredProducts = products.filter((item) => item.featured).slice(0, 6);

  return (
    <div>
      {/* Section 1: Editorial Hero — clean headline band above unobstructed photography */}
      <section className="mx-auto max-w-6xl px-5 pt-8 pb-12 sm:px-8 sm:pt-12 sm:pb-16">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <p className="text-xs font-medium tracking-wide text-[#5C534C]">
              {siteConfig.heroEyebrow}
            </p>
            <h1 className="mt-2 max-w-2xl font-display text-[clamp(2.4rem,4.4vw,3.9rem)] font-medium leading-[1.06] tracking-tight text-[#1F1C1A] text-balance">
              {siteConfig.heroHeadline}
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[#5C534C]">
              {siteConfig.heroSubheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 md:col-span-4 md:justify-end">
            <a
              href="#/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/shop');
              }}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm bg-[#5B1C28] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43131C]"
            >
              <span>Shop collection</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onOpenGeneralInquiry}
              className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-5 py-2.5 text-sm font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]"
            >
              <MessageCircle className="h-4 w-4 text-[#1F4438]" aria-hidden="true" />
              <span>Contact us</span>
            </button>
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-sm sm:mt-10">
          <BoutiqueImage
            src={siteConfig.heroImage}
            alt={siteConfig.heroImageAlt}
            fallbackTitle={siteConfig.brandName}
            fallbackCategory={siteConfig.tagline}
            objectPosition="center 22%"
            loading="eager"
            className="aspect-[4/3] w-full sm:aspect-[16/9] lg:max-h-[540px]"
          />
        </div>
      </section>

      {/* Section 2: Featured Collection */}
      <section
        aria-labelledby="featured-heading"
        className="border-t border-[#E4DDD3] bg-[#FFFFFF]/65"
      >
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2
                id="featured-heading"
                className="font-display text-3xl font-medium text-[#1F1C1A] sm:text-4xl"
              >
                Featured pieces
              </h2>
              <p className="mt-1.5 text-sm text-[#5C534C]">
                Sample catalog items — tap any piece for larger photos, sizes, and WhatsApp
                inquiry.
              </p>
            </div>
            <a
              href="#/shop"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('#/shop');
              }}
              className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap border-b border-[#1F1C1A] pb-0.5 text-sm font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]"
            >
              <span>Browse all {products.length} items</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                categoryLabel={categoryLabels[product.category]}
                onViewProduct={onViewProduct}
                onInquire={onInquireProduct}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Section 3: Editorial Arched Lookbook & Craftsmanship */}
      <section aria-labelledby="lookbook-heading" className="border-t border-[#E4DDD3]">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <p className="text-xs font-medium text-[#5C534C]">Seasonal lookbook</p>
              <h2
                id="lookbook-heading"
                className="mt-2 font-display text-3xl font-medium leading-tight text-[#1F1C1A] sm:text-4xl"
              >
                Silhouettes shaped by grace and light.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534C]">
                Replace these predesigned editorial images anytime in{' '}
                <span className="font-medium text-[#1F1C1A]">src/config/siteConfig.ts</span> to
                highlight your own seasonal drops and styling edits.
              </p>
              <a
                href="#/shop"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('#/shop');
                }}
                className="mt-6 inline-flex items-center gap-1.5 border-b border-[#1F1C1A] pb-0.5 text-sm font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:text-[#5B1C28]"
              >
                <span>Explore full lookbook</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
              {siteConfig.lookbook.map((entry) => (
                <a
                  key={entry.id}
                  href={`#/shop?category=${encodeURIComponent(entry.categoryLink)}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`#/shop?category=${encodeURIComponent(entry.categoryLink)}`);
                  }}
                  className="group block"
                >
                  <div className="overflow-hidden rounded-t-[180px] rounded-b-sm">
                    <BoutiqueImage
                      src={entry.image}
                      alt={entry.imageAlt}
                      fallbackTitle={entry.title}
                      objectPosition={entry.imagePosition || 'center top'}
                      className="aspect-[3/4] w-full"
                      imgClassName="group-hover:scale-[1.03]"
                    />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-medium text-[#1F1C1A] transition-colors group-hover:text-[#5B1C28]">
                    {entry.title}
                  </h3>
                  <p className="mt-1 text-sm text-[#5C534C]">{entry.subtitle}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Macro Zari & Craftsmanship Detail Band */}
          <div className="mt-16 grid grid-cols-1 overflow-hidden rounded-sm bg-[#F2EDE6] lg:grid-cols-12">
            <div className="lg:col-span-7">
              <BoutiqueImage
                src={siteConfig.craftsmanship.image}
                alt={siteConfig.craftsmanship.imageAlt}
                fallbackTitle={siteConfig.craftsmanship.heading}
                className="aspect-[16/9] h-full w-full lg:aspect-auto"
              />
            </div>
            <div className="flex flex-col justify-center p-7 sm:p-10 lg:col-span-5">
              <p className="text-xs font-medium text-[#5C534C]">
                {siteConfig.craftsmanship.eyebrow}
              </p>
              <h3 className="mt-2 font-display text-3xl font-medium leading-tight text-[#1F1C1A]">
                {siteConfig.craftsmanship.heading}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#5C534C]">
                {siteConfig.craftsmanship.description}
              </p>
              <div className="mt-6">
                <a
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('#/about');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B1C28] underline underline-offset-4 hover:text-[#43131C]"
                >
                  <span>Read our story</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Browse by Category & Direct Contact */}
      <section aria-labelledby="categories-heading" className="border-t border-[#E4DDD3] bg-[#FFFFFF]/65">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h2
                id="categories-heading"
                className="font-display text-3xl font-medium text-[#1F1C1A] sm:text-4xl"
              >
                Shop by category
              </h2>
              <p className="mt-2 max-w-lg text-sm text-[#5C534C]">
                Women’s clothing and accessories across traditional and contemporary South Asian
                silhouettes.
              </p>

              <ul className="mt-8 divide-y divide-[#E4DDD3] border-y border-[#E4DDD3]">
                {productCategories.map((cat) => {
                  const count = products.filter((item) => item.category === cat.id).length;
                  return (
                    <li key={cat.id}>
                      <a
                        href={`#/shop?category=${encodeURIComponent(cat.id)}`}
                        onClick={(e) => {
                          e.preventDefault();
                          onNavigate(`#/shop?category=${encodeURIComponent(cat.id)}`);
                        }}
                        className="group flex items-center justify-between gap-4 py-4 transition-colors hover:text-[#5B1C28]"
                      >
                        <div>
                          <span className="font-display text-2xl font-medium text-[#1F1C1A] transition-colors group-hover:text-[#5B1C28]">
                            {cat.label}
                          </span>
                          <span className="mt-0.5 block text-xs text-[#5C534C]">
                            {cat.description}
                          </span>
                        </div>
                        <div className="flex shrink-0 items-center gap-3 text-sm tabular-nums text-[#5C534C]">
                          <span>{count}</span>
                          <ArrowRight
                            className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:text-[#5B1C28]"
                            aria-hidden="true"
                          />
                        </div>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="flex flex-col justify-between rounded-sm bg-[#F2EDE6] p-7 sm:p-9 lg:col-span-5">
              <div>
                <p className="text-xs font-medium text-[#5C534C]">Personal styling</p>
                <h2 className="mt-2 font-display text-3xl font-medium leading-tight text-[#1F1C1A]">
                  Message us directly anytime.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#5C534C]">
                  Have a question about sizing, embroidery detail, or fabrics? Send us a quick
                  message on WhatsApp or Facebook and we’ll be glad to help.
                </p>
              </div>

              <div className="mt-8 border-t border-[#E4DDD3] pt-6">
                <p className="mb-3 text-xs font-medium text-[#5C534C]">
                  Connect with {siteConfig.brandName}
                </p>
                <SocialLinks
                  showInstagram={false}
                  onOpenWhatsApp={onOpenGeneralInquiry}
                  onUnconfiguredSocial={onUnconfiguredSocial}
                />
                <div className="mt-5">
                  <a
                    href="#/contact"
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('#/contact');
                    }}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#5B1C28] underline underline-offset-4 hover:text-[#43131C]"
                  >
                    <span>View full contact options</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
