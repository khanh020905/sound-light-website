import Image from "next/image";
import { MoveRight } from "lucide-react";
import { Link } from "@/i18n/routing";
import { Product } from "@/data/products";

export default function ProductCard({ product, locale, buttonText }: { product: Product, locale: string, buttonText: string }) {
  const content = locale === 'en' ? product.en : product.vi;

  return (
    <Link href={`/collection/${product.id}`} className="group block bg-white rounded-md overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-slate-100 flex flex-col h-full cursor-pointer">
      <div className="relative w-full aspect-[4/3] bg-slate-200 overflow-hidden">
        <Image 
          src={product.image} 
          alt={content.name} 
          width={400} 
          height={400} 
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-700"
        />
        {/* Category Badge */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#E87522] rounded-sm">
          {product.category}
        </div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className={`text-lg font-black uppercase tracking-tight text-slate-800 mb-2 line-clamp-1 ${locale === 'en' ? 'font-display' : 'font-sans'}`}>{content.name}</h3>
        <p className="text-xs text-slate-500 font-medium mb-6 line-clamp-2 leading-relaxed flex-grow">
          {content.shortDesc}
        </p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100">
          <span className="text-sm font-bold text-slate-900">
            {product.pricePerDay.toLocaleString('vi-VN')}đ
          </span>
          <span className="text-xs font-bold uppercase tracking-widest text-[#E87522] flex items-center group-hover:underline">
            {buttonText} <MoveRight size={14} className="ml-2" />
          </span>
        </div>
      </div>
    </Link>
  );
}
