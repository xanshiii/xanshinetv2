"use client";

import { useEffect, useRef, useState } from "react";

const BASE_HZ = 432;
const HZ_STEP = 200;
const LERP_SPEED = 2.2;

export function frequencyForSlide(slideIndex: number): number {
  return BASE_HZ + slideIndex * HZ_STEP;
}

interface OscilloscopeProps {
  slideIndex: number;
}

export default function Oscilloscope({ slideIndex }: OscilloscopeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const currentHzRef = useRef(0);
  const targetHzRef = useRef(BASE_HZ);
  const phaseRef = useRef(0);
  const rafRef = useRef<number>(0);
  const [displayHz, setDisplayHz] = useState("0.0");

  useEffect(() => {
    targetHzRef.current = frequencyForSlide(slideIndex);
  }, [slideIndex]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastTime = performance.now();
    let lastDisplayed = "";

    const formatHz = (hz: number) => hz.toFixed(1);

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      const { width, height } = container.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const draw = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const target = targetHzRef.current;
      currentHzRef.current +=
        (target - currentHzRef.current) * Math.min(1, LERP_SPEED * dt);

      const hz = currentHzRef.current;
      const formatted = formatHz(hz);

      if (formatted !== lastDisplayed) {
        lastDisplayed = formatted;
        setDisplayHz(formatted);
      }

      if (hz > 0.5) {
        phaseRef.current += hz * dt * 0.004;
      }

      const width = container.clientWidth;
      const height = container.clientHeight;
      const midY = height / 2;
      const amplitude = height * 0.38;
      const cyclesOnScreen = (hz / BASE_HZ) * 2.4;

      ctx.clearRect(0, 0, width, height);

      ctx.strokeStyle = "rgba(255,255,255,0.06)";
      ctx.lineWidth = 1;
      for (let i = 1; i <= 3; i++) {
        const y = (height / 4) * i;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.strokeStyle = "rgba(255,255,255,0.12)";
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      ctx.beginPath();
      ctx.strokeStyle = "rgba(255,255,255,0.75)";
      ctx.lineWidth = 1.5;
      ctx.shadowColor = "rgba(120, 200, 255, 0.45)";
      ctx.shadowBlur = 6;

      for (let x = 0; x <= width; x++) {
        const t = x / width;
        const wave =
          hz < 0.5
            ? 0
            : Math.sin(2 * Math.PI * cyclesOnScreen * t + phaseRef.current);
        const y = midY - amplitude * wave;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }

      ctx.stroke();
      ctx.shadowBlur = 0;

      rafRef.current = requestAnimationFrame(draw);
    };

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <footer className="mt-auto flex flex-col gap-2 pt-6">
      <div
        ref={containerRef}
        className="relative h-[72px] w-full overflow-hidden rounded-xl border border-white/[0.06] bg-black/20"
      >
        <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
      </div>

      <div className="flex items-center justify-end gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-white/35">
        <span className="text-white/20">freq</span>
        <span className="tabular-nums text-white/55 transition-opacity duration-150">
          {displayHz} Hz
        </span>
      </div>
    </footer>
  );
}
