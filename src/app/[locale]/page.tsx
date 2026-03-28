"use client";

import Image from "next/image";
import { MoveRight, MoveLeft, ChevronDown } from "lucide-react";
import { FaInstagram, FaTwitter, FaFacebook, FaLinkedinIn } from "react-icons/fa";
import { motion } from "framer-motion";
import { useTranslations, useLocale } from "next-intl";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import ProductCard from "@/components/ProductCard";
import CarouselSection from "@/components/CarouselSection";
import { products } from "@/data/products";
import { Link } from "@/i18n/routing";

export default function Home() {
  const locale = useLocale();
  const tNav = useTranslations('Navigation');
  const tHero = useTranslations('Hero');
  const tAbout = useTranslations('About');
  const tCol = useTranslations('Collection');
  const tProduct = useTranslations('Product');
  const tProjects = useTranslations('Projects');

  return (
    <main className="min-h-screen bg-[#fafafa] overflow-x-hidden pt-8">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full z-50 py-6 px-4 md:px-12 flex justify-between items-center bg-[#fdfdfd]/80 backdrop-blur-md">
        <div className="text-lg md:text-2xl font-black tracking-widest uppercase font-display">
          SOUND.LITE
        </div>
        <ul className="hidden md:flex space-x-12 text-sm font-semibold uppercase tracking-widest text-slate-500 items-center">
          <li className="text-slate-900 cursor-pointer">{tNav('home')}</li>
          <li className="hover:text-slate-900 cursor-pointer transition-colors">{tNav('about')}</li>
          <li className="hover:text-slate-900 cursor-pointer transition-colors">{tNav('collection')}</li>
        </ul>
        <div className="flex items-center space-x-2 md:space-x-6">
          <LanguageSwitcher />
          <button className="px-5 py-1.5 md:px-7 md:py-2 rounded-full border border-slate-400 text-xs md:text-sm font-bold text-slate-800 uppercase tracking-widest hover:bg-slate-900 hover:border-slate-900 hover:text-white transition-all cursor-pointer whitespace-nowrap">
            {tNav('rent')}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative w-full h-screen flex flex-col justify-center items-center overflow-hidden bg-gradient-to-b from-[#fdfdfd] to-[#efefef]">
        
        {/* High Definition Fluid Background Texture */}
        <div className="absolute inset-0 w-full h-full z-0 opacity-80 mix-blend-multiply pointer-events-none">
          <Image
            src="/images/hero_fluid_bg.png"
            alt="Fluid Waves Texture"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Massive Background Text SOUNDLITE */}
        <div className="absolute top-[20%] w-full flex flex-col items-center z-10 px-8">
            <motion.h1 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="text-[17vw] md:text-[13vw] lg:text-[14vw] font-bold uppercase tracking-tighter text-[#1a1a1a] select-none whitespace-nowrap leading-[0.8] font-display"
            >
              SOUNDLITE
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.5, delay: 0.5 }}
              className="w-full max-w-[80vw] md:max-w-[70vw] pr-[20%] mt-2"
            >
              <h3 className="text-sm md:text-lg font-medium text-slate-800 tracking-tight">{tHero('elevate')}</h3>
            </motion.div>
        </div>

        {/* CSS Pedestal & Floating Speaker */}
        <div className="absolute bottom-[-15vh] md:bottom-[-25vh] z-20 flex flex-col items-center w-full">
          {/* Top surface of the pedestal */}
          <div className="w-[280px] h-[75px] md:w-[380px] md:h-[100px] lg:w-[450px] lg:h-[115px] xl:w-[500px] xl:h-[130px] bg-gradient-to-tr from-[#f4f4f4] to-[#ffffff] rounded-[50%] border-t border-white shadow-[inset_0_-10px_20px_rgba(0,0,0,0.03)] z-20 flex justify-center items-center transition-all duration-300">
             {/* Center indentation on pedestal (optional details) */}
             <div className="w-[140px] h-[38px] md:w-[190px] md:h-[50px] lg:w-[220px] lg:h-[55px] xl:w-[250px] xl:h-[60px] bg-[#fdfdfd] rounded-[50%] shadow-[inset_0_4px_10px_rgba(0,0,0,0.05)] border-b border-white transition-all duration-300"></div>
          </div>
          {/* Body of the pedestal */}
          <div className="w-[280px] h-[500px] md:w-[380px] md:h-[400px] lg:w-[450px] lg:h-[420px] xl:w-[500px] xl:h-[450px] bg-gradient-to-b from-[#dfdfdf] via-[#ededed] to-[#fcfcfc] -mt-[40px] md:-mt-[50px] lg:-mt-[55px] xl:-mt-[65px] z-10 shadow-2xl relative overflow-hidden transition-all duration-300">
            {/* Highlight line down the center for cylindrical illusion */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#ffffff80] to-transparent w-full"></div>
            {/* The chevron button placed on the body of the pedestal */}
            <button className="absolute top-[30%] md:top-[25%] lg:top-[30%] left-1/2 -translate-x-1/2 px-6 py-2 rounded-full border border-slate-400 bg-transparent hover:bg-white/50 transition-colors text-slate-700 flex justify-center items-center z-30 cursor-pointer">
               <ChevronDown size={18} strokeWidth={1} />
            </button>
          </div>

          {/* Floating Speaker hovering above pedestal */}
          <motion.div 
              animate={{ y: [0, -20, 0] }}
              transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
              className="absolute bottom-[450px] md:bottom-[360px] lg:bottom-[380px] xl:bottom-[400px] z-30 pointer-events-none flex flex-col items-center"
          >
             {/* Speaker Image */}
             <Image 
                src="/images/hero_speaker_v2.png" 
                alt="High-end Speaker" 
                width={700} 
                height={700} 
                className="w-[320px] md:w-[360px] lg:w-[460px] xl:w-[550px] object-contain drop-shadow-[0_45px_45px_rgba(0,0,0,0.3)] mix-blend-multiply transition-all duration-300"
                priority
             />
             {/* Floating core drop shadow below the speaker, specifically on the pedestal top */}
             <div className="absolute -bottom-10 md:-bottom-14 lg:-bottom-16 xl:-bottom-20 w-[170px] h-[20px] md:w-[190px] md:h-[22px] lg:w-[220px] lg:h-[26px] xl:w-[250px] xl:h-[30px] bg-black/15 blur-[15px] rounded-[50%] transition-all duration-300"></div>
          </motion.div>
        </div>

        {/* Hero Bottom Tiny Texts & Socials */}
        <div className="absolute w-full px-8 md:px-12 bottom-12 flex flex-col md:flex-row justify-between items-start md:items-end z-30 pointer-events-none">
          <div className="max-w-[400px] lg:max-w-[450px] mb-6 md:mb-0 pointer-events-auto">
            <h3 className="text-xs md:text-sm lg:text-base text-slate-800 leading-relaxed font-bold tracking-tight mb-6">
              {tHero('subtitle')}
            </h3>
            <div className="flex gap-4">
              <Link href="/contact" className="px-6 py-3 bg-[#E87522] text-black text-xs font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors rounded-sm shadow-md">
                {tHero('contactNow')}
              </Link>
              <Link href="/collection" className="px-6 py-3 bg-white border-2 border-slate-900 text-slate-900 text-xs font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors rounded-sm shadow-md">
                {tHero('viewGear')}
              </Link>
            </div>
          </div>
          
          <div className="flex space-x-6 text-slate-800 pointer-events-auto">
            <FaInstagram size={22} className="cursor-pointer hover:text-[--color-primary] transition-colors" />
            <FaTwitter size={22} className="cursor-pointer hover:text-[--color-primary] transition-colors" />
            <FaFacebook size={22} className="cursor-pointer hover:text-[--color-primary] transition-colors" />
            <FaLinkedinIn size={22} className="cursor-pointer hover:text-[--color-primary] transition-colors" />
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section className="pt-20 pb-12 md:pt-32 md:pb-16 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-20 space-y-6">
          <h2 className={`text-4xl md:text-5xl lg:text-6xl font-black uppercase tracking-widest ${locale === 'en' ? 'font-display' : 'font-sans'} text-[#1a1a1a]`}>
            {tAbout('title')}
          </h2>
          <p className="text-sm md:text-base lg:text-lg font-semibold tracking-widest text-[#E87522] uppercase mt-4">{tAbout('subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto text-sm md:text-base lg:text-lg leading-relaxed text-[#1a1a1a] mb-20">
          <p className="pr-0 md:pr-8 border-r-0 md:border-r border-slate-300">
            {tAbout('paragraph1')}
          </p>
          <p className="pl-0 md:pl-8">
            {tAbout('paragraph2')}
          </p>
        </div>

        {/* Why Choose Us */}
        <div className="max-w-6xl mx-auto mb-24">
          <h3 className={`text-center text-xl md:text-2xl font-black uppercase tracking-widest text-slate-800 mb-16 ${locale === 'en' ? 'font-display' : 'font-sans'}`}>
            {tAbout('whyChooseUs')}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Reason 1 */}
            <div className="bg-[#f5f5f5] p-10 rounded-xl text-center hover:shadow-xl transition-all duration-300 border border-slate-200">
              <div className="w-16 h-16 mx-auto bg-slate-900 text-white rounded-full flex items-center justify-center mb-6 shadow-lg shadow-black/10">
                <span className="font-bold text-xl font-display">01</span>
              </div>
              <h4 className={`text-lg font-black uppercase tracking-tight text-[#E87522] mb-4 ${locale === 'en' ? 'font-display' : 'font-sans'}`}>
                {tAbout('reason1Title')}
              </h4>
              <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
                {tAbout('reason1Desc')}
              </p>
            </div>
            {/* Reason 2 */}
            <div className="bg-[#f5f5f5] p-10 rounded-xl text-center hover:shadow-xl transition-all duration-300 border border-slate-200">
              <div className="w-16 h-16 mx-auto bg-[#E87522] text-black rounded-full flex items-center justify-center mb-6 shadow-lg shadow-[#E87522]/30">
                <span className="font-bold text-xl font-display">02</span>
              </div>
              <h4 className={`text-lg font-black uppercase tracking-tight text-slate-900 mb-4 ${locale === 'en' ? 'font-display' : 'font-sans'}`}>
                {tAbout('reason2Title')}
              </h4>
              <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
                {tAbout('reason2Desc')}
              </p>
            </div>
            {/* Reason 3 */}
            <div className="bg-[#f5f5f5] p-10 rounded-xl text-center hover:shadow-xl transition-all duration-300 border border-slate-200">
              <div className="w-16 h-16 mx-auto bg-slate-900 text-white rounded-full flex items-center justify-center mb-6 shadow-lg shadow-black/10">
                <span className="font-bold text-xl font-display">03</span>
              </div>
              <h4 className={`text-lg font-black uppercase tracking-tight text-[#E87522] mb-4 ${locale === 'en' ? 'font-display' : 'font-sans'}`}>
                {tAbout('reason3Title')}
              </h4>
              <p className="text-slate-600 font-medium leading-relaxed text-sm md:text-base">
                {tAbout('reason3Desc')}
              </p>
            </div>
          </div>
        </div>

        {/* 3 Images Grid from Unsplash */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-sm overflow-hidden aspect-[4/3] bg-slate-200">
             <Image src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&q=80&w=600" alt="Studio Console" width={500} height={400} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
          <div className="rounded-sm overflow-hidden aspect-[4/3] bg-slate-200">
             <Image src="https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&q=80&w=600" alt="Stage Lighting" width={500} height={400} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
          <div className="rounded-sm overflow-hidden aspect-[4/3] bg-slate-200">
             <Image src="https://images.unsplash.com/photo-1505236273191-1dce886b01e9?auto=format&fit=crop&q=80&w=600" alt="Event Setup" width={500} height={400} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" />
          </div>
        </div>
      </section>

      {/* Projects Highlights Section */}
      <section className="pt-12 pb-12 md:pt-16 md:pb-16 bg-[#fafafa] relative overflow-hidden" id="projects">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="mb-16">
            <h2 className={`text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight ${locale === 'en' ? 'font-display' : 'font-sans'}`}>
                <span className="text-[#1a1a1a]">{tProjects('title')} </span>
                <span className="text-[#E87522]">{tProjects('subtitle')}</span>
            </h2>
            <p className="mt-4 text-slate-500 font-medium max-w-xl text-sm md:text-base leading-relaxed">
               {tProjects('desc')}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Wedding */}
            <div className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-200 cursor-pointer shadow-xl hover:shadow-2xl transition-shadow duration-500 border border-slate-200">
              <Image src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=1200" alt="Luxury Wedding" width={800} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-8 left-8 right-8 z-10 transition-transform duration-500 group-hover:translate-y-[-5px]">
                 <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-2 leading-tight ${locale === 'en' ? 'font-display' : 'font-sans'}`}>{tProjects('weddings')}</h3>
                 <p className="text-[#E87522] text-[10px] md:text-xs font-bold uppercase tracking-widest">Premium Setup / 2000+ Guests</p>
              </div>
            </div>
            {/* Large Events & Concerts */}
            <div className="group relative rounded-xl overflow-hidden aspect-[4/3] bg-slate-200 cursor-pointer shadow-xl hover:shadow-2xl transition-shadow duration-500 border border-slate-200">
              <Image src="https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=1200" alt="Concert Event" width={800} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent pointer-events-none opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="absolute bottom-8 left-8 right-8 z-10 transition-transform duration-500 group-hover:translate-y-[-5px]">
                 <h3 className={`text-2xl md:text-3xl font-black uppercase tracking-tight text-white mb-2 leading-tight ${locale === 'en' ? 'font-display' : 'font-sans'}`}>{tProjects('largeEvents')}</h3>
                 <p className="text-[#E87522] text-[10px] md:text-xs font-bold uppercase tracking-widest">Live Experience / Stadium Grade</p>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Interactive Carousel Section */}
      <CarouselSection />

      {/* Collection Showcase Section */}
      <section className="py-32 bg-[#eeeeee] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16">
             <div>
                <h2 className={`text-4xl md:text-5xl font-black uppercase tracking-tighter leading-tight text-[#1a1a1a] ${locale === 'en' ? 'font-display' : 'font-sans'}`}>
                   <span className="text-[#E87522]">{tCol('title1')} </span>
                   {tCol('title2')}
                </h2>
             </div>
             
             {/* View All Button */}
             <div className="mt-6 md:mt-0">
                <Link href="/collection" className="group flex items-center px-6 py-3 bg-white text-xs font-bold uppercase tracking-widest border border-slate-200 rounded-full hover:bg-slate-900 hover:text-white transition-all duration-300">
                   {tCol('viewAll')}
                   <MoveRight size={16} className="ml-3 group-hover:translate-x-1 transition-transform" />
                </Link>
             </div>
          </div>

          {/* Featured Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
             {products.filter(p => p.featured).slice(0, 3).map((product) => (
               <ProductCard key={product.id} product={product} locale={locale} buttonText={tProduct('rentNow')} />
             ))}
          </div>

        </div>

        {/* Footer tiny text */}
        <div className="absolute bottom-12 right-12 text-[10px] font-bold uppercase tracking-widest text-slate-400 space-x-6">
          <span className="hover:text-slate-900 cursor-pointer">TW</span>
          <span className="hover:text-slate-900 cursor-pointer">IN</span>
          <span className="hover:text-slate-900 cursor-pointer">FB</span>
        </div>
      </section>

    </main>
  );
}
