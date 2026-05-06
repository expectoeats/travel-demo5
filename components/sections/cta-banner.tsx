"use client";

import { ArrowRight, Sparkles } from "lucide-react";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Reveal } from "@/components/motion/reveal";
import { Button } from "@/components/ui/button";

export function CtaBanner() {
  return (
    <section className="px-4 pb-24">
      <Reveal className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-radial-luxe p-8 shadow-luxe ring-1 ring-white/10 md:p-14">
        <div className="relative">
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-4 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.34em] text-rose-200">
                <Sparkles className="h-4 w-4" />
                Premium concierge
              </p>
              <h2 className="font-display text-4xl font-black leading-tight text-white md:text-6xl">Ready for a trip that feels effortless?</h2>
              <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">Tell us where you want to go. Expecto will shape the route, stay, visa, transfers, and moments into one polished journey.</p>
            </div>
            <MagneticButton>
              <Button size="lg" className="gap-3">
                Start planning
                <ArrowRight className="h-5 w-5" />
              </Button>
            </MagneticButton>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
