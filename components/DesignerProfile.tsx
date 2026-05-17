"use client";

import { motion } from "framer-motion";

const awards = [
  { year: "2024", award: "Best Residential Interior — Elle Decor India" },
  { year: "2023", award: "Rising Designer of the Year — AD India Awards" },
  { year: "2022", award: "Top 30 Under 35 Designers — Architectural Digest India" },
  { year: "2021", award: "Excellence in Kitchen Design — IDS Mumbai" },
  { year: "2020", award: "Best Contemporary Home — Design Pinnacle Awards" },
];

const credentials = [
  "NIFT Graduate, Interior Design (2016)",
  "Certified Green Interior Designer",
  "Member, Institute of Indian Interior Designers (IIID)",
  "Featured in Architectural Digest India (3x)",
  "Guest Faculty, Rachna Sansad Mumbai",
];

export default function DesignerProfile() {
  return (
    <section id="designer" className="py-20 bg-[#1c1917]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
            className="relative"
          >
            <div className="relative h-[480px] rounded-2xl overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#d4a853]/20 via-[#1c1917] to-[#d4a853]/10" />
              {/* Decorative portrait placeholder */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-40 h-40 rounded-full bg-[#d4a853]/20 border-2 border-[#d4a853]/40 flex items-center justify-center">
                  <span className="text-[#d4a853] text-5xl font-bold">NK</span>
                </div>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#1c1917] via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <p className="text-[#d4a853] text-sm font-semibold">
                  Neha Kapoor
                </p>
                <p className="text-white/50 text-xs">
                  Principal Designer, Prism Interiors
                </p>
              </div>
            </div>

            {/* Quote card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" as const }}
              className="absolute -bottom-6 -right-4 bg-[#d4a853] rounded-xl p-5 max-w-xs shadow-xl"
            >
              <p className="text-[#1c1917] text-sm font-semibold italic leading-relaxed">
                &ldquo;A beautiful space is not just aesthetics — it&apos;s the
                feeling it gives you every time you walk through the door.&rdquo;
              </p>
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: "easeOut" as const }}
            className="lg:pl-8 mt-8 lg:mt-0"
          >
            <span className="text-[#d4a853] text-sm font-semibold uppercase tracking-widest">
              About the Designer
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-6">
              Neha Kapoor
            </h2>

            <p className="text-white/70 mb-4 leading-relaxed">
              With over 8 years of transforming spaces across Mumbai, Pune, and
              Ahmedabad, Neha Kapoor has earned a reputation for interiors that
              are both visually stunning and deeply personal.
            </p>
            <p className="text-white/70 mb-8 leading-relaxed">
              A NIFT graduate and three-time Architectural Digest India feature,
              Neha believes every home is a canvas — and every client, a
              collaborator. Her process begins with listening before designing.
            </p>

            {/* Credentials */}
            <div className="mb-8">
              <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
                Credentials
              </h3>
              <ul className="space-y-2">
                {credentials.map((c) => (
                  <li key={c} className="flex items-start gap-2 text-sm text-white/60">
                    <span className="text-[#d4a853] mt-0.5 text-xs flex-shrink-0">
                      ✦
                    </span>
                    {c}
                  </li>
                ))}
              </ul>
            </div>

            {/* Awards */}
            <div>
              <h3 className="text-white font-semibold mb-3 text-sm uppercase tracking-wider">
                Awards &amp; Recognition
              </h3>
              <div className="space-y-2">
                {awards.map((a) => (
                  <div
                    key={a.award}
                    className="flex gap-4 items-start border-b border-white/8 pb-2"
                  >
                    <span className="text-[#d4a853] font-bold text-sm min-w-[40px]">
                      {a.year}
                    </span>
                    <span className="text-white/60 text-sm">{a.award}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
