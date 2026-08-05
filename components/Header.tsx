"use client";

import { motion } from "framer-motion";
import { useClock } from "@/hooks/useClock";
import { useMoonPhase } from "@/hooks/useMoonPhase";

export default function Header() {
  const time = useClock();
  const moonPhase = useMoonPhase();

  return (
    <header className="flex flex-col items-center gap-3 text-center">
      <motion.h1
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        className="text-2xl font-semibold tracking-tight sm:text-[1.65rem]"
      >
        <span className="rgb-text">xanshi.net</span>
        <span className="rgb-subscript rgb-text">(v2)</span>
      </motion.h1>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.45, duration: 0.5 }}
        className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 font-mono text-[11px] uppercase tracking-[0.18em] text-white/45"
      >
        <span className="tabular-nums">[{time || "—:—:—"}]</span>
        <span className="text-white/20">·</span>
        <span>[{moonPhase || "…"}]</span>
      </motion.div>
    </header>
  );
}
