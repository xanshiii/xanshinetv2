"use client";

import { useEffect, useRef } from "react";
import { useMouse } from "@/components/MouseProvider";

const BASE_RADIUS = 11;
const SMOOTHING = 0.16;
const SPRING = 0.14;

export default function FluidCursor() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useMouse();
  const mouseRef = useRef(mouse);
  const blobRef = useRef({
    x: 0,
    y: 0,
    rx: BASE_RADIUS,
    ry: BASE_RADIUS,
    angle: 0,
    visible: false,
  });

  mouseRef.current = mouse;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const prefersCoarse = window.matchMedia("(pointer: coarse)").matches;
    if (prefersCoarse) return;

    document.body.classList.add("custom-cursor");

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let raf = 0;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const { x, y, vx, vy, speed, active } = mouseRef.current;
      const blob = blobRef.current;

      ctx.clearRect(0, 0, width, height);

      if (active) {
        blob.visible = true;
        blob.x += (x - blob.x) * SMOOTHING;
        blob.y += (y - blob.y) * SMOOTHING;

        const motionAngle = Math.atan2(vy, vx);
        const stretch = Math.min(speed * 0.012, 16);
        const moving = speed > 24;

        const targetRx = moving ? BASE_RADIUS + stretch : BASE_RADIUS;
        const targetRy = moving
          ? Math.max(BASE_RADIUS - stretch * 0.4, 5)
          : BASE_RADIUS;
        const targetAngle = moving ? motionAngle : blob.angle;

        blob.rx += (targetRx - blob.rx) * SPRING;
        blob.ry += (targetRy - blob.ry) * SPRING;
        blob.angle += (targetAngle - blob.angle) * SPRING;

        ctx.save();
        ctx.translate(blob.x, blob.y);
        ctx.rotate(blob.angle);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, blob.rx);
        gradient.addColorStop(0, "rgba(180, 220, 255, 0.85)");
        gradient.addColorStop(0.45, "rgba(100, 180, 255, 0.35)");
        gradient.addColorStop(1, "rgba(80, 140, 255, 0)");

        ctx.beginPath();
        ctx.ellipse(0, 0, blob.rx, blob.ry, 0, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();

        ctx.beginPath();
        ctx.ellipse(0, 0, blob.rx * 0.55, blob.ry * 0.55, 0, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(220, 240, 255, 0.55)";
        ctx.fill();

        ctx.restore();
      } else if (blob.visible) {
        blob.rx += (BASE_RADIUS - blob.rx) * SPRING;
        blob.ry += (BASE_RADIUS - blob.ry) * SPRING;

        ctx.save();
        ctx.translate(blob.x, blob.y);
        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, blob.rx);
        gradient.addColorStop(0, "rgba(180, 220, 255, 0.6)");
        gradient.addColorStop(1, "rgba(80, 140, 255, 0)");
        ctx.beginPath();
        ctx.arc(0, 0, blob.rx, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.restore();
      }

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      document.body.classList.remove("custom-cursor");
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-30 hidden md:block"
    />
  );
}
