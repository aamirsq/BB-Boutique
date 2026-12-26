import {useEffect, useMemo, useState} from 'react';
import {Search, X} from 'lucide-react';
import {ProductCard} from '../components/ProductCard';
import {productCategories} from '../config/siteConfig';
import type {Product, ProductCategoryId} from '../types/boutique';
import {filterAndSortProducts} from '../utils/boutique';

interface ShopPageProps {
  products: Product[];
  categoryLabels: Record<ProductCategoryId, string>;
  initialCategory?: ProductCategoryId;
  onViewProduct: (productId: string) => void;
  onInquireProduct: (product: Product) => void;
}

export function ShopPage({
  products,
  categoryLabels,
  initialCategory,
  onViewProduct,
  onInquireProduct,
}: ShopPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProductCategoryId | 'all'>(
    initialCategory || 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'name-asc' | 'name-desc'>('featured');

  useEffect(() => {
    setSelectedCategory(initialCategory || 'all');
  }, [initialCategory]);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(
        products,
        {
          category: selectedCategory,
          search: searchQuery,
          availability: 'all',
          sort: sortBy,
        },
        categoryLabels
      ),
    [products, selectedCategory, searchQuery, sortBy, categoryLabels]
  );

  const hasActiveFilters = selectedCategory !== 'all' || searchQuery.trim() !== '';

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
  };

  return (
    <section className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-14">
      <div className="border-b border-[#E4DDD3] pb-8">
        <h1 className="font-display text-4xl font-medium text-[#1F1C1A] sm:text-5xl">
          Collection
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5C534C] sm:text-base">
          Browse women’s shalwar kameez, designer suits, kurtis, sarees, lehengas, dupattas,
          and evening bags. Tap any piece to view larger photos and message us on WhatsApp.
        </p>
      </div>

      {/* Category Filter Buttons */}
      <div
        role="tablist"
        aria-label="Filter by category"
        className="mt-6 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedCategory === 'all'}
          onClick={() => setSelectedCategory('all')}
          className={`min-h-[40px] whitespace-nowrap rounded-sm border px-4 py-1.5 text-sm font-medium transition-colors ${
            selectedCategory === 'all'
              ? 'border-[#5B1C28] bg-[#5B1C28] text-white'
              : 'border-[#E4DDD3] bg-[#FFFFFF] text-[#1F1C1A] hover:border-[#5B1C28] hover:text-[#5B1C28]'
          }`}
        >
          All items
        </button>
        {productCategories.map((cat) => {
          const isSelected = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedCategory(cat.id)}
              className={`min-h-[40px] whitespace-nowrap rounded-sm border px-4 py-1.5 text-sm font-medium transition-colors ${
                isSelected
                  ? 'border-[#5B1C28] bg-[#5B1C28] text-white'
                  : 'border-[#E4DDD3] bg-[#FFFFFF] text-[#1F1C1A] hover:border-[#5B1C28] hover:text-[#5B1C28]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Search & Sort toolbar */}
      <div className="mt-6 grid grid-cols-1 gap-3 border-b border-[#E4DDD3] pb-6 md:grid-cols-12 md:items-end">
        <div className="md:col-span-8">
          <label htmlFor="shop-search" className="mb-1.5 block text-xs font-medium text-[#5C534C]">
            Search items
          </label>
          <div className="relative">
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#5C534C]"
              aria-hidden="true"
            />
            <input
              id="shop-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, fabric, color, or style…"
              className="min-h-[44px] w-full rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] pr-10 pl-10 text-sm text-[#1F1C1A] placeholder:text-[#5C534C]/70 focus:border-[#5B1C28] focus:outline-none"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-2 inline-flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-sm text-[#5C534C] hover:bg-[#F2EDE6] hover:text-[#1F1C1A]"
              >
                <X className="h-4 w-4" />
              </button>
            ) : null}
          </div>
        </div>

        <div className="md:col-span-4">
          <label htmlFor="sort-select" className="mb-1.5 block text-xs font-medium text-[#5C534C]">
            Sort by
          </label>
          <select
            id="sort-select"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'name-asc' | 'name-desc')}
            className="min-h-[44px] w-full rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-3 text-sm text-[#1F1C1A] focus:border-[#5B1C28] focus:outline-none"
          >
            <option value="featured">Featured first</option>
            <option value="name-asc">Name: A to Z</option>
            <option value="name-desc">Name: Z to A</option>
          </select>
        </div>
      </div>

      {/* Results count & reset */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-[#5C534C]">
        <p className="tabular-nums">
          Showing {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
          {selectedCategory !== 'all' ? ` in ${categoryLabels[selectedCategory]}` : ''}
        </p>
        {hasActiveFilters ? (
          <button
            type="button"
            onClick={handleClearFilters}
            className="font-medium text-[#5B1C28] underline underline-offset-4 hover:text-[#43131C]"
          >
            Clear filters
          </button>
        ) : null}
      </div>

      {/* Grid or Empty State */}
      {filteredProducts.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              categoryLabel={categoryLabels[product.category]}
              onViewProduct={onViewProduct}
              onInquire={onInquireProduct}
            />
          ))}
        </div>
      ) : (
        <div className="mt-12 rounded-sm border border-[#E4DDD3] bg-[#FFFFFF] px-6 py-14 text-center">
          <p className="font-display text-2xl font-medium text-[#1F1C1A]">
            No items match your search
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#5C534C]">
            Try a different keyword or reset the category filter to view the full collection.
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-6 inline-flex min-h-[44px] items-center justify-center rounded-sm bg-[#5B1C28] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#43131C]"
          >
            Show all items
          </button>
        </div>
      )}
    </section>
  );
}
