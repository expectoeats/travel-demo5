import { Facebook, Instagram, Linkedin, Mail, MapPin, Plane, Twitter } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/70">
      <div className="container py-12">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.8fr_0.8fr_1fr]">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-rose-400 text-slate-950">
                <Plane className="h-5 w-5" />
              </span>
              <span className="font-display text-2xl font-black">EX<span className="text-rose-300">PECTO</span></span>
            </div>
            <p className="max-w-sm leading-7 text-slate-400">A premium demo travel brand experience crafted for cinematic bookings, polished conversion, and client-ready presentation.</p>
          </div>
          <div>
            <h3 className="mb-5 font-bold text-white">Company</h3>
            <div className="grid gap-3 text-slate-400">
              <a href="#">About</a>
              <a href="#">Corporate travel</a>
              <a href="#">Curated tours</a>
              <a href="#">Support</a>
            </div>
          </div>
          <div>
            <h3 className="mb-5 font-bold text-white">Contact</h3>
            <div className="grid gap-3 text-slate-400">
              <p className="flex items-center gap-2"><Mail className="h-4 w-4 text-rose-300" /> hello@expecto.online</p>
              <p className="flex items-center gap-2"><MapPin className="h-4 w-4 text-rose-300" /> Mumbai, India</p>
            </div>
          </div>
          <div>
            <h3 className="mb-5 font-bold text-white">Newsletter</h3>
            <div className="flex rounded-full bg-white/[0.08] p-1 ring-1 ring-white/10">
              <input aria-label="Email address" placeholder="Email address" className="min-w-0 flex-1 bg-transparent px-4 text-sm text-white outline-none placeholder:text-slate-500" />
              <Button size="sm">Join</Button>
            </div>
            <div className="mt-5 flex gap-3">
              {[Instagram, Twitter, Linkedin, Facebook].map((Icon, index) => (
                <a key={index} href="#" aria-label="Social profile" className="grid h-10 w-10 place-items-center rounded-full bg-white/[0.08] text-slate-300 ring-1 ring-white/10 transition hover:bg-rose-400 hover:text-slate-950">
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row">
          <p>© 2026 Expecto. All rights reserved.</p>
          <p>
            Crafted as a premium demo by{" "}
            <a href="https://expecto.online" target="_blank" rel="noreferrer" className="font-bold text-rose-300 transition hover:text-rose-200">
              Expecto
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
}
