"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"]
  });

  // Animate left element: moves from left (-25%) toward center (50%)
  const leftX = useTransform(scrollYProgress, [0, 1], ["-25%", "80%"]);
  const leftRotate = useTransform(scrollYProgress, [0, 1], [-8, 0]);
  const leftOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  // Animate right element: moves from right (25%) toward center (-50%)
  const rightX = useTransform(scrollYProgress, [0, 1], ["25%", "-80%"]);
  const rightRotate = useTransform(scrollYProgress, [0, 1], [8, 0]);
  const rightOpacity = useTransform(scrollYProgress, [0, 0.8, 1], [1, 1, 0]);

  // Parallax for main content
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1, 0]);

  return (
    <section 
      ref={sectionRef}
      className="relative min-h-screen w-full flex flex-col items-center justify-center bg-white overflow-hidden"
    >
      
      {/* Left Floating Portfolio Images */}
      <motion.div 
        initial={{ x: -200, opacity: 0, rotate: -15 }}
        animate={{ x: 0, opacity: 1, rotate: -8 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ 
          x: leftX,
          rotate: leftRotate,
          opacity: leftOpacity
        }}
        className="absolute left-0 bottom-32 hidden lg:block z-0"
      >
        <div className="relative">
          {/* Main Card */}
          <div className="w-[280px] h-[380px] bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl shadow-2xl overflow-hidden transform rotate-[-5deg]">
            <div className="p-4 h-full flex flex-col">
              <div className="text-white text-xs font-medium mb-2">Portfolio Website</div>
              <div className="flex-1 bg-gray-700 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto bg-gray-600 rounded-lg mb-2 flex items-center justify-center">
                    <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div className="text-gray-400 text-xs">Web Design</div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Phone Mockup */}
          <div className="absolute -bottom-20 -right-10 w-[120px] h-[200px] bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden transform rotate-[10deg]">
            <div className="p-2 h-full flex flex-col">
              <div className="w-8 h-1 bg-gray-300 rounded-full mx-auto mb-2"></div>
              <div className="flex-1 bg-gradient-to-b from-orange-100 to-orange-50 rounded-lg flex items-center justify-center">
                <div className="w-10 h-10 bg-orange-400 rounded-lg"></div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Right Floating Portfolio Images */}
      <motion.div 
        initial={{ x: 200, opacity: 0, rotate: 15 }}
        animate={{ x: 0, opacity: 1, rotate: 8 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{ 
          x: rightX,
          rotate: rightRotate,
          opacity: rightOpacity
        }}
        className="absolute right-0 bottom-32 hidden lg:block z-0"
      >
        <div className="relative">
          {/* Main Card with App Screens */}
          <div className="w-[280px] h-[380px] bg-gray-100 rounded-2xl shadow-2xl overflow-hidden transform rotate-[5deg] p-4">
            <div className="grid grid-cols-2 gap-2 h-full">
              {/* Laptop mockup */}
              <div className="col-span-2 bg-white rounded-lg p-2 shadow-sm">
                <div className="w-full h-20 bg-gradient-to-r from-gray-200 to-gray-100 rounded flex items-center justify-center">
                  <div className="w-16 h-10 bg-gray-300 rounded"></div>
                </div>
              </div>
              {/* Phone mockups */}
              <div className="bg-white rounded-lg p-2 shadow-sm">
                <div className="w-full h-full bg-gradient-to-b from-amber-100 to-amber-50 rounded flex items-center justify-center">
                  <div className="w-6 h-8 bg-amber-400 rounded"></div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-2 shadow-sm">
                <div className="w-full h-full bg-gradient-to-b from-blue-100 to-blue-50 rounded flex items-center justify-center">
                  <div className="w-6 h-8 bg-blue-400 rounded"></div>
                </div>
              </div>
              <div className="col-span-2 bg-white rounded-lg p-2 shadow-sm">
                <div className="w-full h-16 bg-gradient-to-r from-purple-100 to-pink-100 rounded flex items-center justify-center gap-2">
                  <div className="w-8 h-8 bg-purple-400 rounded"></div>
                  <div className="w-8 h-8 bg-pink-400 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Content */}
      <motion.div 
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative z-10 text-center flex flex-col items-center px-4"
      >
        <motion.h1 
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="text-[60px] sm:text-[80px] md:text-[120px] lg:text-[150px] font-bold leading-[0.9] tracking-tight text-black"
          style={{ fontFamily: "'Inter', sans-serif" }}
        >
          DEDE
          <br />
          FERNANDA
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mt-10 text-sm md:text-base text-gray-500 tracking-wide font-light"
        >
          I&apos;m designing <span className="text-gray-700 font-medium">Applications</span>
        </motion.p>

        {/* Scroll Down Indicator */}
        <motion.div 
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-20 md:mt-28 flex flex-col items-center gap-4"
        >
          <span className="text-[10px] uppercase tracking-[0.25em] font-medium text-gray-400">
            Scroll Down
          </span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-10 h-10 border border-gray-300 flex items-center justify-center rounded-full text-gray-500 cursor-pointer hover:border-black hover:text-black transition-all duration-300"
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </motion.div>

    </section>
  );
}