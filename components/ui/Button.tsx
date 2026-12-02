"use client";

import { useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Common = {
  children: React.ReactNode;
  variant?: "primary" | "ghost" | "light";
  className?: string;
  icon?: boolean;
  /** magnetic pull strength (0 disables) */
  magnetic?: number;
};
type AsLink = Common & { href: string; onClick?: never; type?: never };
type AsButton = Common & { href?: undefined; onClick?: () => void; type?: "button" | "submit" };

const styles = {
  primary:
    "bg-caramel text-espresso hover:bg-crema shadow-[0_10px_40px_-12px_rgba(185,120,66,0.7)]",
  ghost: "border border-cream/25 text-cream hover:border-cream/60 hover:bg-cream/5",
  light: "bg-cream text-espresso hover:bg-warm",
};

/**
 * Pill CTA with a magnetic hover (desktop pointer only) and an arrow that
 * slides through on hover. Renders an <a> when given href, else <button>.
 */
export default function Button({ children, variant = "primary", className = "", icon = true, magnetic = 0.35, ...rest }: AsLink | AsButton) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse" || !magnetic || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * magnetic);
    y.set((e.clientY - (r.top + r.height / 2)) * magnetic);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  const cls = `group relative inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-3.5 text-[0.82rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300 ${styles[variant]} ${className}`;

  const inner = (
    <>
      <span className="relative">{children}</span>
      {icon && (
        <span className="relative -mr-1 grid size-6 place-items-center overflow-hidden rounded-full" aria-hidden="true">
          <ArrowUpRight className="size-4 transition-transform duration-500 ease-[var(--ease-brew)] group-hover:translate-x-5 group-hover:-translate-y-5" />
          <ArrowUpRight className="absolute size-4 -translate-x-5 translate-y-5 transition-transform duration-500 ease-[var(--ease-brew)] group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </>
  );

  return (
    <motion.div ref={ref} style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset} className="inline-block" data-cursor="hover">
      {"href" in rest && rest.href ? (
        <a href={rest.href} className={cls}>
          {inner}
        </a>
      ) : (
        <button type={(rest as AsButton).type ?? "button"} onClick={(rest as AsButton).onClick} className={cls}>
          {inner}
        </button>
      )}
    </motion.div>
  );
}
