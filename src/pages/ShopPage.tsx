import React, { useState } from 'react';
import { RackCategoryId } from '../types/rack';
import { useLanguage } from '../context/LanguageContext';
import { usePageMeta } from '../hooks/usePageMeta';
import { CatalogFilters, CatalogResults } from '../components/catalog/CatalogGrid';

export const ShopPage: React.FC = () => {
  const { lang, t } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<RackCategoryId | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  usePageMeta({
    titleEn: t.home.shopHeading,
    titleUr: t.home.shopHeading,
    descriptionEn:
      'Browse 14 industrial, warehouse, supermarket, pharmacy, office and home steel rack types from Rack Storage Solutions. Configure in 3D or request a quotation on WhatsApp.',
    descriptionUr:
      'Rack Storage Solutions کے 14 قسم کے صنعتی، گودام، سپر مارکیٹ، فارمیسی، دفتر اور گھریلو اسٹیل ریک دیکھیں۔ 3D میں ترتیب دیں یا واٹس ایپ پر کوٹیشن مانگیں۔',
    lang,
  });

  return (
    <div className="min-h-screen bg-steel-50 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <CatalogFilters
          headingAs="h1"
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          searchId="shop-catalog-search"
        />
        <CatalogResults selectedCategory={selectedCategory} searchQuery={searchQuery} />
      </div>
    </div>
  );
};
