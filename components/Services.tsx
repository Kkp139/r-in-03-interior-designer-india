"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "📐",
    name: "Space Planning",
    price: "₹50/sqft",
    description:
      "Optimised floor plan design ensuring every square foot of your home or office is purposefully used.",
    includes: [
      "2D floor plan drawings",
      "Furniture placement guide",
      "Traffic flow analysis",
      "Zoning recommendations",
    ],
  },
  {
    icon: "🏠",
    name: "Full Interior Design",
    price: "₹250 – ₹500/sqft",
    description:
      "End-to-end interior design from concept to completion — including mood boards, material selection, and execution supervision.",
    includes: [
      "Concept & mood board",
      "Material & colour palette",
      "Furniture sourcing",
      "Contractor coordination",
      "Site supervision",
    ],
    featured: true,
  },
  {
    icon: "🍳",
    name: "Modular Kitchen Design",
    price: "₹1.5L onwards",
    description:
      "Beautiful, functional kitchens with premium hardware, smart storage solutions, and durable finishes.",
    includes: [
      "3D kitchen rendering",
      "German hardware specification",
      "Counter-top selection",
      "Appliance placement",
      "Lighting design",
    ],
  },
  {
    icon: "🏢",
    name: "Office Interior",
    price: "₹300/sqft",
    description:
      "Productive, brand-aligned workspaces that attract talent and impress clients — from startups to enterprises.",
    includes: [
      "Brand-aligned design language",
      "Workstation layout",
      "Cabin & meeting room design",
      "Acoustic planning",
      "Signage & wayfinding",
    ],
  },
  {
    icon: "🖥️",
    name: "3D Visualization",
    price: "₹5,000/room",
    description:
      "Photo-realistic renders of your space before a single nail is driven — see it, love it, then build it.",
    includes: [
      "3 high-res render views",
      "Lighting simulation",
      "Material & colour options",
      "Walkthrough video on request",
    ],
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-20 bg-[#faf9f7]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" as const }}
          className="text-center mb-14"
        >
          <span className="text-[#d4a853] text-sm font-semibold uppercase tracking-widest">
            What We Offer
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#1c1917] mt-3 mb-4">
            Services &amp; Pricing
          </h2>
          <p className="text-[#1c1917]/60 max-w-xl mx-auto">
            Transparent pricing. No hidden costs. Every service is tailored to
            your project scale and budget.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => (
            <motion.div
              key={service.name}
              variants={cardVariants}
              className={`relative rounded-xl p-6 flex flex-col transition-shadow duration-300 hover:shadow-xl ${
                service.featured
                  ? "bg-[#1c1917] text-white border border-[#d4a853]/30"
                  : "bg-white border border-[#1c1917]/8"
              }`}
            >
              {service.featured && (
                <div className="absolute -top-3 left-6">
                  <span className="bg-[#d4a853] text-[#1c1917] text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-3xl mb-4">{service.icon}</div>
              <h3
                className={`font-bold text-lg mb-1 ${service.featured ? "text-white" : "text-[#1c1917]"}`}
              >
                {service.name}
              </h3>
              <p className="text-[#d4a853] font-bold text-xl mb-3">
                {service.price}
              </p>
              <p
                className={`text-sm mb-5 flex-grow ${service.featured ? "text-white/70" : "text-[#1c1917]/60"}`}
              >
                {service.description}
              </p>

              <ul className="space-y-1.5 mb-6">
                {service.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm">
                    <span className="text-[#d4a853] mt-0.5 text-xs">✦</span>
                    <span
                      className={service.featured ? "text-white/80" : "text-[#1c1917]/70"}
                    >
                      {item}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`text-center text-sm font-semibold py-2.5 rounded-lg transition-colors ${
                  service.featured
                    ? "bg-[#d4a853] text-[#1c1917] hover:bg-[#c49843]"
                    : "border border-[#1c1917]/20 text-[#1c1917] hover:border-[#d4a853] hover:text-[#d4a853]"
                }`}
              >
                Get a Quote
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
