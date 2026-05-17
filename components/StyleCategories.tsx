"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const styles = [
  {
    id: 1,
    name: "Modern Minimal",
    description: "Clean lines, neutral palette, functional elegance",
    projects: 42,
    color: "from-slate-800 to-slate-600",
    accent: "#d4a853",
  },
  {
    id: 2,
    name: "Classic Luxury",
    description: "Timeless opulence, rich materials, bespoke craftsmanship",
    projects: 38,
    color: "from-amber-900 to-amber-700",
    accent: "#d4a853",
  },
  {
    id: 3,
    name: "Contemporary Indian",
    description: "Modern sensibility meets Indian heritage and warmth",
    projects: 45,
    color: "from-orange-900 to-red-800",
    accent: "#d4a853",
  },
  {
    id: 4,
    name: "Industrial Chic",
    description: "Raw textures, exposed elements, urban sophistication",
    projects: 28,
    color: "from-zinc-800 to-zinc-600",
    accent: "#d4a853",
  },
];

export default function StyleCategories() {
  const [hoveredId, setHoveredId] = useState<number | null>(null);

  return (
    <section id="styles" className="py-20 bg-[#faf9f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <span className="text-[#d4a853] text-sm font-semibold uppercase tracking-widest">
            Design Aesthetics
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] mt-3 mb-4">
            Find Your Style
          </h2>
          <p className="text-[#1c1917]/60 max-w-2xl mx-auto">
            From serene minimalism to opulent classicism — we craft spaces that
            reflect your personality.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {styles.map((style, index) => (
            <motion.div
              key={style.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
                ease: "easeOut" as const,
              }}
              className="relative h-80 rounded-xl overflow-hidden cursor-pointer group"
              onMouseEnter={() => setHoveredId(style.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Background */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${style.color}`}
              />

              {/* Grid pattern overlay */}
              <div
                className="absolute inset-0 opacity-10"
                style={{
                  backgroundImage: `linear-gradient(rgba(212,168,83,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(212,168,83,0.3) 1px, transparent 1px)`,
                  backgroundSize: "30px 30px",
                }}
              />

              {/* Default content */}
              <div className="absolute inset-0 p-6 flex flex-col justify-end">
                <h3 className="text-white font-bold text-xl mb-1">
                  {style.name}
                </h3>
                <p className="text-white/60 text-sm">{style.projects} Projects</p>
              </div>

              {/* Hover overlay */}
              <AnimatePresence>
                {hoveredId === style.id && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute inset-0 bg-[#1c1917]/85 flex flex-col items-center justify-center p-6 text-center"
                  >
                    <h3 className="text-white font-bold text-xl mb-2">
                      {style.name}
                    </h3>
                    <p className="text-white/70 text-sm mb-6">
                      {style.description}
                    </p>
                    <span className="text-[#d4a853]/60 text-xs mb-4">
                      {style.projects} Projects
                    </span>
                    <a
                      href="#portfolio"
                      className="bg-[#d4a853] text-[#1c1917] font-semibold text-sm px-5 py-2 rounded hover:bg-[#c49843] transition-colors"
                    >
                      View Projects
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
