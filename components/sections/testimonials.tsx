"use client";

import { Star } from "lucide-react";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";

const testimonials = [
  { quote: "Expecto made my international work trip completely seamless. From visas to flights, they handled everything with absolute professional precision.", name: "Ananya Sharma", role: "Software Engineer, Google", initial: "A" },
  { quote: "The corporate travel services are unmatched. They understand the value of time and provide a level of service that is truly premium.", name: "Rahul Malhotra", role: "CEO, TechSphere", initial: "R" },
  { quote: "The curated tours are something else. They find hidden gems that make every trip truly unforgettable.", name: "Priya Patel", role: "Travel Enthusiast", initial: "P" },
  { quote: "Every detail felt considered, from lounge access to the final hotel transfer. It felt expensive in the best possible way.", name: "Karan Mehta", role: "Founder", initial: "K" }
];

export function Testimonials() {
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="section-padding relative overflow-hidden bg-[#060B14]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(56,189,248,0.16),transparent_32rem)]" />
      <div className="container relative">
        <SectionHeading eyebrow="Traveler stories" title="What Our Travelers Say" description="Premium glass testimonials with the same dark trust moment from your reference, elevated for a world-class brand." />
      </div>
      <div className="mt-14 flex gap-5 overflow-hidden">
        <div className="flex min-w-max animate-marquee gap-5">
          {doubled.map((item, index) => (
            <Card key={`${item.name}-${index}`} className="w-[21rem] shrink-0 rounded-[2rem] p-7 md:w-[26rem]">
              <div className="mb-8 flex gap-1 text-rose-300">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="text-xl font-bold italic leading-9 text-white">&ldquo;{item.quote}&rdquo;</p>
              <div className="mt-9 flex items-center gap-4">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-rose-300 to-red-500 text-xl font-black text-slate-950 shadow-glow">{item.initial}</div>
                <div>
                  <p className="font-black text-white">{item.name}</p>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-400">{item.role}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
