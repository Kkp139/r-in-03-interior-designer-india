"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Question {
  id: number;
  question: string;
  options: { label: string; value: string; color: string; desc: string }[];
}

const questions: Question[] = [
  {
    id: 1,
    question: "Which texture speaks to you?",
    options: [
      { label: "Smooth Concrete", value: "modern", color: "bg-slate-400", desc: "Raw & refined" },
      { label: "Rich Velvet", value: "classic", color: "bg-purple-800", desc: "Luxurious & warm" },
      { label: "Handwoven Jute", value: "indian", color: "bg-amber-700", desc: "Natural & earthy" },
      { label: "Brushed Steel", value: "industrial", color: "bg-zinc-500", desc: "Bold & utilitarian" },
    ],
  },
  {
    id: 2,
    question: "Which colour palette feels like home?",
    options: [
      { label: "White & Greige", value: "modern", color: "bg-stone-200", desc: "Clean & airy" },
      { label: "Navy & Gold", value: "classic", color: "bg-blue-900", desc: "Regal & timeless" },
      { label: "Terracotta & Sage", value: "indian", color: "bg-orange-700", desc: "Warm & organic" },
      { label: "Charcoal & Rust", value: "industrial", color: "bg-gray-700", desc: "Urban & edgy" },
    ],
  },
  {
    id: 3,
    question: "Pick your furniture style.",
    options: [
      { label: "Low-profile sofa", value: "modern", color: "bg-slate-600", desc: "Sleek & minimal" },
      { label: "Chesterfield", value: "classic", color: "bg-amber-900", desc: "Classic button-tufted" },
      { label: "Carved wood", value: "indian", color: "bg-yellow-800", desc: "Heritage craftsmanship" },
      { label: "Steel & leather", value: "industrial", color: "bg-neutral-700", desc: "Factory-inspired" },
    ],
  },
  {
    id: 4,
    question: "Your ideal space feeling?",
    options: [
      { label: "Calm & uncluttered", value: "modern", color: "bg-teal-600", desc: "Zen clarity" },
      { label: "Opulent & layered", value: "classic", color: "bg-red-900", desc: "Rich & abundant" },
      { label: "Cosy & spirited", value: "indian", color: "bg-orange-600", desc: "Vibrant & lived-in" },
      { label: "Raw & dramatic", value: "industrial", color: "bg-zinc-700", desc: "Statement making" },
    ],
  },
  {
    id: 5,
    question: "Your go-to lighting choice?",
    options: [
      { label: "Recessed LED strips", value: "modern", color: "bg-sky-700", desc: "Invisible & sharp" },
      { label: "Crystal chandelier", value: "classic", color: "bg-yellow-600", desc: "Grand & glowing" },
      { label: "Brass pendant lamps", value: "indian", color: "bg-amber-600", desc: "Warm & artisanal" },
      { label: "Industrial bulbs", value: "industrial", color: "bg-stone-600", desc: "Exposed & bold" },
    ],
  },
];

const styleProfiles: Record<
  string,
  { name: string; desc: string; tips: string[] }
> = {
  modern: {
    name: "Modern Minimal",
    desc: "You love clean lines, purposeful spaces, and the beauty of restraint. Your ideal home breathes.",
    tips: ["Monochrome palette with one bold accent", "Hidden storage everywhere", "Statement lighting over clutter"],
  },
  classic: {
    name: "Classic Luxury",
    desc: "You appreciate timeless elegance, rich materials, and spaces that feel grand and curated.",
    tips: ["Invest in one hero furniture piece", "Layer rugs and textiles", "Symmetry in furniture layout"],
  },
  indian: {
    name: "Contemporary Indian",
    desc: "You blend modern sensibilities with the warmth of Indian heritage — vibrant, personal, and deeply expressive.",
    tips: ["Earthy tones as base, bright pops as accents", "Handcrafted art and objects", "Indoor plants and natural light"],
  },
  industrial: {
    name: "Industrial Chic",
    desc: "You love raw, honest spaces. Exposed structures, functional art, and urban grit speak to you.",
    tips: ["Expose brick or concrete surfaces", "Mix metals — copper, iron, steel", "Go tall with loft-style shelving"],
  },
};

export default function StyleQuiz() {
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<string | null>(null);

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    if (currentQ < questions.length - 1) {
      setAnswers(newAnswers);
      setCurrentQ(currentQ + 1);
    } else {
      const counts: Record<string, number> = {};
      newAnswers.forEach((a) => {
        counts[a] = (counts[a] || 0) + 1;
      });
      const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
      setResult(top);
    }
  };

  const reset = () => {
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
  };

  const whatsappUrl = result
    ? `https://wa.me/919876543210?text=Hi%20Neha%2C%20I%20took%20the%20style%20quiz%20and%20got%20${encodeURIComponent(styleProfiles[result]?.name || "")}%20as%20my%20style%20match.%20I%27d%20love%20to%20discuss%20my%20project!`
    : "";

  return (
    <section className="py-20 bg-[#faf9f7]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-12"
        >
          <span className="text-[#d4a853] text-sm font-semibold uppercase tracking-widest">
            Interactive
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] mt-3 mb-4">
            Find Your Design Style
          </h2>
          <p className="text-[#1c1917]/60">
            5 quick visual questions — discover what your ideal home looks like.
          </p>
        </motion.div>

        <div className="bg-white rounded-2xl shadow-xl p-6 sm:p-10 border border-[#1c1917]/5">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={currentQ}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35, ease: "easeOut" as const }}
              >
                {/* Progress */}
                <div className="flex gap-1.5 mb-8">
                  {questions.map((_, i) => (
                    <div
                      key={i}
                      className={`h-1 flex-1 rounded-full transition-colors duration-300 ${
                        i <= currentQ ? "bg-[#d4a853]" : "bg-[#1c1917]/10"
                      }`}
                    />
                  ))}
                </div>

                <p className="text-[#1c1917]/50 text-xs uppercase tracking-widest mb-2">
                  Question {currentQ + 1} of {questions.length}
                </p>
                <h3 className="text-[#1c1917] font-bold text-xl sm:text-2xl mb-8">
                  {questions[currentQ].question}
                </h3>

                <div className="grid grid-cols-2 gap-4">
                  {questions[currentQ].options.map((opt) => (
                    <button
                      key={opt.value + opt.label}
                      onClick={() => handleAnswer(opt.value)}
                      className="group border-2 border-[#1c1917]/10 hover:border-[#d4a853] rounded-xl p-4 text-left transition-all duration-200 hover:shadow-md"
                    >
                      <div
                        className={`${opt.color} w-10 h-10 rounded-lg mb-3 transition-transform duration-200 group-hover:scale-110`}
                      />
                      <p className="font-semibold text-[#1c1917] text-sm">
                        {opt.label}
                      </p>
                      <p className="text-[#1c1917]/50 text-xs mt-0.5">
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="result"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" as const }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-[#d4a853] rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="text-[#1c1917] text-2xl">✦</span>
                </div>
                <p className="text-[#d4a853] text-sm font-semibold uppercase tracking-widest mb-2">
                  Your Style Match
                </p>
                <h3 className="text-[#1c1917] font-bold text-3xl mb-4">
                  {styleProfiles[result]?.name}
                </h3>
                <p className="text-[#1c1917]/60 mb-8 max-w-md mx-auto">
                  {styleProfiles[result]?.desc}
                </p>

                <div className="text-left bg-[#faf9f7] rounded-xl p-5 mb-8">
                  <p className="text-[#1c1917] font-semibold text-sm mb-3">
                    Design Tips For You
                  </p>
                  <ul className="space-y-2">
                    {styleProfiles[result]?.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2 text-sm text-[#1c1917]/70">
                        <span className="text-[#d4a853] mt-0.5">✦</span>
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col sm:flex-row gap-3 justify-center">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-[#d4a853] text-[#1c1917] font-semibold px-6 py-3 rounded-lg hover:bg-[#c49843] transition-colors flex items-center justify-center gap-2"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    Discuss With Neha
                  </a>
                  <button
                    onClick={reset}
                    className="border border-[#1c1917]/20 text-[#1c1917]/70 px-6 py-3 rounded-lg hover:border-[#1c1917]/40 transition-colors text-sm"
                  >
                    Retake Quiz
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
