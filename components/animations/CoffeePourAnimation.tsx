"use client";

import { useEffect, useRef, type RefObject } from "react";
import { rand, setupCanvas, Steam } from "@/lib/canvas";

/** Mutable values tweened by GSAP timelines and read every frame. */
export type PourState = {
  /** stream thickness multiplier (0 = no stream) */
  flow: number;
  /** how far the falling stream has reached, 0 → 1 (spout → surface) */
  head: number;
  /** coffee level inside the cup, 0 → 1 */
  level: number;
  /** steam intensity */
  steam: number;
};

export const createPourState = (): PourState => ({ flow: 0, head: 0, level: 0.12, steam: 0 });

type Props = {
  state: RefObject<PourState>;
  rimRef: RefObject<SVGEllipseElement | null>;
  tipRef: RefObject<SVGCircleElement | null>;
  className?: string;
  /** render one still frame only (reduced motion) */
  still?: boolean;
};

type Drop = { x: number; y: number; vx: number; vy: number; life: number; max: number; r: number };
type Ring = { life: number; max: number; x: number };

/**
 * Realistic coffee pour, rendered on a full-bleed canvas positioned above
 * the SVG cup. It measures the SVG cup rim and the kettle spout tip every
 * frame, so whatever GSAP does to them (parallax, zoom, scroll-follow)
 * the liquid stays perfectly attached.
 *
 * Layers: liquid surface (crema gradient, swirl, meniscus, specular) →
 * impact foam + ripple rings → steam → stream (glow, body, translucent
 * core, travelling highlights, varicose wobble) → splash droplets.
 */
export default function CoffeePourAnimation({ state, rimRef, tipRef, className, still = false }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let { ctx, w, h } = setupCanvas(canvas);
    const steam = new Steam(52);
    const drops: Drop[] = [];
    const rings: Ring[] = [];
    let ringClock = 0;
    let raf = 0;
    let last = performance.now();
    let visible = true;

    const ro = new ResizeObserver(() => {
      ({ ctx, w, h } = setupCanvas(canvas));
      if (still) draw(1.3, 0);
    });
    ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible && !still) {
        last = performance.now();
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    const draw = (t: number, dt: number) => {
      const rimEl = rimRef.current;
      const tipEl = tipRef.current;
      const s = state.current;
      ctx.clearRect(0, 0, w, h);
      if (!rimEl || !s) return;

      const cr = canvas.getBoundingClientRect();
      const rim = rimEl.getBoundingClientRect();
      const cx = rim.left + rim.width / 2 - cr.left;
      const cy = rim.top + rim.height / 2 - cr.top;
      const RX = rim.width / 2;
      const RY = rim.height / 2;
      if (RX < 2) return;
      const k = RX / 113; // design-unit → pixel scale

      // Skip all work if the cup is entirely off-canvas
      if (cy - RY * 6 > h || cy + RY * 6 < -h * 2) return;

      /* ---------------- Coffee surface ---------------- */
      const L = Math.min(Math.max(s.level, 0), 1);
      const dip = 1 - L;
      const sY = cy + dip * RY * 1.45;
      const sRX = RX * (0.985 - dip * 0.24);
      const sRY = RY * (0.96 - dip * 0.26);
      const impactX = cx - RX * 0.06;
      const pouring = s.flow > 0.02 && s.head > 0.98;

      if (L > 0.01) {
        ctx.save();
        ctx.beginPath();
        ctx.ellipse(cx, cy, RX * 0.995, RY * 0.995, 0, 0, Math.PI * 2);
        ctx.clip();

        // inner wall shadow just above the liquid line
        const wall = ctx.createLinearGradient(0, sY - sRY * 1.6, 0, sY);
        wall.addColorStop(0, "rgba(40,20,10,0)");
        wall.addColorStop(1, "rgba(40,20,10,0.35)");
        ctx.fillStyle = wall;
        ctx.fillRect(cx - RX, sY - sRY * 1.6, RX * 2, sRY * 1.6);

        const sg = ctx.createRadialGradient(cx - sRX * 0.18, sY - sRY * 0.35, sRX * 0.02, cx, sY, sRX * 1.08);
        sg.addColorStop(0, "#c98f57");
        sg.addColorStop(0.28, "#a8662f");
        sg.addColorStop(0.62, "#6d381a");
        sg.addColorStop(0.9, "#3a1d0d");
        sg.addColorStop(1, "#24110a");
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.ellipse(cx, sY, sRX, sRY, 0, 0, Math.PI * 2);
        ctx.fill();

        // crema swirl (slowly rotating marbling)
        ctx.save();
        ctx.translate(cx, sY);
        ctx.scale(1, sRY / sRX);
        ctx.lineCap = "round";
        for (let i = 0; i < 6; i++) {
          ctx.rotate(t * (0.12 + i * 0.015) + i * 1.1);
          ctx.strokeStyle = `rgba(236,190,132,${0.07 + (i % 2) * 0.05})`;
          ctx.lineWidth = (2.5 + (i % 3)) * k;
          ctx.beginPath();
          ctx.arc(0, 0, sRX * (0.2 + i * 0.12), 0, 1.3 + (i % 3) * 0.4);
          ctx.stroke();
          ctx.rotate(-(t * (0.12 + i * 0.015) + i * 1.1));
        }
        ctx.restore();

        // ripple rings travelling outwards from the impact point
        ringClock += dt;
        if (pouring && ringClock > 0.32) {
          ringClock = 0;
          rings.push({ life: 0, max: 1.5, x: impactX });
        }
        ctx.save();
        ctx.translate(0, sY);
        ctx.scale(1, sRY / sRX);
        for (let i = rings.length - 1; i >= 0; i--) {
          const r = rings[i];
          r.life += dt;
          if (r.life > r.max) {
            rings.splice(i, 1);
            continue;
          }
          const p = r.life / r.max;
          const rad = sRX * (0.04 + p * 0.95);
          const a = (1 - p) ** 1.6;
          ctx.lineWidth = 2 * k;
          ctx.strokeStyle = `rgba(245,206,160,${0.32 * a})`;
          ctx.beginPath();
          ctx.arc(r.x, 0, rad, 0, Math.PI * 2);
          ctx.stroke();
          ctx.strokeStyle = `rgba(25,10,4,${0.35 * a})`;
          ctx.beginPath();
          ctx.arc(r.x, 2.5 * k, rad, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();

        // foam bloom where the stream enters
        if (pouring) {
          const fr = 16 * k * Math.min(1, s.flow);
          const fg = ctx.createRadialGradient(impactX, sY, 0, impactX, sY, fr * 2.2);
          fg.addColorStop(0, "rgba(236,196,146,0.75)");
          fg.addColorStop(0.45, "rgba(196,140,86,0.35)");
          fg.addColorStop(1, "rgba(160,100,50,0)");
          ctx.fillStyle = fg;
          ctx.beginPath();
          ctx.ellipse(impactX, sY, fr * 2.2, fr * 2.2 * (sRY / sRX) * 1.4, 0, 0, Math.PI * 2);
          ctx.fill();
          for (let i = 0; i < 7; i++) {
            const a = t * 3 + i * 0.9;
            ctx.fillStyle = "rgba(240,210,170,0.5)";
            ctx.beginPath();
            ctx.arc(
              impactX + Math.cos(a) * fr * (0.6 + 0.4 * Math.sin(t * 5 + i)),
              sY + Math.sin(a) * fr * 0.35,
              (1 + (i % 3) * 0.6) * k,
              0,
              Math.PI * 2,
            );
            ctx.fill();
          }
        }

        // meniscus edge + specular reflection of the studio light
        ctx.strokeStyle = "rgba(20,8,3,0.55)";
        ctx.lineWidth = 3 * k;
        ctx.beginPath();
        ctx.ellipse(cx, sY, sRX, sRY, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = "rgba(255,238,214,0.13)";
        ctx.beginPath();
        ctx.ellipse(cx - sRX * 0.25, sY - sRY * 0.5, sRX * 0.38, sRY * 0.14, -0.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      /* ---------------- Steam ---------------- */
      if (s.steam > 0.01) {
        steam.frame(ctx, dt, t, { x: cx, y: sY - sRY * 0.3, w: sRX * 1.3 }, k, s.steam);
      }

      /* ---------------- Stream ---------------- */
      if (tipEl && s.flow > 0.01 && s.head > 0.001) {
        const tr = tipEl.getBoundingClientRect();
        const x0 = tr.left + tr.width / 2 - cr.left;
        const y0 = tr.top + tr.height / 2 - cr.top;
        const x1 = impactX;
        const y1 = sY;
        if (y1 > y0) {
          const N = 56;
          const head = Math.min(1, s.head);
          const Lp: [number, number][] = [];
          const Rp: [number, number][] = [];
          const C: [number, number][] = [];
          const half = 3.3 * k * s.flow;
          let px = x0;
          let py = y0;
          for (let i = 0; i < N; i++) {
            const u = (i / (N - 1)) * head;
            // ballistic arc: horizontal at the spout, vertical as it accelerates
            let x = x0 + (x1 - x0) * Math.sqrt(u);
            const y = y0 + (y1 - y0) * u;
            x += (Math.sin(t * 7 - u * 18) * 0.7 + Math.sin(t * 13.7 - u * 41) * 0.35) * k * u;
            const wv = half * (1 - 0.42 * Math.sqrt(u)) * (1 + 0.1 * Math.sin(t * 17 - u * 36) + 0.05 * Math.sin(t * 29 - u * 70));
            const dx = i === 0 ? (x1 - x0) * 0.5 : x - px;
            const dy = i === 0 ? 1 : y - py;
            const len = Math.hypot(dx, dy) || 1;
            const nx = -dy / len;
            const ny = dx / len;
            Lp.push([x + nx * wv, y + ny * wv]);
            Rp.push([x - nx * wv, y - ny * wv]);
            C.push([x, y]);
            px = x;
            py = y;
          }
          const poly = (scale: number) => {
            ctx.beginPath();
            for (let i = 0; i < N; i++) {
              const [cxp, cyp] = C[i];
              ctx.lineTo(cxp + (Lp[i][0] - cxp) * scale, cyp + (Lp[i][1] - cyp) * scale);
            }
            for (let i = N - 1; i >= 0; i--) {
              const [cxp, cyp] = C[i];
              ctx.lineTo(cxp + (Rp[i][0] - cxp) * scale, cyp + (Rp[i][1] - cyp) * scale);
            }
            ctx.closePath();
          };

          // warm glow
          ctx.fillStyle = "rgba(201,130,70,0.10)";
          poly(3.2);
          ctx.fill();

          // body
          const bx = C[N - 1][0];
          const bg = ctx.createLinearGradient(bx - half * 1.2, 0, bx + half * 1.2, 0);
          bg.addColorStop(0, "#1f0d05");
          bg.addColorStop(0.28, "#6b3518");
          bg.addColorStop(0.45, "#a9662f");
          bg.addColorStop(0.62, "#5e2e14");
          bg.addColorStop(1, "#160904");
          ctx.fillStyle = bg;
          poly(1);
          ctx.fill();

          // translucent amber core
          ctx.fillStyle = "rgba(214,140,74,0.28)";
          poly(0.45);
          ctx.fill();

          // travelling highlights (gives the sense of flow)
          ctx.save();
          ctx.lineCap = "round";
          ctx.beginPath();
          for (let i = 0; i < N; i++) {
            const [cxp, cyp] = C[i];
            const ox = (Lp[i][0] - cxp) * 0.45;
            const oy = (Lp[i][1] - cyp) * 0.45;
            if (i === 0) ctx.moveTo(cxp + ox, cyp + oy);
            else ctx.lineTo(cxp + ox, cyp + oy);
          }
          ctx.strokeStyle = `rgba(255,226,188,${0.55 * s.flow * s.flow})`;
          ctx.lineWidth = Math.max(0.8, 0.9 * k);
          ctx.setLineDash([16 * k, 10 * k, 5 * k, 14 * k]);
          ctx.lineDashOffset = -t * 260 * k;
          ctx.stroke();
          ctx.strokeStyle = `rgba(255,240,220,${0.22 * s.flow * s.flow})`;
          ctx.lineWidth = Math.max(0.6, 0.6 * k);
          ctx.setLineDash([6 * k, 22 * k]);
          ctx.lineDashOffset = -t * 340 * k;
          ctx.stroke();
          ctx.restore();

          // rounded leading drop while the stream is still falling
          if (head < 1) {
            const [hx, hy] = C[N - 1];
            ctx.fillStyle = "#5e2e14";
            ctx.beginPath();
            ctx.ellipse(hx, hy, half * 0.75, half * 1.2, 0, 0, Math.PI * 2);
            ctx.fill();
          }

          /* ---------------- Splash droplets ---------------- */
          if (pouring && !still) {
            const n = Math.random() < 0.6 * s.flow ? (Math.random() < 0.3 ? 2 : 1) : 0;
            for (let i = 0; i < n && drops.length < 40; i++) {
              drops.push({
                x: x1 + rand(-4, 4) * k,
                y: y1 - 2 * k,
                vx: rand(-70, 70) * k,
                vy: -rand(50, 150) * k,
                life: 0,
                max: rand(0.3, 0.6),
                r: rand(0.8, 2.1) * k,
              });
            }
          }
        }
      }

      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.life += dt;
        d.vy += 980 * k * dt;
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        if (d.life > d.max || d.y > sY + 6 * k) {
          drops.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = 1 - d.life / d.max;
        ctx.fillStyle = "#5a2c13";
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "rgba(255,220,180,0.7)";
        ctx.beginPath();
        ctx.arc(d.x - d.r * 0.35, d.y - d.r * 0.35, d.r * 0.35, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    };

    function loop(now: number) {
      if (!visible) return;
      const dt = Math.min((now - last) / 1000, 1 / 20);
      last = now;
      draw(now / 1000, dt);
      raf = requestAnimationFrame(loop);
    }

    if (still) {
      // let layout settle, then paint one composed frame
      const id = window.setTimeout(() => draw(1.3, 0), 60);
      return () => {
        clearTimeout(id);
        ro.disconnect();
        io.disconnect();
      };
    }

    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [state, rimRef, tipRef, still]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
