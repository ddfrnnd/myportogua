"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface Project {
  id: number;
  logo?: string;
  title: string;
  description: string;
  year: string;
  timeline: string;
  role: string;
  image: string;
  link?: string;
}

const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Alysa — Speak with Confidence, Write with Clarity",
    description: "Ultimate american mobile ticketing app for a seamless movie experience at offline cinemas. All in one place.",
    year: "2025",
    timeline: "2 weeks",
    role: "UI Designer",
    image: "/img/alysa.png",
    link: "#"
  },
  {
    id: 2,
    title: "Credroad",
    description: "Personal credit-management website to enable users to track and improve their credit score + apply for new credit cards.",
    year: "2024",
    timeline: "3 weeks",
    role: "UX/UI Designer",
    image: "/img/alysa.png",
    link: "#"
  },
  {
    id: 3,
    title: "HealthSync",
    description: "Healthcare platform connecting patients with doctors through seamless telemedicine and appointment scheduling.",
    year: "2024",
    timeline: "1 month",
    role: "Product Designer",
    image: "/img/alysa.png",
    link: "#"
  }
];

interface ProjectCardProps {
  project: Project;
  index: number;
  isReversed?: boolean;
}

function ProjectCard({ project, index, isReversed }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay: index * 0.1 }}
      className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-16 items-center py-16 border-b border-gray-100 last:border-b-0`}
    >
      {/* Text Content */}
      <div className="flex-1 space-y-6">
        {/* Logo Placeholder */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center">
            <span className="text-xs font-bold text-gray-400">
              {project.title.charAt(0)}
            </span>
          </div>
          <span className="text-xs text-gray-400 tracking-wide">
            {project.title.toLowerCase().replace(/\s+/g, '')}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-semibold text-black">
          {project.title}
        </h3>

        {/* Description */}
        <p className="text-gray-500 leading-relaxed max-w-md">
          {project.description}
        </p>

        {/* Year, Timeline & Role */}
        <div className="flex items-center gap-8 pt-4 border-t border-gray-100">
          <div>
            <span className="text-xs text-gray-400 uppercase tracking-wider">Year</span>
            <p className="text-sm font-medium text-black mt-1">{project.year}</p>
          </div>
          <div>
            <span className="text-xs text-gray-400 uppercase tracking-wider">Timeline</span>
            <p className="text-sm font-medium text-black mt-1">{project.timeline}</p>
          </div>
          <div>
            <span className="text-xs text-gray-400 uppercase tracking-wider">Role</span>
            <p className="text-sm font-medium text-black mt-1">{project.role}</p>
          </div>
        </div>

        {/* CTA Link */}
        <motion.a
          href={project.link || "#"}
          whileHover={{ x: 5 }}
          className="inline-flex items-center gap-2 text-sm font-medium text-black border border-gray-200 rounded-full px-5 py-2.5 hover:border-black transition-colors mt-4"
        >
          View full UX case
          <ArrowRight size={16} />
        </motion.a>
      </div>

      {/* Image/Mockup */}
      <div className="flex-1 w-full">
        <div className="relative aspect-[4/3] bg-gray-50 rounded-2xl overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-contain"
          />
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  return (
    <section id="work" className="py-24 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs text-gray-400 uppercase tracking-[0.3em] mb-3">
            What I&apos;m proud of
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-black">
            Main Works
          </h2>
        </motion.div>

        {/* Projects List */}
        <div className="space-y-1">
          {PROJECTS.map((project, index) => (
            <ProjectCard 
              key={project.id} 
              project={project} 
              index={index}
              isReversed={index % 2 === 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
