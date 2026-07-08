"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowDown, ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[calc(100svh-108px)] overflow-hidden bg-black text-white">
      <motion.img
        src="/images/hero-lounge.jpg"
        alt="Warm modern lounge interior"
        className="absolute inset-0 h-full w-full object-cover"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(0,0,0,.62),rgba(0,0,0,.1)_62%,rgba(0,0,0,.15))]" />
      <div className="relative mx-auto flex min-h-[calc(100svh-108px)] max-w-[1600px] flex-col justify-end px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
        <motion.div initial={{ opacity: 0, y: 35 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .35, duration: .9, ease: [0.22, 1, 0.36, 1] }} className="max-w-4xl">
          <p className="eyebrow text-white/75">New collection · 2026</p>
          <h1 className="mt-5 text-[clamp(3.2rem,8.5vw,8.8rem)] font-light leading-[.82] tracking-[-.055em]">Live with<br />intention.</h1>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/furniture" className="button-light">Explore the collection <ArrowRight size={17} /></Link>
            <Link href="/design-service" className="button-ghost-light">Meet a designer</Link>
          </div>
        </motion.div>
        <div className="mt-12 flex items-end justify-between border-t border-white/25 pt-5 text-xs uppercase tracking-[.16em] text-white/70"><span>Contemporary furniture<br className="sm:hidden" /> for modern living</span><span className="flex items-center gap-2">Scroll <ArrowDown size={14} /></span></div>
      </div>
    </section>
  );
}
