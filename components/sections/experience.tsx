"use client";

import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Compass, Mountain, Waves } from "lucide-react";
import { useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !imageRef.current) return;

    const context = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: -12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true
        }
      });
    }, sectionRef);

    return () => context.revert();
  }, []);

  return (
    <section ref={sectionRef} className="section-padding relative overflow-hidden">
      <div className="container">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.38em] text-rose-300">Experience design</p>
            <h2 className="font-display text-5xl font-black leading-tight text-white md:text-7xl">Travel that feels choreographed.</h2>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-300">
              From a corporate work trip to a once-in-a-lifetime escape, every touchpoint is coordinated: flights, visas, stays, transfers, local experts, and real-time assistance.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {[
                { icon: Compass, label: "Curated routes" },
                { icon: Mountain, label: "Private escapes" },
                { icon: Waves, label: "Slow luxury" }
              ].map((item) => (
                <div key={item.label} className="rounded-2xl bg-white/[0.07] p-4 ring-1 ring-white/10">
                  <item.icon className="mb-4 h-5 w-5 text-rose-300" />
                  <p className="text-sm font-bold text-white">{item.label}</p>
                </div>
              ))}
            </div>
            <Button className="mt-9">Build my itinerary</Button>
          </div>

          <div className="relative min-h-[42rem] overflow-hidden rounded-[2.25rem] shadow-luxe">
            <div ref={imageRef} className="absolute -inset-10">
              <Image src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=85" alt="Luxury tropical travel experience" fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/20" />
            <div className="glass absolute bottom-6 left-6 right-6 rounded-[1.5rem] p-5">
              <p className="text-sm font-bold uppercase tracking-[0.28em] text-rose-200">Live itinerary</p>
              <p className="mt-3 text-3xl font-black text-white">Maldives arrival confirmed</p>
              <p className="mt-2 text-slate-300">Seaplane transfer, villa check-in, sunset dining.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
