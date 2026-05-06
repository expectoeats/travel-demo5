"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Star } from "lucide-react";
import { SectionHeading } from "@/components/site/section-heading";

const destinations = [
  { city: "London", from: "₹48,000", rating: "4.9", image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=900&q=80" },
  { city: "Dubai", from: "₹22,500", rating: "4.8", image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=900&q=80" },
  { city: "Singapore", from: "₹18,000", rating: "4.9", image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80" },
  { city: "New York", from: "₹75,900", rating: "4.7", image: "https://images.unsplash.com/photo-1538970272646-f61fabb3a8a2?auto=format&fit=crop&w=900&q=80" }
];

export function Destinations() {
  return (
    <section id="packages" className="section-padding">
      <div className="container">
        <SectionHeading eyebrow="Explore the world" title="Popular Flight Routes" description="Top picks for your next professional escape, redesigned with luxury clarity and fast booking intent." />

        <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {destinations.map((item, index) => (
            <motion.article
              key={item.city}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -10 }}
              className="group relative h-[28rem] overflow-hidden rounded-[2rem] bg-slate-900 shadow-luxe"
            >
              <Image src={item.image} alt={`${item.city} skyline`} fill sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/5 via-slate-950/25 to-slate-950/92" />
              <div className="absolute left-5 right-5 top-5 flex items-center justify-between">
                <span className="rounded-full bg-white/[0.15] px-3 py-2 text-[0.65rem] font-bold uppercase tracking-[0.25em] text-white backdrop-blur-xl">Popular route</span>
                <span className="flex items-center gap-1 rounded-full bg-slate-950/50 px-3 py-2 text-sm font-bold text-white backdrop-blur-xl">
                  <Star className="h-4 w-4 fill-rose-300 text-rose-300" />
                  {item.rating}
                </span>
              </div>
              <div className="absolute inset-x-0 bottom-0 p-6">
                <h3 className="font-display text-4xl font-black text-white">{item.city}</h3>
                <p className="mt-2 text-xs font-bold uppercase tracking-[0.26em] text-rose-200">Starting from</p>
                <div className="mt-1 flex items-end justify-between">
                  <p className="text-2xl font-black text-white">{item.from}</p>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-white text-slate-950 transition group-hover:rotate-[-35deg]">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
