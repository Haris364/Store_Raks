import React, { useMemo } from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS, RACK_CATEGORIES } from '../../data/products';
import { RackCategoryId } from '../../types/rack';
import { useLanguage } from '../../context/LanguageContext';
import { ProductCard } from './ProductCard';

interface CatalogGridProps {
  selectedCategory: RackCategoryId | 'all';
  onSelectCategory: (category: RackCategoryId | 'all') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  searchId?: string;
  headingAs?: 'h1' | 'h2';
}

export const CatalogFilters: React.FC<CatalogGridProps> = ({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  searchId = 'catalog-search',
  headingAs: Heading = 'h2',
}) => {
  const { lang, t } = useLanguage();

  return (
    <>
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <Heading className="font-display text-2xl font-extrabold text-navy sm:text-3xl">
            {t.home.shopHeading}
          </Heading>
          <p className="mt-1.5 text-sm text-steel-600">{t.home.shopSubtitle}</p>
        </div>
        <div className="relative w-full md:w-80">
          <label htmlFor={searchId} className="sr-only">
            {t.home.searchPlaceholder}
          </label>
          <Search
            className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400"
            aria-hidden="true"
          />
          <input
            id={searchId}
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder={t.home.searchPlaceholder}
            className="w-full rounded-xl border border-steel-200 bg-white py-2.5 pe-4 ps-9 text-sm text-navy shadow-xs outline-none focus:border-safety focus:ring-1 focus:ring-safety"
          />
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label={t.home.allCategories}>
        <button
          type="button"
          aria-pressed={selectedCategory === 'all'}
          onClick={() => onSelectCategory('all')}
          className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
            selectedCategory === 'all'
              ? 'bg-navy text-white shadow-sm'
              : 'bg-white text-steel-700 ring-1 ring-steel-200 hover:bg-steel-100'
          }`}
        >
          {t.home.allCategories}
        </button>
        {RACK_CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            aria-pressed={selectedCategory === cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`rounded-full px-4 py-1.5 text-xs font-bold transition ${
              selectedCategory === cat.id
                ? 'bg-navy text-white shadow-sm'
                : 'bg-white text-steel-700 ring-1 ring-steel-200 hover:bg-steel-100'
            }`}
          >
            {lang === 'ur' ? cat.labelUr : cat.labelEn}
          </button>
        ))}
      </div>
    </>
  );
};

export const CatalogResults: React.FC<{
  selectedCategory: RackCategoryId | 'all';
  searchQuery: string;
}> = ({ selectedCategory, searchQuery }) => {
  const { lang } = useLanguage();

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.nameUr.includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.descriptionUr.includes(q)
      );
    });
  }, [selectedCategory, searchQuery]);

  if (filteredProducts.length === 0) {
    return (
      <div
        role="status"
        className="mt-8 rounded-2xl border border-steel-200 bg-white p-10 text-center text-sm text-steel-600"
      >
        {lang === 'ur'
          ? 'آپ کی تلاش سے کوئی ریک نہیں ملا۔ دوسرا لفظ آزمائیں یا تمام اقسام منتخب کریں۔'
          : 'No racks matched your search. Try another term or select all categories.'}
      </div>
    );
  }

  return (
    <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {filteredProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
