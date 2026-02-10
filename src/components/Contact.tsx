"use client";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="bg-[#121212] border border-white/5 rounded-[40px] py-20 px-6"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 text-white">
          Let's work <span className="text-gray-500">together.</span>
        </h2>
        <p className="text-gray-400 mb-10 max-w-md mx-auto">
          Punya ide menarik? Mari kita bangun sesuatu yang luar biasa bersama.
        </p>
        <a 
          href="mailto:halo@kamu.com" 
          className="inline-flex items-center gap-3 bg-white text-black px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform"
        >
          <Mail size={20} />
          Hubungi Saya
        </a>
      </motion.div>
    </section>
  );
}