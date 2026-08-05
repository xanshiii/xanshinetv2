"use client";

import { motion } from "framer-motion";

interface NextControlProps {
  onNext: () => void;
  disabled?: boolean;
}

export default function NextControl({ onNext, disabled }: NextControlProps) {
  return (
    <motion.button
      type="button"
      onClick={onNext}
      disabled={disabled}
      aria-label="Next message"
      whileHover={{ scale: 1.04, opacity: 1 }}
      whileTap={{ scale: 0.96 }}
      initial={{ opacity: 0, x: 12 }}
      animate={{ opacity: 0.55, x: 0 }}
      transition={{ delay: 0.7, duration: 0.5 }}
      className="group absolute -right-1 top-1/2 z-10 flex h-28 w-10 -translate-y-1/2 cursor-pointer items-center justify-center disabled:cursor-not-allowed disabled:opacity-30 sm:-right-2"
    >
      <span
        aria-hidden
        className="select-none font-mono text-[10px] uppercase tracking-[0.35em] text-white/50 transition-colors group-hover:text-white/80"
        style={{ writingMode: "vertical-rl", textOrientation: "mixed" }}
      >
        Next
      </span>
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="absolute -bottom-1 h-4 w-4 rotate-90 text-white/40 transition-colors group-hover:text-white/70"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </motion.button>
  );
}
