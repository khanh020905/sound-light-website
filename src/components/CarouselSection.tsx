"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

// List of 5 audio devices for the carousel
export const carouselItems = [
  { id: 1, src: "/images/hero_speaker_v2.png", isTransparent: true },
  { id: 2, src: "/images/carousel-2.png", isTransparent: true },
  { id: 3, src: "/images/carousel-3.png", isTransparent: true },
  { id: 4, src: "/images/carousel-4.png", isTransparent: true },
  { id: 5, src: "/images/carousel-5.png", isTransparent: true }
];

export default function CarouselSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevIndex = (currentIndex - 1 + carouselItems.length) % carouselItems.length;
  const nextIndex = (currentIndex + 1) % carouselItems.length;

  const handleNext = () => setCurrentIndex(nextIndex);
  const handlePrev = () => setCurrentIndex(prevIndex);

  // Determine the cinematic position of each item
  const getPosition = (index: number) => {
    if (index === currentIndex) return "center";
    if (index === prevIndex) return "left";
    if (index === nextIndex) return "right";
    const diff = (index - currentIndex + carouselItems.length) % carouselItems.length;
    return diff === 2 ? "hiddenRight" : "hiddenLeft";
  };

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize(); // Check initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Framer Motion layout variants
  const desktopVariants = {
    center: { x: "0%", scale: 1.8, opacity: 1, zIndex: 30, filter: "blur(0px)" },
    left: { x: "-160%", scale: 1, opacity: 1, zIndex: 20, filter: "blur(0px)" },
    right: { x: "160%", scale: 1, opacity: 1, zIndex: 20, filter: "blur(0px)" },
    hiddenRight: { x: "280%", scale: 0.5, opacity: 0, zIndex: 10, filter: "blur(0px)" },
    hiddenLeft: { x: "-280%", scale: 0.5, opacity: 0, zIndex: 10, filter: "blur(0px)" }
  };

  const mobileVariants = {
    center: { x: "0%", scale: 1.5, opacity: 1, zIndex: 30, filter: "blur(0px)" },
    left: { x: "-110%", scale: 0.75, opacity: 1, zIndex: 20, filter: "blur(0px)" },
    right: { x: "110%", scale: 0.75, opacity: 1, zIndex: 20, filter: "blur(0px)" },
    hiddenRight: { x: "200%", scale: 0.5, opacity: 0, zIndex: 10, filter: "blur(0px)" },
    hiddenLeft: { x: "-200%", scale: 0.5, opacity: 0, zIndex: 10, filter: "blur(0px)" }
  };

  const variants = isMobile ? mobileVariants : desktopVariants;

  return (
    <section className="relative w-full overflow-hidden bg-[#fafafa] pt-0 pb-16 md:pb-24 flex flex-col items-center select-none">
      
      {/* Container holding the layout */}
      <div className="relative w-full max-w-[1400px] mx-auto min-h-[40vh] md:min-h-[50vh] flex items-center justify-center">

        {/* The Giant Middle Pill Shape Background */}
        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 w-[95%] md:w-[85%] mx-auto h-[200px] md:h-[400px] bg-[#ebebeb] rounded-[200px] z-0"></div>

        {/* Outer cinematic sliding track */}
        <div className="relative z-10 w-full flex items-center justify-center h-[250px] md:h-[500px]">
           
           {/* Left/Right click areas can be mapped directly to the items instead of explicit text labels */}

           {/* The mapped rotating items */}
           {carouselItems.map((item, i) => {
             const position = getPosition(i);
             return (
               <motion.div
                 key={item.id}
                 animate={position}
                 variants={variants}
                 transition={{ duration: 0.6, ease: [0.32, 0.72, 0, 1] }}
                 onClick={() => {
                   if (position === "left") handlePrev();
                   if (position === "right") handleNext();
                 }}
                 className={`absolute w-[150px] h-[150px] md:w-[250px] md:h-[250px] flex-shrink-0 origin-center ${
                   position === "left" || position === "right" ? "cursor-pointer" : ""
                 }`}
               >
                 <Image 
                   src={item.src}
                   alt="Soundlite Product"
                   fill
                   className={`object-contain drop-shadow-2xl ${!item.isTransparent ? 'mix-blend-darken' : ''}`}
                 />
               </motion.div>
             );
           })}
        </div>

      </div>

      {/* Bottom Detail Row */}
      <div className="w-full max-w-[1400px] mx-auto px-8 md:px-16 mt-16 md:mt-10 grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 z-20 relative">
         
         {/* Main Title (Column 1) */}
         <div className="w-full text-left flex flex-col justify-center">
            <h2 className="text-3xl md:text-5xl lg:text-7xl font-black uppercase tracking-tighter text-[#1a1a1a] leading-[0.9] font-display">
              SOUNDLITE<br/>COLLECTION
            </h2>
         </div>

         {/* Pagination indicator (Column 2 - Aligned Top) */}
         <div className="w-full flex justify-start md:justify-center items-start pt-2 text-xs md:text-sm font-bold text-[#1a1a1a]">
            <motion.div layout className="flex items-center space-x-2 md:space-x-3">
               {carouselItems.map((_, index) => (
                 <motion.div layout key={index} className="flex items-center space-x-2 md:space-x-3">
                   <motion.span 
                     layout
                     className={`cursor-pointer transition-colors hover:text-[#E87522] ${index === currentIndex ? 'text-[#1a1a1a]' : 'text-[#888888] font-medium'}`}
                     onClick={() => setCurrentIndex(index)}
                   >
                     {String(index + 1).padStart(2, '0')}
                   </motion.span>
                   
                   {/* Dynamically sliding tracking line */}
                   {((index === currentIndex && index !== carouselItems.length - 1) || 
                     (index === carouselItems.length - 2 && currentIndex === carouselItems.length - 1)) && (
                     <motion.div 
                       layoutId="carousel-pagination-line"
                       transition={{ type: "spring", stiffness: 400, damping: 35 }}
                       className="w-[60px] md:w-[120px] h-[1px] bg-[#1a1a1a] hidden md:block" 
                     />
                   )}
                 </motion.div>
               ))}
            </motion.div>
         </div>

         {/* Social Links (Column 3 - Aligned Bottom) */}
         <div className="w-full flex justify-start md:justify-end items-end pb-2 text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#1a1a1a] space-x-6">
            <span className="hover:text-[#E87522] cursor-pointer transition-colors">TW</span>
            <span className="hover:text-[#E87522] cursor-pointer transition-colors">IN</span>
            <span className="hover:text-[#E87522] cursor-pointer transition-colors">FB</span>
         </div>

      </div>

    </section>
  );
}
