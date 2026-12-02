/**
 * Tiny canvas helpers shared by the steam, pour and bean renderers.
 * Sprites are pre-rendered once, so each frame is just cheap drawImage calls.
 */

export const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function setupCanvas(canvas: HTMLCanvasElement, maxDpr = 2) {
  const dpr = Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : maxDpr);
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h, dpr };
}

/* ----------------------------- Steam ----------------------------- */

let puff: HTMLCanvasElement | null = null;
function puffSprite() {
  if (puff) return puff;
  const c = document.createElement("canvas");
  c.width = c.height = 128;
  const x = c.getContext("2d")!;
  const gr = x.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, "rgba(255,246,234,0.55)");
  gr.addColorStop(0.35, "rgba(255,240,222,0.28)");
  gr.addColorStop(0.7, "rgba(255,236,214,0.08)");
  gr.addColorStop(1, "rgba(255,236,214,0)");
  x.fillStyle = gr;
  x.fillRect(0, 0, 128, 128);
  puff = c;
  return c;
}

type Puff = { x: number; y: number; vy: number; life: number; max: number; size: number; seed: number; rot: number };

/**
 * Soft rising steam. Call update+draw every frame with the emitter's
 * current position (so it follows a cup that is moving/zooming).
 */
export class Steam {
  private ps: Puff[] = [];
  private acc = 0;
  constructor(private cap = 46) {}

  frame(
    ctx: CanvasRenderingContext2D,
    dt: number,
    t: number,
    src: { x: number; y: number; w: number },
    scale: number,
    intensity = 1,
  ) {
    const sprite = puffSprite();
    this.acc += dt * 16 * intensity;
    while (this.acc > 1 && this.ps.length < this.cap) {
      this.acc -= 1;
      this.ps.push({
        x: src.x + rand(-0.38, 0.38) * src.w,
        y: src.y,
        vy: rand(22, 40) * scale,
        life: 0,
        max: rand(2.8, 4.6),
        size: rand(14, 26) * scale,
        seed: Math.random() * 100,
        rot: rand(-0.4, 0.4),
      });
    }
    if (this.acc > 1) this.acc = 1;

    ctx.save();
    const base = ctx.getTransform();
    for (let i = this.ps.length - 1; i >= 0; i--) {
      const p = this.ps[i];
      p.life += dt;
      if (p.life >= p.max) {
        this.ps.splice(i, 1);
        continue;
      }
      const k = p.life / p.max;
      p.y -= p.vy * dt * (1 - k * 0.35);
      const sway = Math.sin(t * 0.9 + p.seed) * 14 * scale * k + Math.sin(t * 2.1 + p.seed * 2) * 3 * scale;
      const s = p.size * (1 + k * 2.6);
      ctx.globalAlpha = Math.sin(Math.PI * k) ** 1.4 * 0.42 * intensity;
      ctx.translate(p.x + sway, p.y);
      ctx.rotate(p.rot + Math.sin(t * 0.5 + p.seed) * 0.3);
      ctx.drawImage(sprite, -s * 0.36, -s * 0.8, s * 0.72, s * 1.6);
      ctx.setTransform(base);
    }
    ctx.restore();
  }
}

/* ----------------------------- Beans ----------------------------- */

const beanCache = new Map<string, HTMLCanvasElement>();

/** Pre-renders a roasted coffee bean (body, gloss and centre crease). */
export function beanSprite(tone: "dark" | "medium" | "light" = "dark") {
  const hit = beanCache.get(tone);
  if (hit) return hit;
  const palette = {
    dark: ["#6b3a1f", "#3a1d0e", "#1c0d06"],
    medium: ["#8a4f2a", "#56301a", "#2a150a"],
    light: ["#a8794a", "#7a5232", "#3b2414"],
  }[tone];
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 88;
  const x = c.getContext("2d")!;
  x.translate(32, 44);
  const g = x.createRadialGradient(-8, -14, 2, 0, 0, 42);
  g.addColorStop(0, palette[0]);
  g.addColorStop(0.6, palette[1]);
  g.addColorStop(1, palette[2]);
  x.fillStyle = g;
  x.beginPath();
  x.ellipse(0, 0, 26, 38, 0, 0, Math.PI * 2);
  x.fill();
  // crease
  x.strokeStyle = "rgba(15,6,2,0.9)";
  x.lineWidth = 4;
  x.lineCap = "round";
  x.beginPath();
  x.moveTo(1, -32);
  x.bezierCurveTo(-10, -12, 10, 10, -1, 32);
  x.stroke();
  x.strokeStyle = "rgba(255,210,160,0.18)";
  x.lineWidth = 1.5;
  x.beginPath();
  x.moveTo(4, -30);
  x.bezierCurveTo(-6, -10, 13, 10, 3, 30);
  x.stroke();
  // gloss
  x.fillStyle = "rgba(255,226,190,0.16)";
  x.beginPath();
  x.ellipse(-10, -12, 6, 14, -0.35, 0, Math.PI * 2);
  x.fill();
  beanCache.set(tone, c);
  return c;
}
