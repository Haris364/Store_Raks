import React, { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PRODUCTS, RACK_CATEGORIES } from '../data/products';
import { RackCategoryId } from '../types/rack';
import { useLanguage } from '../context/LanguageContext';
import { ProductCard } from '../components/catalog/ProductCard';

export const ShopPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<RackCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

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

  return (
    <div className="min-h-screen bg-steel-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h1 className="font-display text-3xl font-extrabold text-navy">{t.home.shopHeading}</h1>
            <p className="mt-1.5 text-sm text-steel-600">{t.home.shopSubtitle}</p>
          </div>
          <div className="relative w-full md:w-80">
            <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-steel-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.home.searchPlaceholder}
              className="w-full rounded-xl border border-steel-200 bg-white py-2.5 pe-4 ps-9 text-sm text-navy shadow-xs outline-none focus:border-safety focus:ring-1 focus:ring-safety"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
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
              onClick={() => setSelectedCategory(cat.id)}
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

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
  );
};
