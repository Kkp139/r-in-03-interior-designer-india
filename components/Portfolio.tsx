"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const filters = ["All", "Residential", "Commercial", "Modular Kitchen", "Office"];

const projects = [
  {
    id: 1,
    name: "3BHK Transformation, Powai",
    category: "Residential",
    scope: ["Bedroom", "Kitchen", "Living"],
    timeline: "3.5 months",
    budget: "₹18L – ₹22L",
    area: "1,850 sqft",
    description:
      "Complete overhaul of a 3BHK apartment in Powai, Mumbai. Introduced a warm contemporary palette with Italian marble accents and custom joinery throughout.",
    beforeColor: "from-gray-700 to-gray-500",
    afterColor: "from-amber-900 to-amber-700",
  },
  {
    id: 2,
    name: "Corporate HQ, BKC",
    category: "Office",
    scope: ["Reception", "Workstations", "Cabins"],
    timeline: "2 months",
    budget: "₹35L – ₹45L",
    area: "4,200 sqft",
    description:
      "Modern office interior for a fintech startup. Open collaborative zones balanced with private executive cabins. Biophilic elements for wellness.",
    beforeColor: "from-slate-800 to-slate-600",
    afterColor: "from-teal-900 to-teal-700",
  },
  {
    id: 3,
    name: "Luxury Modular Kitchen, Aundh",
    category: "Modular Kitchen",
    scope: ["Kitchen", "Utility"],
    timeline: "6 weeks",
    budget: "₹6L – ₹9L",
    area: "280 sqft",
    description:
      "High-gloss handleless kitchen with German hardware, quartz countertop and integrated appliances. Maximised storage in a compact footprint.",
    beforeColor: "from-zinc-700 to-zinc-500",
    afterColor: "from-stone-800 to-stone-600",
  },
  {
    id: 4,
    name: "Boutique Salon, CG Road",
    category: "Commercial",
    scope: ["Reception", "Work Stations", "Lounge"],
    timeline: "5 weeks",
    budget: "₹12L – ₹15L",
    area: "900 sqft",
    description:
      "High-street luxury salon in Ahmedabad. Rose gold and charcoal palette with bespoke mirrors and custom lighting for the perfect ambience.",
    beforeColor: "from-neutral-700 to-neutral-500",
    afterColor: "from-rose-900 to-pink-800",
  },
];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? projects
      : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="py-20 bg-[#1c1917]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <span className="text-[#d4a853] text-sm font-semibold uppercase tracking-widest">
            Our Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-4">
            Case Studies
          </h2>
          <p className="text-white/60 max-w-xl mx-auto">
            Each project is a story — a home, an office, a dream realized.
          </p>
        </motion.div>

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all duration-200 ${
                activeFilter === f
                  ? "bg-[#d4a853] text-[#1c1917]"
                  : "border border-white/20 text-white/60 hover:border-[#d4a853] hover:text-[#d4a853]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4, ease: "easeOut" as const }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-6"
          >
            {filtered.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.1,
                  duration: 0.4,
                  ease: "easeOut" as const,
                }}
                className="bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:border-[#d4a853]/40 transition-colors duration-300"
              >
                {/* Before/After Images */}
                <div className="grid grid-cols-2 h-48">
                  <div
                    className={`relative bg-gradient-to-br ${project.beforeColor} flex items-end p-3`}
                  >
                    <span className="text-white/50 text-xs font-medium uppercase tracking-wider">
                      Before
                    </span>
                  </div>
                  <div
                    className={`relative bg-gradient-to-br ${project.afterColor} flex items-end p-3`}
                  >
                    <span className="text-[#d4a853]/70 text-xs font-medium uppercase tracking-wider">
                      After
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-white font-bold text-lg">
                        {project.name}
                      </h3>
                      <span className="text-[#d4a853] text-xs font-medium">
                        {project.category}
                      </span>
                    </div>
                    <span className="text-white/40 text-xs border border-white/20 px-2 py-0.5 rounded">
                      {project.area}
                    </span>
                  </div>

                  <p className="text-white/60 text-sm mb-4">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-4 text-sm">
                    <div>
                      <span className="text-white/40 text-xs">Scope</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {project.scope.map((s) => (
                          <span
                            key={s}
                            className="text-white/70 text-xs bg-white/10 px-2 py-0.5 rounded"
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <span className="text-white/40 text-xs">Timeline</span>
                      <p className="text-white/80 text-xs mt-1">
                        {project.timeline}
                      </p>
                    </div>
                    <div>
                      <span className="text-white/40 text-xs">Budget</span>
                      <p className="text-[#d4a853] text-xs mt-1 font-medium">
                        {project.budget}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
