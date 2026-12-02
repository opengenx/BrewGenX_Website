"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const QUERY = "(pointer: fine) and (hover: hover) and (prefers-reduced-motion: no-preference)";
const subscribe = (cb: () => void) => {
  const m = window.matchMedia(QUERY);
  m.addEventListener("change", cb);
  return () => m.removeEventListener("change", cb);
};

/**
 * Desktop-only cursor: a precise dot plus a lagging ring that swells over
 * interactive elements and can show a short label (data-cursor-label).
 * Never shown on touch devices or for reduced-motion users; the native
 * cursor returns automatically when the pointer leaves the window.
 */
export default function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);

  useEffect(() => {
    if (!enabled) return;
    document.documentElement.classList.add("has-cursor");

    const pos = { x: -100, y: -100, rx: -100, ry: -100, s: 1, ts: 1 };
    let raf = 0;
    let shown = false;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!shown) {
        shown = true;
        pos.rx = pos.x;
        pos.ry = pos.y;
        dot.current?.style.setProperty("opacity", "1");
        ring.current?.style.setProperty("opacity", "1");
      }
      const t = (e.target as HTMLElement).closest<HTMLElement>("a, button, [data-cursor], [data-cursor-label]");
      const l = t?.closest<HTMLElement>("[data-cursor-label]")?.dataset.cursorLabel ?? "";
      pos.ts = l ? 3.2 : t ? 1.8 : 1;
      setLabel((prev) => (prev === l ? prev : l));
    };
    const onLeave = () => {
      shown = false;
      dot.current?.style.setProperty("opacity", "0");
      ring.current?.style.setProperty("opacity", "0");
    };
    const loop = () => {
      pos.rx += (pos.x - pos.rx) * 0.18;
      pos.ry += (pos.y - pos.ry) * 0.18;
      pos.s += (pos.ts - pos.s) * 0.15;
      if (dot.current) dot.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      if (ring.current) ring.current.style.transform = `translate3d(${pos.rx}px, ${pos.ry}px, 0) scale(${pos.s})`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [enabled]);

  if (!enabled) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      <div ref={dot} className="absolute -top-1 -left-1 size-2 rounded-full bg-crema opacity-0 transition-opacity" />
      <div
        ref={ring}
        className="absolute -top-5 -left-5 grid size-10 place-items-center rounded-full border border-crema/60 opacity-0 backdrop-invert-[0.04] transition-[opacity,background-color] duration-300"
        style={{ backgroundColor: label ? "rgba(185,120,66,0.92)" : "transparent" }}
      >
        <span className="text-[4px] font-bold tracking-[0.2em] text-espresso uppercase">{label}</span>
      </div>
    </div>
  );
}
