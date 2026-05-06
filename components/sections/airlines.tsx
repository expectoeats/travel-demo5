"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/site/section-heading";

const airlines = [
  { tag: "Heritage", name: "Air India", route: "New Delhi", price: "₹5,500", image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=900&q=80" },
  { tag: "Efficient", name: "IndiGo", route: "Bengaluru", price: "₹4,200", image: "https://images.unsplash.com/photo-1556388158-158ea5ccacbd?auto=format&fit=crop&w=900&q=80" },
  { tag: "Premium", name: "Vistara", route: "Mumbai", price: "₹4,800", image: "https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&w=900&q=80" },
  { tag: "Modern", name: "Akasa Air", route: "Ahmedabad", price: "₹3,500", image: "https://images.unsplash.com/photo-1542296332-2e4473faf563?auto=format&fit=crop&w=900&q=80" }
];

export function Airlines() {
  return (
    <section className="section-padding pt-0">
      <div className="container">
        <SectionHeading eyebrow="Fly refined" title="Popular Airlines" description="Best carriers, clean fare visibility, and a premium comparison surface for high-intent travelers." />
        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {airlines.map((airline, index) => (
            <motion.article
              key={airline.name}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: index * 0.08 }}
              className="group relative h-[24rem] overflow-hidden rounded-[2rem]"
            >
              <Image src={airline.image} alt={airline.name} fill sizes="(min-width: 1280px) 25vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-slate-950/20 to-slate-950/90" />
              <div className="absolute left-5 top-5 rounded-full bg-white/[0.15] px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.26em] text-white backdrop-blur-xl">{airline.tag}</div>
              <div className="absolute bottom-0 p-6">
                <h3 className="font-display text-3xl font-black text-white">{airline.name}</h3>
                <p className="mt-1 text-xs font-bold uppercase tracking-[0.2em] text-slate-300">{airline.route}</p>
                <p className="mt-2 text-lg font-black text-white">From {airline.price}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
