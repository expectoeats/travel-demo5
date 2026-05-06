"use client";

import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

gsap.registerPlugin(ScrollTrigger);

export function SiteEffects() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const cursorX = useMotionValue(-120);
  const cursorY = useMotionValue(-120);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const move = (event: MouseEvent) => {
      cursorX.set(event.clientX - 240);
      cursorY.set(event.clientY - 240);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [cursorX, cursorY]);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 950);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      <motion.div className="fixed left-0 top-0 z-[100] h-1 origin-left bg-gradient-to-r from-rose-300 via-red-400 to-rose-500" style={{ scaleX }} />
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed z-40 hidden h-[30rem] w-[30rem] rounded-full bg-rose-400/[0.14] blur-3xl lg:block"
        style={{ x: cursorX, y: cursorY }}
      />
      <AnimatePresence>
        {loading ? (
          <motion.div
            className="fixed inset-0 z-[120] grid place-items-center bg-[#050914]"
            exit={{ opacity: 0, filter: "blur(14px)" }}
            transition={{ duration: 0.7, ease: "easeInOut" }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="mx-auto mb-6 h-14 w-14 rounded-2xl bg-rose-400 p-3 shadow-glow">
                <div className="h-full w-full rounded-xl border-2 border-slate-950" />
              </div>
              <p className="text-xs font-bold uppercase tracking-[0.45em] text-slate-300">Expecto</p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
