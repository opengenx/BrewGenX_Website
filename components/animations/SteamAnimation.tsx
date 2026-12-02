"use client";

import { useEffect, useRef } from "react";
import { setupCanvas, Steam } from "@/lib/canvas";

type Props = {
  className?: string;
  /** 0–1 multiplier */
  intensity?: number;
  /** emitter width as a fraction of canvas width */
  spread?: number;
  /** emitter y as a fraction of canvas height (steam rises from here) */
  origin?: number;
};

/**
 * Canvas steam that rises from the bottom-centre of its box.
 * Pauses automatically when off-screen; renders nothing for reduced motion.
 */
export default function SteamAnimation({ className, intensity = 1, spread = 0.4, origin = 0.95 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let { ctx, w, h } = setupCanvas(canvas);
    const steam = new Steam(40);
    let raf = 0;
    let last = performance.now();
    let visible = false;

    const ro = new ResizeObserver(() => ({ ctx, w, h } = setupCanvas(canvas)));
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) {
        last = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    function loop(now: number) {
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      ctx.clearRect(0, 0, w, h);
      const scale = Math.max(0.6, w / 360);
      steam.frame(ctx, dt, now / 1000, { x: w / 2, y: h * origin, w: w * spread }, scale, intensity);
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [intensity, spread, origin]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}

/** Ultra-light CSS steam (3 blurred wisps) for repeated elements such as menu cards. */
export function SteamWisps({ className = "" }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute flex gap-3 ${className}`} aria-hidden="true">
      {[0, 1.4, 2.6].map((d, i) => (
        <span
          key={i}
          className="wisp block h-24 w-4 rounded-full bg-gradient-to-t from-white/0 via-white/45 to-white/0"
          style={{ animationDelay: `${d}s`, marginTop: i === 1 ? -14 : 0 }}
        />
      ))}
    </div>
  );
}
