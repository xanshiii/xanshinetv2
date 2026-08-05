"use client";

import { useMouse } from "@/components/MouseProvider";

export default function CoordinatesTracker() {
  const { x, y, active } = useMouse();

  if (!active) return null;

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed bottom-5 right-5 z-40 font-mono text-[10px] uppercase tracking-[0.2em] text-white/35 sm:bottom-7 sm:right-7"
    >
      <div className="rounded-md border border-white/[0.08] bg-black/40 px-3 py-2 backdrop-blur-sm">
        <span className="text-white/25">pos </span>
        <span className="tabular-nums text-white/55">
          ({Math.round(x)}, {Math.round(y)})
        </span>
      </div>
    </div>
  );
}
