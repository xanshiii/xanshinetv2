"use client";

import { useEffect, useRef } from "react";

interface Star {
  angle: number;
  radius: number;
  brightness: number;
  size: number;
  drift: number;
}

export default function StarTrailsBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let centerX = 0;
    let centerY = 0;
    let stars: Star[] = [];
    let raf = 0;

    const buildStars = () => {
      const count = Math.floor((width * height) / 18000);
      stars = Array.from({ length: Math.min(Math.max(count, 28), 72) }, () => ({
        angle: Math.random() * Math.PI * 2,
        radius:
          Math.min(width, height) * 0.45 +
          Math.random() * Math.max(width, height) * 1.1,
        brightness: 0.04 + Math.random() * 0.14,
        size: 0.35 + Math.random() * 0.9,
        drift: 0.65 + Math.random() * 0.7,
      }));
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      centerX = width * 1.18;
      centerY = -height * 0.22;
      buildStars();
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.045)";
      ctx.fillRect(0, 0, width, height);

      const baseRotation = 0.00022;

      for (const star of stars) {
        star.angle += baseRotation * star.drift;

        const x = centerX + Math.cos(star.angle) * star.radius;
        const y = centerY + Math.sin(star.angle) * star.radius;

        if (x < -40 || x > width + 40 || y < -40 || y > height + 40) continue;

        ctx.beginPath();
        ctx.arc(x, y, star.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(170, 190, 220, ${star.brightness})`;
        ctx.fill();
      }

      raf = requestAnimationFrame(draw);
    };

    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, width, height);
    raf = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
