import {MessageCircle} from 'lucide-react';
import type {Product} from '../types/boutique';
import {BoutiqueImage} from './BoutiqueImage';

interface ProductCardProps {
  product: Product;
  categoryLabel: string;
  onViewProduct: (productId: string) => void;
  onInquire: (product: Product) => void;
}

export function ProductCard({
  product,
  categoryLabel,
  onViewProduct,
  onInquire,
}: ProductCardProps) {
  const coverImage = product.images[0] || '';

  return (
    <article className="group flex h-full flex-col transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5">
      <a
        href={`#/product/${encodeURIComponent(product.id)}`}
        onClick={(e) => {
          e.preventDefault();
          onViewProduct(product.id);
        }}
        className="block overflow-hidden rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B1C28]"
        aria-label={`View details for ${product.name}`}
      >
        <BoutiqueImage
          src={coverImage}
          alt={product.name}
          fallbackTitle={product.name}
          fallbackCategory={categoryLabel}
          objectPosition={product.imagePosition || 'center center'}
          className="aspect-[3/4] w-full"
          imgClassName="group-hover:scale-[1.03]"
        />
      </a>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#5C534C]">
          <span>{categoryLabel}</span>
          {product.isDemo ? (
            <>
              <span aria-hidden="true">·</span>
              <span>Demo item</span>
            </>
          ) : null}
        </div>

        <h3 className="mt-1.5 font-display text-[22px] font-medium leading-snug text-[#1F1C1A]">
          <a
            href={`#/product/${encodeURIComponent(product.id)}`}
            onClick={(e) => {
              e.preventDefault();
              onViewProduct(product.id);
            }}
            className="transition-colors hover:text-[#5B1C28]"
          >
            {product.name}
          </a>
        </h3>

        <div className="mt-auto pt-4">
          <button
            type="button"
            onClick={() => onInquire(product)}
            className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#1F1C1A] transition-colors hover:border-[#5B1C28] hover:bg-[#5B1C28] hover:text-white"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="whitespace-nowrap">Ask about this piece</span>
          </button>
        </div>
      </div>
    </article>
  );
}
