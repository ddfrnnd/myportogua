"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const paragraph1 = "A product designer based in Indonesia. I've spent the past 4+ years collaborating with startups on branding, websites, and apps.";

const paragraph2 = "I join forces with founders to create compelling stories and digital experiences. Ones that make their products shine, resonate with users, and attract more investors.";

interface WordProps {
  children: string;
  range: [number, number];
  progress: any;
}

interface CharProps {
  children: string;
  range: [number, number];
  progress: any;
}

function Char({ children, range, progress }: CharProps) {
  const opacity = useTransform(progress, range, [0.2, 1]);
  const color = useTransform(
    progress,
    range,
    ["rgb(180, 180, 180)", "rgb(0, 0, 0)"]
  );

  return (
    <motion.span style={{ opacity, color }}>
      {children}
    </motion.span>
  );
}

function Word({ children, range, progress }: WordProps) {
  const characters = children.split("");
  const amount = range[1] - range[0];
  const step = amount / children.length;

  return (
    <span className="inline-block mr-[0.25em]">
      {characters.map((char, index) => {
        const start = range[0] + step * index;
        const end = start + step;
        return (
          <Char key={index} range={[start, end]} progress={progress}>
            {char}
          </Char>
        );
      })}
    </span>
  );
}

interface ParagraphProps {
  text: string;
  scrollYProgress: any;
  startProgress: number;
  endProgress: number;
}

function Paragraph({ text, scrollYProgress, startProgress, endProgress }: ParagraphProps) {
  const words = text.split(" ");
  const totalRange = endProgress - startProgress;
  const wordStep = totalRange / words.length;

  return (
    <p className="text-2xl md:text-3xl lg:text-4xl font-medium leading-relaxed max-w-3xl">
      {words.map((word, index) => {
        const start = startProgress + wordStep * index;
        const end = start + wordStep;
        return (
          <Word key={index} range={[start, end]} progress={scrollYProgress}>
            {word}
          </Word>
        );
      })}
    </p>
  );
}

export default function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "start 0.0"]
  });

  return (
    <section 
      id="about" 
      ref={containerRef}
      className="min-h-[150vh] py-32 md:py-40 bg-white"
    >
      <div className="max-w-4xl mx-auto px-6 sticky top-32">
        {/* Text Content with Scroll Animation */}
        <div className="space-y-8 mb-16">
          <Paragraph 
            text={paragraph1}
            scrollYProgress={scrollYProgress}
            startProgress={0}
            endProgress={0.5}
          />
          
          <Paragraph 
            text={paragraph2}
            scrollYProgress={scrollYProgress}
            startProgress={0.5}
            endProgress={1}
          />
        </div>

        {/* Photos Section */}
        <motion.div 
          className="flex flex-wrap justify-center gap-6 mt-20"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Photo 1 */}
          <div className="relative transform rotate-[-3deg] hover:rotate-0 transition-transform duration-300">
            <div className="w-48 h-56 bg-gradient-to-br from-amber-100 to-amber-50 rounded-lg shadow-lg overflow-hidden border-4 border-white">
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-500 italic mt-2 text-center font-handwriting">
              Me having a rest
            </p>
          </div>

          {/* Photo 2 */}
          <div className="relative transform rotate-[3deg] hover:rotate-0 transition-transform duration-300">
            <div className="w-48 h-56 bg-gradient-to-br from-blue-100 to-blue-50 rounded-lg shadow-lg overflow-hidden border-4 border-white">
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
            </div>
            <p className="text-xs text-gray-500 italic mt-2 text-center font-handwriting">
              At my first workplace with my bros
            </p>
          </div>
        </motion.div>

        {/* Read My Story Button */}
        <motion.div 
          className="flex justify-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          <button className="bg-black text-white px-8 py-3 text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors duration-300">
            Read my story
          </button>
        </motion.div>
      </div>
    </section>
  );
}
