"use client";

import { motion } from "framer-motion";
import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { usps } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Picture from "@/components/ui/Picture";

type IconName = (typeof usps)[number]["icon"];

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };

/** Custom line icons; every stroke has pathLength=1 so GSAP can draw it. */
function UspIcon({ name }: { name: IconName }) {
  if (name === "bean")
    return (
      <motion.svg viewBox="0 0 64 64" className="size-full" variants={{ rest: { rotate: 0 }, hover: { rotate: 24, scale: 1.08 } }} transition={{ type: "spring", stiffness: 200, damping: 12 }}>
        <ellipse data-draw cx="32" cy="32" rx="16" ry="23" transform="rotate(28 32 32)" pathLength={1} {...stroke} />
        <path data-draw d="M37 11 C 22 24, 42 38, 27 53" pathLength={1} {...stroke} />
        <motion.path d="M50 10 l3 -3 M54 16 h4 M12 52 l-3 3" {...stroke} variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }} />
      </motion.svg>
    );
  if (name === "barista")
    return (
      <svg viewBox="0 0 64 64" className="size-full">
        <path data-draw d="M14 18 H 44 L 41 30 Q 29 34 17 30 Z" pathLength={1} {...stroke} />
        <path data-draw d="M44 22 H 58" pathLength={1} {...stroke} />
        <path data-draw d="M24 32 V 36 M 34 32 V 36" pathLength={1} {...stroke} />
        <path data-draw d="M18 46 H 40 L 38 58 H 20 Z M 40 49 Q 46 50 44 54 Q 42 56 39 55" pathLength={1} {...stroke} />
        {[24, 34].map((x, i) => (
          <motion.circle
            key={x}
            cx={x}
            cy={39}
            r={1.6}
            fill="currentColor"
            variants={{ rest: { y: 0, opacity: 0 }, hover: { y: [0, 6], opacity: [1, 0] } }}
            transition={{ duration: 0.7, repeat: Infinity, delay: i * 0.25, ease: "easeIn" }}
          />
        ))}
      </svg>
    );
  if (name === "fresh")
    return (
      <svg viewBox="0 0 64 64" className="size-full">
        <path data-draw d="M10 42 C 14 28, 26 22, 32 22 C 38 22, 50 28, 54 42 C 46 46, 40 40, 32 44 C 24 40, 18 46, 10 42 Z" pathLength={1} {...stroke} />
        <path data-draw d="M24 25 L 27 41 M 32 22 V 43 M 40 25 L 37 41" pathLength={1} {...stroke} />
        <motion.g variants={{ rest: { rotate: 0 }, hover: { rotate: 90 } }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} style={{ originX: "50px", originY: "12px" }}>
          <circle data-draw cx="50" cy="12" r="4" pathLength={1} {...stroke} />
          <path d="M50 3 v2 M50 19 v2 M41 12 h2 M57 12 h2" {...stroke} />
        </motion.g>
      </svg>
    );
  return (
    <svg viewBox="0 0 64 64" className="size-full">
      <path data-draw d="M14 30 V 22 Q 14 14 22 14 H 42 Q 50 14 50 22 V 30" pathLength={1} {...stroke} />
      <path data-draw d="M10 32 Q 10 28 14 28 Q 18 28 18 32 V 38 H 46 V 32 Q 46 28 50 28 Q 54 28 54 32 V 46 H 10 Z" pathLength={1} {...stroke} />
      <path data-draw d="M14 46 V 52 M 50 46 V 52" pathLength={1} {...stroke} />
      <motion.path
        d="M30 10 Q 28 6 31 3 M 36 10 Q 34 6 37 3"
        {...stroke}
        variants={{ rest: { opacity: 0, y: 4 }, hover: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.5 }}
      />
    </svg>
  );
}

/**
 * SECTION 7: Why choose us. Four USP cards whose icons draw themselves on
 * scroll and come alive on hover; cursor-tracked warm glow on each card.
 */
export default function WhyChooseUsSection() {
  const scope = useGSAPAnimation<HTMLElement>(({ reduce, q, root }) => {
    if (reduce) return;
    q("[data-usp]").forEach((card, i) => {
      const draws = card.querySelectorAll("[data-draw]");
      const tl = gsap.timeline({ scrollTrigger: { trigger: card, start: "top 82%", once: true } });
      tl.fromTo(card, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "expo.out", delay: (i % 2) * 0.12 })
        .fromTo(draws, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, stagger: 0.12, ease: "power2.inOut" }, 0.2)
        .fromTo(card.querySelector("[data-line]"), { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "expo.out" }, 0.3);
    });
    gsap.to("[data-badge]", { rotate: 360, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: 1 } });
  });

  const onGlow = (e: React.PointerEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--gx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--gy", `${e.clientY - r.top}px`);
  };

  return (
    <section id="why" ref={scope} className="relative bg-espresso py-24 md:py-36" aria-labelledby="why-heading">
      <div className="container-x grid gap-16 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div id="why-heading">
              <SectionHeading eyebrow="Why BrewGenX" lines={["We take coffee seriously.", "But never ourselves."]} />
            </div>
            <div className="relative mt-12 hidden aspect-[4/5] max-w-md overflow-hidden rounded-[2rem] lg:block">
              <Picture image={{ src: "/images/why-lattes", alt: "Four lattes with latte art on a dark table", w: 1600, h: 2400 }} sizes="30vw" className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 to-transparent" />
            </div>
            <div data-badge className="absolute hidden size-36 lg:block" style={{ left: "min(22rem, 70%)", bottom: "-2.5rem" }} aria-hidden="true">
              <svg viewBox="0 0 120 120" className="size-full">
                <defs>
                  <path id="badge-circle" d="M60 60 m -46 0 a 46 46 0 1 1 92 0 a 46 46 0 1 1 -92 0" />
                </defs>
                <circle cx="60" cy="60" r="58" fill="#b97842" />
                <text fontSize="10.5" letterSpacing="3.2" fill="#17100d" fontWeight="700" fontFamily="var(--font-manrope), sans-serif">
                  <textPath href="#badge-circle">SPECIALTY COFFEE · SINCE 2016 ·</textPath>
                </text>
                <ellipse cx="60" cy="60" rx="11" ry="16" transform="rotate(28 60 60)" fill="#17100d" />
                <path d="M63 46 C 54 54, 66 62, 57 74" stroke="#b97842" strokeWidth="2" fill="none" />
              </svg>
            </div>
          </div>
        </div>

        <ul className="grid gap-px self-start overflow-hidden rounded-[2rem] bg-cream/10 sm:grid-cols-2 lg:col-span-7 lg:mt-24">
          {usps.map((u, i) => (
            <motion.li
              key={u.title}
              data-usp
              initial="rest"
              animate="rest"
              whileHover="hover"
              onPointerMove={onGlow}
              className="group relative flex min-h-[340px] flex-col overflow-hidden bg-espresso p-8 md:p-10"
            >
              <div
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "radial-gradient(360px circle at var(--gx, 50%) var(--gy, 50%), rgba(185,120,66,0.16), transparent 60%)" }}
                aria-hidden="true"
              />
              <div className="flex items-start justify-between">
                <div className="size-16 text-crema transition-colors duration-500 group-hover:text-cream" aria-hidden="true">
                  <UspIcon name={u.icon} />
                </div>
                <span className="font-display text-sm text-ink/40">0{i + 1}</span>
              </div>
              <h3 className="display mt-auto pt-12 text-3xl text-cream md:text-[2.1rem]">{u.title}</h3>
              <div data-line className="my-5 h-px origin-left bg-caramel/40" />
              <p className="leading-relaxed text-ink/65">{u.body}</p>
              <p className="mt-6 font-display text-2xl text-crema italic">{u.stat}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
