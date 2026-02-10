"use client";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectProps {
  title: string;
  category: string;
}

export default function ProjectCard({ title, category }: ProjectProps) {
  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative bg-[#121212] border border-white/5 rounded-[32px] overflow-hidden p-4"
    >
      <div className="aspect-[4/3] bg-neutral-800 rounded-[24px] mb-6 overflow-hidden">
        {/* Tempat Gambar Proyek */}
        <div className="w-full h-full bg-gradient-to-br from-neutral-700 to-neutral-900 group-hover:scale-105 transition-transform duration-500" />
      </div>
      
      <div className="flex justify-between items-end px-2 pb-2">
        <div>
          <p className="text-xs text-gray-500 uppercase tracking-widest mb-1">{category}</p>
          <h3 className="text-xl font-medium text-white">{title}</h3>
        </div>
        <div className="p-3 bg-white text-black rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
          <ArrowUpRight size={20} />
        </div>
      </div>
    </motion.div>
  );
}