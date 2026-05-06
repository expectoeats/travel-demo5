"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SectionHeading } from "@/components/site/section-heading";

const images = [
  { src: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=900&q=80", className: "md:row-span-2" },
  { src: "https://images.unsplash.com/photo-1518684079-3c830dcef090?auto=format&fit=crop&w=900&q=80", className: "" },
  { src: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=900&q=80", className: "" },
  { src: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80", className: "md:row-span-2" },
  { src: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=900&q=80", className: "" },
  { src: "https://images.unsplash.com/photo-1512100356356-de1b84283e18?auto=format&fit=crop&w=900&q=80", className: "" }
];

export function Gallery() {
  return (
    <section className="section-padding">
      <div className="container">
        <SectionHeading eyebrow="Travel gallery" title="Cinematic Moments, Curated" description="A masonry gallery with immersive hover zooms to make the agency feel visual, premium, and alive." />
        <div className="mt-14 grid auto-rows-[16rem] gap-5 md:grid-cols-3">
          {images.map((item, index) => (
            <motion.div
              key={item.src}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.75, delay: index * 0.05 }}
              className={`group relative overflow-hidden rounded-[2rem] shadow-luxe ${item.className}`}
            >
              <Image src={item.src} alt="Curated travel gallery" fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
              <div className="absolute inset-0 bg-slate-950/10 transition group-hover:bg-slate-950/35" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
