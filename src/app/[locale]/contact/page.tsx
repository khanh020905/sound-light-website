"use client";

import { useTranslations } from "next-intl";
import { MoveRight, PhoneCall, Mail, MapPin, MessageCircle } from "lucide-react";
import React, { useState } from "react";
import dynamic from "next/dynamic";
import { Link } from "@/i18n/routing";

const MapComponent = dynamic(() => import('@/components/MapComponent'), {
  ssr: false,
  loading: () => <div className="w-full h-full flex items-center justify-center bg-slate-200 animate-pulse text-xs font-bold uppercase tracking-widest text-slate-400">Loading Map...</div>
});

export default function ContactPage() {
  const tContact = useTranslations("Contact");
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
    bzzbot_: "" // Honeypot
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.bzzbot_) {
      // Spam detected.
      console.log('Spam trapped');
      return;
    }
    // Handle form submission logic, e.g., send via API / fetch.
    alert("Cảm ơn bạn đã liên hệ / Thank you for reaching out!");
  };

  return (
    <main className="min-h-screen bg-[#fafafa] pt-32 pb-32">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter font-display text-[#1a1a1a]">
            {tContact('title')} <span className="text-[#E87522]">CHÚNG TÔI</span>
          </h1>
          <p className="text-slate-500 font-medium tracking-widest uppercase mt-4 text-xs font-bold">
            {tContact('subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left: Contact Details & Map */}
          <div className="flex flex-col h-full">
             <div className="bg-slate-900 text-white p-12 rounded-xl shadow-2xl space-y-8 flex-1 flex flex-col justify-center">
               <h3 className="text-2xl font-black uppercase tracking-tighter font-display mb-4">
                 SOUND<span className="text-[#E87522]">.</span>LITE HQ
               </h3>
               
               <div className="flex items-start">
                 <MapPin className="text-[#E87522] mr-6 mt-1" />
                 <div>
                   <h4 className="text-xs font-bold uppercase tracking-widest text-[#E87522] mb-2">Location</h4>
                   <p className="font-medium text-slate-300">123 Ton Dat Tien, District 7<br/>Ho Chi Minh City, Vietnam</p>
                 </div>
               </div>

               <div className="flex items-start">
                 <PhoneCall className="text-[#E87522] mr-6 mt-1" />
                 <div>
                   <h4 className="text-xs font-bold uppercase tracking-widest text-[#E87522] mb-2">Hotline</h4>
                   <p className="font-medium text-slate-300">090 123 4567<br/>Support 24/7</p>
                 </div>
               </div>

               <div className="flex items-start">
                 <Mail className="text-[#E87522] mr-6 mt-1" />
                 <div>
                   <h4 className="text-xs font-bold uppercase tracking-widest text-[#E87522] mb-2">Email</h4>
                   <p className="font-medium text-slate-300">booking@soundlite.vn</p>
                 </div>
               </div>
               
               {/* Mock Social Links */}
               <div className="pt-8 border-t border-slate-800">
                  <h4 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-4">Kết nối nhanh / Quick Connect</h4>
                  <div className="flex gap-4">
                     <Link href="#" className="flex items-center justify-center w-full py-3 bg-[#0068FF] text-white rounded-sm text-xs font-bold hover:bg-blue-700 transition-colors shadow-lg">
                        <MessageCircle size={16} className="mr-2" /> ZALO
                     </Link>
                     <Link href="#" className="flex items-center justify-center w-full py-3 bg-[#00B2FF] text-white rounded-sm text-xs font-bold hover:bg-blue-500 transition-colors shadow-lg">
                        <MessageCircle size={16} className="mr-2" /> MESSENGER
                     </Link>
                  </div>
               </div>
             </div>
             
             {/* Map Integration */}
             <div className="w-full h-[300px] bg-slate-200 mt-8 rounded-xl overflow-hidden shadow-inner flex items-center justify-center relative border border-slate-200">
               <MapComponent />
             </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white p-12 rounded-xl shadow-xl border border-slate-100 flex flex-col justify-center">
            <h3 className="text-2xl font-black uppercase tracking-tighter font-display mb-8 text-slate-900">
               GỬI YÊU CẦU / SEND INQUIRY
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Honeypot Field */}
              <div className="hidden">
                 <label htmlFor="bzzbot_">Don't fill this out if you're human:</label>
                 <input 
                   type="text" 
                   id="bzzbot_" 
                   name="bzzbot_" 
                   value={formData.bzzbot_} 
                   onChange={(e) => setFormData({...formData, bzzbot_: e.target.value})}
                 />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Họ & Tên / Name</label>
                  <input required type="text" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:border-[#E87522] focus:ring-1 focus:ring-[#E87522] transition-colors" placeholder="John Doe" onChange={(e) => setFormData({...formData, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Điện Thoại / Phone</label>
                  <input required type="tel" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:border-[#E87522] focus:ring-1 focus:ring-[#E87522] transition-colors" placeholder="090 123 4567" onChange={(e) => setFormData({...formData, phone: e.target.value})} />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Email</label>
                <input required type="email" className="w-full p-4 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:border-[#E87522] focus:ring-1 focus:ring-[#E87522] transition-colors" placeholder="email@example.com" onChange={(e) => setFormData({...formData, email: e.target.value})} />
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">Lời Nhắn / Message</label>
                <textarea required rows={5} className="w-full p-4 bg-slate-50 border border-slate-200 rounded-sm focus:outline-none focus:border-[#E87522] focus:ring-1 focus:ring-[#E87522] transition-colors resize-none" placeholder="Hãy cho chúng tôi biết về sự kiện của bạn..." onChange={(e) => setFormData({...formData, message: e.target.value})}></textarea>
              </div>

              <button type="submit" className="group w-full flex items-center justify-center px-6 py-5 bg-[#E87522] text-black text-xs font-bold uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-colors rounded-sm mt-4 shadow-lg shadow-[#E87522]/20">
                Gửi Đi / Submit Request
                <MoveRight size={18} className="ml-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>
      </div>
    </main>
  );
}
