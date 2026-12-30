import React from 'react';
import { Link } from 'react-router-dom';
import { Box, ShoppingCart } from 'lucide-react';
import { ProductTemplate } from '../../types/rack';
import { createDefaultConfig, getCategoryMeta } from '../../data/products';
import { useLanguage } from '../../context/LanguageContext';
import { useOrder } from '../../context/OrderContext';

interface ProductCardProps {
  product: ProductTemplate;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { lang, t } = useLanguage();
  const { addItem, showToast } = useOrder();
  const cat = getCategoryMeta(product.category);

  const handleQuickAdd = () => {
    addItem(createDefaultConfig(product));
    showToast(t.configurator.addedToast);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-steel-200 bg-white shadow-industrial transition hover:-translate-y-0.5 hover:shadow-industrial-lg">
      <Link to={`/product/${product.id}`} className="relative aspect-[4/3] overflow-hidden bg-steel-100">
        <img
          src={product.image}
          alt={lang === 'ur' ? product.nameUr : product.name}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <span className="absolute start-3 top-3 rounded-md bg-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
          {lang === 'ur' ? cat.shortUr : cat.shortEn}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link to={`/product/${product.id}`} className="block">
          <h3 className="text-base font-bold text-navy transition group-hover:text-safety">
            {lang === 'ur' ? product.nameUr : product.name}
          </h3>
        </Link>
        <p className="mt-1 flex-1 text-xs leading-relaxed text-steel-600">
          {lang === 'ur' ? product.descriptionUr : product.description}
        </p>

        <div className="mt-3 flex items-center justify-between border-t border-steel-100 pt-3 text-[11px] font-medium text-steel-500">
          <span className="ltr-keep">
            {product.dimensions.heightMm.defaultValue}×{product.dimensions.widthMm.defaultValue}×
            {product.dimensions.depthMm.defaultValue} mm
          </span>
          <span className="font-semibold text-navy">{t.configurator.priceQuotation}</span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            to={`/configurator/${product.id}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-navy px-3 py-2 text-xs font-bold text-white transition hover:bg-navy-800"
          >
            <Box className="h-3.5 w-3.5 text-safety" />
            <span>{t.home.customize3d}</span>
          </Link>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-steel-200 bg-steel-50 px-3 py-2 text-xs font-bold text-navy transition hover:border-safety hover:bg-safety-50"
          >
            <ShoppingCart className="h-3.5 w-3.5 text-safety" />
            <span>{t.home.quickAdd}</span>
          </button>
        </div>
      </div>
    </article>
  );
};
