import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { FaLinkedinIn, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const tNav = useTranslations("Navigation");
  const tContact = useTranslations("Contact");

  return (
    <footer className="relative bg-[#0c1210] text-white overflow-hidden pt-32 pb-8 flex flex-col items-center">
      
      {/* Central Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center flex flex-col items-center">
        
        {/* Main Heading */}
        <h2 className="text-5xl md:text-7xl font-display font-medium tracking-tight mb-6 italic text-[#f4fef0]">
          The new standard for event production.
        </h2>
        
        {/* Subtitle */}
        <p className="text-slate-400 font-medium text-sm md:text-base max-w-2xl leading-relaxed mb-12">
          SOUND.LITE is the operating system for modern decision-makers. Fast, reliable, and built for the future of luxury experiences.
        </p>
        
        {/* Buttons */}
        <div className="flex items-center justify-center space-x-4 mb-24">
           {/* Button 1 - Primary Lime Green */}
           <Link href="/collection" className="px-8 py-4 bg-[#d9f99d] text-[#0c1210] rounded-xl font-bold text-sm hover:bg-[#bef264] transition-colors shadow-lg">
             {tNav('collection')}
           </Link>
           {/* Button 2 - Secondary Dark */}
           <Link href="/contact" className="px-8 py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold text-sm hover:bg-white/10 transition-colors backdrop-blur-md">
             {tContact('title')}
           </Link>
        </div>

        {/* Trusted By Section */}
        <div className="mb-40 w-full flex flex-col items-center">
          <p className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-500 mb-8">
            Trusted by global industry leaders
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 text-slate-400 font-display font-bold text-lg opacity-50">
             <span>LVMH</span>
             <span>PORSCHE</span>
             <span>SAMSUNG</span>
             <span>RITZ-CARLTON</span>
             <span>MERCY</span>
          </div>
        </div>
      </div>

      {/* HUGE Background Text positioned absolute at the bottom like the image */}
      <div className="absolute bottom-20 left-0 w-full overflow-hidden flex justify-center pointer-events-none select-none z-0 px-4">
         <span className="text-[25vw] font-black tracking-tighter text-white/[0.02] leading-none font-display text-center whitespace-nowrap">
           soundlite
         </span>
      </div>

      {/* Bottom Bar */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center text-[10px] sm:text-[11px] font-bold uppercase tracking-widest text-slate-500 gap-6 md:gap-0">
         <div className="text-center md:text-left">
           <p className="text-white/70">© {new Date().getFullYear()} SOUNDLITE SYSTEMS.</p>
           <p>All rights reserved</p>
         </div>

         <div className="flex space-x-6 text-white/80">
           <Link href="/" className="hover:text-white transition-colors">Platform</Link>
           <span className="hover:text-white transition-colors cursor-pointer">Legal</span>
           <span className="hover:text-white transition-colors cursor-pointer">Privacy</span>
           <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
         </div>

         <div className="flex space-x-6 text-white text-[11px]">
           <a href="#" className="hover:text-[#d9f99d] transition-colors flex items-center"><FaLinkedinIn className="mr-2" size={14}/> LinkedIn</a>
           <a href="#" className="hover:text-[#d9f99d] transition-colors flex items-center"><FaTwitter className="mr-2" size={14}/> Twitter</a>
         </div>
      </div>
      
    </footer>
  );
}
