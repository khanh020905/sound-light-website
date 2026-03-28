import { notFound } from "next/navigation";
import Image from "next/image";
import { MoveLeft, MoveRight, CheckCircle2 } from "lucide-react";
import { Link } from "@/i18n/routing";
import { products } from "@/data/products";
import { getTranslations } from "next-intl/server";

export default async function ProductDetailPage(
  props: { params: Promise<{ id: string, locale: string }> }
) {
  const params = await props.params;
  const { id, locale } = params;

  const product = products.find(p => p.id === id);
  if (!product) {
    notFound();
  }

  const content = locale === 'en' ? product.en : product.vi;
  const tCat = await getTranslations('Categories');
  const tProduct = await getTranslations('Product');
  const tNav = await getTranslations('Navigation');

  return (
    <main className="min-h-screen bg-white">
      {/* Back Header */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-8">
        <Link href="/collection" className="inline-flex items-center text-xs font-bold uppercase tracking-widest text-[#E87522] hover:text-black transition-colors">
          <MoveLeft size={16} className="mr-2" /> Quay Lại / Back
        </Link>
      </div>

      {/* Main Product Layout */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 pb-32">
        {/* Left: Image Viewer & Gallery */}
        <div className="flex flex-col gap-6">
          <div className="bg-[#f5f5f5] rounded-xl p-12 flex items-center justify-center relative overflow-hidden group aspect-square">
            <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-md px-4 py-2 text-xs font-black uppercase tracking-widest text-[#E87522] shadow-sm z-10">
              {tCat(product.category as any)}
            </div>
            <Image 
              src={product.image} 
              alt={content.name} 
              width={800} 
              height={800} 
              className="w-full object-contain mix-blend-multiply drop-shadow-2xl group-hover:scale-105 transition-transform duration-700 aspect-square"
            />
          </div>
          
          {/* Mock Gallery Thumbnails */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-[#f5f5f5] rounded-lg aspect-square p-4 cursor-pointer border-2 border-[#E87522] hover:border-[#E87522] transition-colors relative overflow-hidden group">
               <Image src={product.image} alt={content.name} width={200} height={200} className="w-full h-full object-contain mix-blend-multiply drop-shadow-md group-hover:scale-110 transition-transform" />
            </div>
            <div className="bg-[#f5f5f5] rounded-lg aspect-square p-4 cursor-pointer border-2 border-transparent hover:border-slate-300 transition-colors relative overflow-hidden group">
               {/* Flipped for mock variation */}
               <Image src={product.image} alt={content.name} width={200} height={200} className="w-full h-full object-contain mix-blend-multiply drop-shadow-md opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all -scale-x-100" />
            </div>
            <div className="bg-[#f5f5f5] rounded-lg aspect-square p-4 cursor-pointer border-2 border-transparent hover:border-slate-300 transition-colors relative overflow-hidden group">
               {/* Rotated & scaled for mock variation */}
               <Image src={product.image} alt={content.name} width={200} height={200} className="w-full h-full object-contain mix-blend-multiply drop-shadow-md opacity-80 group-hover:opacity-100 group-hover:scale-125 rotate-12 transition-all" />
            </div>
          </div>
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col justify-center">
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter font-display leading-tight text-slate-900 mb-6">
            {content.name}
          </h1>
          
          <div className="text-2xl font-black text-[#E87522] mb-8 pb-8 border-b border-slate-100 flex items-end">
            {product.pricePerDay.toLocaleString('vi-VN')}
            <span className="text-sm text-slate-400 font-bold tracking-widest ml-2 uppercase"> {tProduct('pricePerDay')}</span>
          </div>

          <p className="text-slate-600 font-medium leading-relaxed mb-12 text-lg">
            {content.shortDesc}
          </p>

          <div className="mb-12">
            <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">
              {tProduct('specs')}
            </h3>
            <ul className="space-y-4">
              {content.specs.map((spec, idx) => (
                <li key={idx} className="flex items-start text-slate-700 font-medium">
                  <CheckCircle2 size={18} className="text-[#E87522] mr-4 mt-1 flex-shrink-0" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          </div>

          <Link 
            href={{ pathname: '/contact', query: { item: product.id } }} 
            className="group flex flex-1 items-center justify-center px-8 py-5 bg-slate-900 text-white text-sm font-bold uppercase tracking-widest hover:bg-[#E87522] transition-colors shadow-xl w-full"
          >
            {tProduct('rentNow')}
            <MoveRight size={18} className="ml-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </main>
  );
}
