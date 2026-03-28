"use client";

import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import { MoveLeft } from "lucide-react";
import { Link } from "@/i18n/routing";
import { products, ProductCategory } from "@/data/products";
import ProductCard from "@/components/ProductCard";

type FilterOption = 'all' | ProductCategory;

const CATEGORIES: FilterOption[] = ['all', 'speaker', 'mixer', 'lighting', 'mic'];

export default function CollectionPage() {
  const tCol = useTranslations('Collection');
  const tCat = useTranslations('Categories');
  const tProduct = useTranslations('Product');
  const locale = useLocale();
  
  const [activeFilter, setActiveFilter] = useState<FilterOption>('all');

  const filteredProducts = products.filter(p => activeFilter === 'all' ? true : p.category === activeFilter);

  return (
    <main className="min-h-screen bg-[#fafafa] pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-slate-500 hover:text-[#E87522] transition-colors mb-6">
            <MoveLeft size={16} className="mr-2" /> Quay Lại
          </Link>
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter font-display text-[#1a1a1a]">
            {tCol('title1')} <span className="text-[#E87522]">{tCol('title2')}</span>
          </h1>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-4 mb-16 border-b border-slate-200 pb-6">
          {CATEGORIES.map(category => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all duration-300 ${
                activeFilter === category 
                  ? "bg-slate-900 text-white shadow-md"
                  : "bg-white text-slate-500 border border-slate-200 hover:border-slate-400 hover:text-slate-900"
              }`}
            >
              {tCat(category)}
            </button>
          ))}
        </div>

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} locale={locale} buttonText={tProduct('rentNow')} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32 text-slate-400 font-medium tracking-widest uppercase">
            Không tìm thấy sản phẩm.
          </div>
        )}
      </div>
    </main>
  );
}
