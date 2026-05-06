"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CreditCard, Headphones, Search, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Card } from "@/components/ui/card";
import { SectionHeading } from "@/components/site/section-heading";

const reasons = [
  { icon: Search, title: "Pay What You See", copy: "Transparent fares with no hidden fees, zero convenience surprises, and quote clarity before you book." },
  { icon: ShieldCheck, title: "Visa Confidence", copy: "Expert documentation checks and guided processing for complex international travel." },
  { icon: Headphones, title: "Human Concierge", copy: "Round-the-clock support for route changes, upgrades, special requests, and urgent help." },
  { icon: CreditCard, title: "Smart Corporate Billing", copy: "Clean invoices, GST-ready records, traveler policies, and premium reporting for teams." }
];

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-white/[0.03]">
      <div className="container">
        <SectionHeading eyebrow="Happy customers" title="Explore More. Spend Less." description="The same trust-led flow from your reference, now redesigned as a polished premium service story." />
        <div className="mt-14 grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <Reveal key={reason.title} delay={index * 0.06}>
                <Card className="h-full rounded-[2rem] p-7 transition duration-300 hover:-translate-y-2 hover:bg-white/[0.1]">
                  <div className="mb-8 grid h-14 w-14 place-items-center rounded-2xl bg-rose-400/[0.12] text-rose-200 ring-1 ring-rose-200/20">
                    <reason.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display text-2xl font-black text-white">{reason.title}</h3>
                  <p className="mt-4 leading-7 text-slate-300">{reason.copy}</p>
                </Card>
              </Reveal>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2"
          >
            {[
              "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=900&q=80"
            ].map((image, index) => (
              <div key={image} className="relative min-h-[24rem] overflow-hidden rounded-[2rem] shadow-luxe xl:mt-16 [&:first-child]:mt-0">
                <Image src={image} alt={`Happy Expecto customers ${index + 1}`} fill sizes="(min-width: 1280px) 25vw, 100vw" className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
