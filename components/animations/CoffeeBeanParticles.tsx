"use client";

import { useEffect, useRef } from "react";
import { beanSprite, rand, setupCanvas } from "@/lib/canvas";

type Props = {
  className?: string;
  count?: number;
  /** "float" hovers in place, "fall" drifts down, "rise" drifts up */
  mode?: "float" | "fall" | "rise";
  /** mouse parallax strength in px (desktop only) */
  parallax?: number;
};

type Bean = { x: number; y: number; z: number; rot: number; vr: number; seed: number; tone: 0 | 1 | 2 };

/**
 * Coffee bean field drawn on a single canvas (one DOM node regardless of
 * count). Depth controls size, blur-like fade and parallax amount.
 */
export default function CoffeeBeanParticles({ className, count = 22, mode = "float", parallax = 30 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.innerWidth < 768;
    let { ctx, w, h } = setupCanvas(canvas);
    const sprites = [beanSprite("dark"), beanSprite("medium"), beanSprite("light")];
    const n = mobile ? Math.ceil(count * 0.55) : count;
    const beans: Bean[] = Array.from({ length: n }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: rand(0.25, 1),
      rot: rand(0, Math.PI * 2),
      vr: rand(-0.25, 0.25),
      seed: Math.random() * 100,
      tone: (Math.floor(Math.random() * 3) as 0 | 1 | 2),
    }));
    beans.sort((a, b) => a.z - b.z);

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
    const onMove = (e: PointerEvent) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5;
      mouse.ty = e.clientY / window.innerHeight - 0.5;
    };
    if (!mobile && parallax > 0) window.addEventListener("pointermove", onMove, { passive: true });

    let raf = 0;
    let last = performance.now();
    let visible = false;

    const render = (t: number, dt: number) => {
      ctx.clearRect(0, 0, w, h);
      mouse.x += (mouse.tx - mouse.x) * 0.05;
      mouse.y += (mouse.ty - mouse.y) * 0.05;
      const base = Math.min(w, 1400) / 1400;
      for (const b of beans) {
        if (mode === "fall") b.y += dt * 0.025 * (0.4 + b.z);
        if (mode === "rise") b.y -= dt * 0.02 * (0.4 + b.z);
        if (b.y > 1.1) b.y = -0.1;
        if (b.y < -0.1) b.y = 1.1;
        b.rot += b.vr * dt;
        const bob = mode === "float" ? Math.sin(t * 0.6 + b.seed) * 12 * b.z : 0;
        const x = b.x * w + mouse.x * parallax * b.z * 2 + Math.sin(t * 0.3 + b.seed) * 10 * b.z;
        const y = b.y * h + bob + mouse.y * parallax * b.z * 2;
        const size = (10 + b.z * 26) * Math.max(base, 0.65);
        ctx.globalAlpha = 0.18 + b.z * 0.7;
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(b.rot);
        ctx.drawImage(sprites[b.tone], -size / 2, -size * 0.69, size, size * 1.375);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
    };

    const ro = new ResizeObserver(() => {
      ({ ctx, w, h } = setupCanvas(canvas));
      if (reduce) render(0, 0);
    });
    ro.observe(canvas);

    function loop(now: number) {
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      render(now / 1000, dt);
      raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !reduce) {
        last = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, [count, mode, parallax]);

  return <canvas ref={ref} className={className} aria-hidden="true" />;
}
