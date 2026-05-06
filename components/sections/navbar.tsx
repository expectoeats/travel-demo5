"use client";

import { AnimatePresence, motion } from "framer-motion";
import { BriefcaseBusiness, Building2, CircleUserRound, Menu, Package, Plane, ReceiptText, ShieldCheck, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Flights", icon: Plane },
  { label: "Hotels", icon: Building2 },
  { label: "Packages", icon: Package },
  { label: "Visa", icon: ShieldCheck }
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed left-0 right-0 top-4 z-50 px-4">
      <motion.nav
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          "mx-auto flex h-16 max-w-7xl items-center justify-between rounded-full px-4 transition-all duration-500 md:px-6",
          scrolled ? "glass shadow-luxe" : "bg-white/5 ring-1 ring-white/10 backdrop-blur-xl"
        )}
      >
        <a href="#" className="group flex items-center gap-2" aria-label="Expecto home">
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gradient-to-br from-rose-300 to-red-500 text-slate-950 shadow-glow">
            <Plane className="h-5 w-5" />
          </span>
          <span className="font-display text-xl font-black tracking-wide">
            EX<span className="text-rose-300">PECTO</span>
          </span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={`#${item.label.toLowerCase()}`}
              className="group relative flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold text-slate-300 transition hover:text-white"
            >
              <item.icon className="h-4 w-4 text-rose-300/80 transition group-hover:scale-110" />
              {item.label}
              {item.label === "Flights" ? <span className="absolute inset-x-5 -bottom-1 h-0.5 rounded-full bg-rose-400" /> : null}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <Button variant="ghost" size="sm" className="gap-2 text-slate-300">
            <ReceiptText className="h-4 w-4" />
            Bookings
          </Button>
          <Button variant="secondary" size="sm" className="gap-2 bg-slate-950/80 px-5">
            Account
            <CircleUserRound className="h-4 w-4" />
          </Button>
        </div>

        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setOpen(true)}
          className="grid h-11 w-11 place-items-center rounded-full bg-white/10 text-white ring-1 ring-white/10 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </button>
      </motion.nav>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] bg-slate-950/70 p-4 backdrop-blur-xl lg:hidden"
          >
            <motion.div
              initial={{ y: -24, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -24, opacity: 0, scale: 0.98 }}
              className="glass rounded-[2rem] p-5"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-display text-lg font-black">EX<span className="text-rose-300">PECTO</span></span>
                <button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="grid gap-2">
                {[...navItems, { label: "Bookings", icon: BriefcaseBusiness }].map((item) => (
                  <a key={item.label} href={`#${item.label.toLowerCase()}`} onClick={() => setOpen(false)} className="flex items-center gap-3 rounded-2xl bg-white/5 px-4 py-4 text-slate-200">
                    <item.icon className="h-5 w-5 text-rose-300" />
                    {item.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
