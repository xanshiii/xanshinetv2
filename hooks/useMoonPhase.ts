"use client";

import { useEffect, useState } from "react";

const MOON_PHASES = [
  "New Moon",
  "Waxing Crescent",
  "First Quarter",
  "Waxing Gibbous",
  "Full Moon",
  "Waning Gibbous",
  "Last Quarter",
  "Waning Crescent",
] as const;

/** Approximate moon phase from date (Conway's algorithm simplified). */
function getMoonPhase(date: Date): (typeof MOON_PHASES)[number] {
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  const r = year % 100;
  const c = Math.floor(year / 100);
  const s = Math.floor((c - 17) / 25);
  const e = Math.floor((32 + 2 * s + 2 * Math.floor(r / 4) - c) % 7);
  const a = Math.floor((19 * (year % 19) + c - s - e + 15) % 30);
  const b = Math.floor((32 + 2 * e + 2 * Math.floor(r / 4) - a - r) % 7);
  const phase = (a + b - 7 * Math.floor((month + 9) / 12) + day + month) % 30;

  const index = Math.floor((phase / 29.53) * 8) % 8;
  return MOON_PHASES[index];
}

export function useMoonPhase(): string {
  const [phase, setPhase] = useState<string>("");

  useEffect(() => {
    const update = () => setPhase(getMoonPhase(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);

  return phase;
}
