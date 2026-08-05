"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface MouseState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  active: boolean;
}

const defaultState: MouseState = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  speed: 0,
  active: false,
};

const MouseContext = createContext<MouseState>(defaultState);

export function useMouse() {
  return useContext(MouseContext);
}

export function MouseProvider({ children }: { children: ReactNode }) {
  const [mouse, setMouse] = useState<MouseState>(defaultState);
  const rawRef = useRef({ x: 0, y: 0, vx: 0, vy: 0, speed: 0, active: false });
  const lastRef = useRef({ x: 0, y: 0, t: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      const now = performance.now();
      const dt = Math.max((now - lastRef.current.t) / 1000, 0.001);
      const vx = (e.clientX - lastRef.current.x) / dt;
      const vy = (e.clientY - lastRef.current.y) / dt;

      rawRef.current = {
        x: e.clientX,
        y: e.clientY,
        vx,
        vy,
        speed: Math.hypot(vx, vy),
        active: true,
      };

      lastRef.current = { x: e.clientX, y: e.clientY, t: now };
    };

    const onLeave = () => {
      rawRef.current.active = false;
    };

    const onEnter = () => {
      rawRef.current.active = true;
    };

    window.addEventListener("mousemove", onMove);
    document.documentElement.addEventListener("mouseleave", onLeave);
    document.documentElement.addEventListener("mouseenter", onEnter);

    let raf = 0;
    const tick = () => {
      const raw = rawRef.current;
      raw.speed *= 0.88;
      raw.vx *= 0.88;
      raw.vy *= 0.88;

      setMouse({ ...raw });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      document.documentElement.removeEventListener("mouseleave", onLeave);
      document.documentElement.removeEventListener("mouseenter", onEnter);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <MouseContext.Provider value={mouse}>{children}</MouseContext.Provider>
  );
}
