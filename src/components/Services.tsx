"use client";
import { motion } from "framer-motion";
import { 
  Monitor, 
  Smartphone, 
  Palette, 
  PenTool, 
  Play, 
  Code,
  CheckCircle2 
} from "lucide-react";

const services = [
  {
    icon: Monitor,
    title: "WEB DESIGN",
    description: "Crafting engaging beautiful and user-friendly websites that convert visitors into leads and customers.",
    features: ["Wireframe", "UI Design", "Responsive Design"]
  },
  {
    icon: Smartphone,
    title: "APP DESIGN",
    description: "Designing intuitive and engaging mobile apps that solve user problems and provide a delightful user experience.",
    features: ["Concept Design", "UI Design", "Design System"]
  },
  {
    icon: Palette,
    title: "BRANDING",
    description: "Developing a strong brand identity with a cohesive visual language that resonates with your target audience and leaves a lasting impression.",
    features: ["Brand Identity", "Brand Strategy", "Brand Guidelines"]
  },
  {
    icon: PenTool,
    title: "ILLUSTRATION",
    description: "Bring your design vision to life with captivating illustrations that elevate your brand and user experience.",
    features: ["Conceptual Illustrations", "Character Design", "Icon Design"]
  },
  {
    icon: Play,
    title: "MOTION DESIGN",
    description: "Create dynamic and engaging animations that bring your digital products to life and enhance user engagement.",
    features: ["UI Animation", "Micro Interactions", "Video Motion"]
  },
  {
    icon: Code,
    title: "DEVELOPMENT",
    description: "Transforming designs into fully functional websites and applications with clean, efficient code.",
    features: ["Frontend Dev", "React/Next.js", "Responsive Code"]
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1] as const
    }
  }
};

export default function Services() {
  return (
    <section id="service" className="py-24 md:py-32 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-black tracking-tight mb-4">
            SERVICES
          </h2>
          <p className="text-gray-500 text-sm md:text-base max-w-md mx-auto">
            I offer a digital presence that stands out.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300"
            >
              {/* Icon */}
              <div className="w-12 h-12 bg-gray-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-black group-hover:text-white transition-all duration-300">
                <service.icon size={24} strokeWidth={1.5} />
              </div>

              {/* Title */}
              <h3 className="text-lg font-bold text-black tracking-wide mb-3">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-500 text-sm leading-relaxed mb-6">
                {service.description}
              </p>

              {/* Features List */}
              <ul className="space-y-3">
                {service.features.map((feature, featureIndex) => (
                  <li 
                    key={featureIndex}
                    className="flex items-center gap-3 text-sm text-gray-600"
                  >
                    <CheckCircle2 size={16} className="text-gray-400 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
