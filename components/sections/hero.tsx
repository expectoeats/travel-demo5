"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, MapPin, Plane, Search, Sparkles, UsersRound } from "lucide-react";
import { MagneticButton } from "@/components/motion/magnetic-button";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

const heroImage = "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=2400&q=85";

export function Hero() {
  return (
    <section className="relative min-h-[980px] overflow-hidden pb-24 pt-28 md:min-h-[1040px] md:pt-32">
      <div className="absolute inset-0">
        <Image src={heroImage} alt="Cinematic mountain lake at sunrise" fill priority sizes="100vw" className="scale-105 object-cover masked-bottom" />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-slate-950/50 to-[#0B1220]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(56,189,248,0.18),transparent_34%),linear-gradient(to_right,rgba(2,6,23,0.55),transparent,rgba(2,6,23,0.55))]" />
      </div>

      <div className="container relative z-10">
        <div className="grid items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex max-w-4xl flex-col items-start text-left">
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08 } }
            }}
            className="font-display text-5xl font-black leading-[0.94] tracking-normal text-white sm:text-6xl md:text-7xl xl:text-[6.6rem]"
          >
            {["Your Dream,", "Expecto Away."].map((line, index) => (
              <motion.span
                key={line}
                variants={{
                  hidden: { y: 80, opacity: 0, filter: "blur(14px)" },
                  visible: { y: 0, opacity: 1, filter: "blur(0px)" }
                }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className={index === 1 ? "block text-gradient animate-shimmer" : "block"}
              >
                {line}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-8 max-w-2xl text-lg font-medium leading-8 text-slate-200 md:text-xl"
          >
            Seamless global flights, luxury stays, visas, and private itineraries crafted with professional precision.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.05 }}
            className="mt-9 flex flex-col gap-4 sm:flex-row"
          >
            <MagneticButton>
              <Button size="lg" className="gap-3">
                Plan a premium trip
                <ArrowRight className="h-5 w-5" />
              </Button>
            </MagneticButton>
            <Button size="lg" variant="secondary" className="gap-3">
              <Sparkles className="h-5 w-5 text-rose-300" />
              Explore curated tours
            </Button>
          </motion.div>
        </div>

        <div className="relative hidden min-h-[34rem] lg:block">
          <div className="absolute left-8 top-8 h-72 w-72 rounded-full bg-rose-400/20 blur-3xl" />
          <div className="absolute right-8 top-0 h-72 w-72 rounded-full bg-red-500/10 blur-3xl" />

          <div className="glass luxury-border absolute right-4 top-8 w-[25rem] rounded-[2rem] p-4 shadow-luxe">
            <div className="relative h-56 overflow-hidden rounded-[1.5rem]">
              <Image
                src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff?auto=format&fit=crop&w=1000&q=85"
                alt="Luxury travel itinerary preview"
                fill
                sizes="420px"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/82 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-xs font-bold uppercase tracking-[0.28em] text-rose-200">Signature escape</p>
                <h3 className="mt-2 font-display text-3xl font-black text-white">Swiss Alpine Week</h3>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                ["₹1.8L", "Budget"],
                ["7D", "Duration"],
                ["4.9", "Rating"]
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl bg-white/[0.08] p-3 text-center ring-1 ring-white/10">
                  <p className="text-lg font-black text-white">{value}</p>
                  <p className="mt-1 text-[0.62rem] font-bold uppercase tracking-[0.2em] text-slate-400">{label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 70, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="glass luxury-border mx-auto mt-16 max-w-6xl rounded-[2.25rem] p-4 md:p-6"
          id="flights"
        >
          <Tabs defaultValue="flights" className="text-center">
            <TabsList className="mx-auto mb-7 grid w-full grid-cols-4 rounded-[1.35rem] md:w-auto md:grid-cols-4">
              {["Flights", "Hotels", "Packages", "Visa"].map((item) => (
                <TabsTrigger key={item} value={item.toLowerCase()}>{item}</TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          <div className="grid gap-4 lg:grid-cols-[1.1fr_1.1fr_0.95fr_0.95fr_auto]">
            {[
              { icon: MapPin, label: "From", title: "Mumbai", meta: "BOM Chhatrapati Shivaji" },
              { icon: Plane, label: "To", title: "Lucknow", meta: "LKO Amausi" },
              { icon: CalendarDays, label: "Departure", title: "11 May, 2026", meta: "Flexible dates" },
              { icon: UsersRound, label: "Travelers", title: "1 Traveler", meta: "Economy class" }
            ].map((field) => (
              <div key={field.label} className="rounded-[1.5rem] bg-white/[0.08] p-5 text-left ring-1 ring-white/10 transition hover:bg-white/[0.12]">
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-[0.25em] text-rose-200">{field.label}</span>
                  <field.icon className="h-4 w-4 text-slate-400" />
                </div>
                <p className="text-2xl font-black text-white">{field.title}</p>
                <p className="mt-1 text-sm text-slate-400">{field.meta}</p>
              </div>
            ))}
            <MagneticButton className="min-h-20 lg:min-h-full">
              <Button
                className="group h-full  w-full rounded-[1.5rem] border border-rose-200/45 bg-gradient-to-br from-rose-400 via-rose-500 to-pink-500 px-7 text-slate-950 shadow-[0_20px_45px_-22px_rgba(244,63,94,0.95)] transition-all duration-300 hover:-translate-y-0.5 hover:from-rose-300 hover:via-rose-400 hover:to-pink-400 hover:shadow-[0_28px_55px_-22px_rgba(244,63,94,1)] focus-visible:ring-2 focus-visible:ring-rose-200/70 px-14"
                size="lg"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white/30 ring-1 ring-white/55 transition-transform duration-300 group-hover:scale-105">
                  <Search className="h-5 w-5" />
                </span>
              </Button>
            </MagneticButton>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
