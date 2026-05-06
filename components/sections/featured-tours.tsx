"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, Clock, MapPinned, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";

const tours = [
  { name: "Arctic Glass Aurora", place: "Finland", days: "6 days", price: "₹1,92,000", image: "https://images.unsplash.com/photo-1512273222628-4daea6e55abb?auto=format&fit=crop&w=1100&q=80" },
  { name: "Aegean Private Isles", place: "Greece", days: "8 days", price: "₹2,48,000", image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=1100&q=80" },
  { name: "Kyoto Slow Luxury", place: "Japan", days: "7 days", price: "₹2,12,000", image: "https://images.unsplash.com/photo-1528360983277-13d401cdc186?auto=format&fit=crop&w=1100&q=80" }
];

export function FeaturedTours() {
  return (
    <section className="section-padding relative overflow-hidden">
      <div className="absolute inset-x-0 top-1/4 h-96 bg-rose-400/10 blur-3xl" />
      <div className="container relative">
        <SectionHeading eyebrow="Signature packages" title="Featured Luxury Tours" description="Immersive trips with curated stays, private transfers, visa support, and an itinerary rhythm that feels effortless." />
        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tours.map((tour, index) => (
            <motion.article
              key={tour.name}
              initial={{ opacity: 0, y: 44 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="group"
            >
              <Card className="overflow-hidden rounded-[2rem] p-3">
                <div className="relative h-72 overflow-hidden rounded-[1.5rem]">
                  <Image src={tour.image} alt={tour.name} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
                  <Button size="icon" className="absolute right-4 top-4">
                    <ArrowUpRight className="h-5 w-5" />
                  </Button>
                </div>
                <div className="p-4">
                  <div className="mb-4 flex items-center justify-between text-sm text-slate-300">
                    <span className="flex items-center gap-2"><MapPinned className="h-4 w-4 text-rose-300" /> {tour.place}</span>
                    <span className="flex items-center gap-2"><Clock className="h-4 w-4 text-rose-300" /> {tour.days}</span>
                  </div>
                  <h3 className="font-display text-3xl font-black text-white">{tour.name}</h3>
                  <div className="mt-5 flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.22em] text-slate-400">Starting at</p>
                      <p className="text-2xl font-black text-white">{tour.price}</p>
                    </div>
                    <span className="flex items-center gap-2 rounded-full bg-rose-400/[0.12] px-4 py-2 text-sm font-bold text-rose-200">
                      <ShieldCheck className="h-4 w-4" /> Protected
                    </span>
                  </div>
                </div>
              </Card>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
