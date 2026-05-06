"use client";

import { motion } from "framer-motion";

const stats = [
  { value: "2.5K+", label: "Happy customers" },
  { value: "350+", label: "Airlines" },
  { value: "4.5K+", label: "Destinations" },
  { value: "24/7", label: "Concierge support" }
];

export function Stats() {
  return (
    <section className="relative -mt-20 z-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
        className="glass luxury-border mx-auto grid max-w-6xl grid-cols-2 gap-4 rounded-[2rem] p-5 md:grid-cols-4 md:p-8"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-[1.5rem] bg-white/[0.04] px-4 py-7 text-center">
            <p className="font-display text-4xl font-black text-white md:text-6xl">{stat.value}</p>
            <p className="mt-3 text-[0.68rem] font-bold uppercase tracking-[0.35em] text-slate-400">{stat.label}</p>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
