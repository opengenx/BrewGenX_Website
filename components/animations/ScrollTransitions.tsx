"use client";

import { useId, useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";
import Picture from "@/components/ui/Picture";
import type { Img } from "@/lib/content";

/* ------------------------------------------------------------------ */
/*  StreamConnector                                                    */
/*  A thin coffee stream that pours across a section boundary as you   */
/*  scroll — the thread that ties every chapter of the page together.  */
/* ------------------------------------------------------------------ */

type StreamProps = {
  className?: string;
  /** visual height (CSS length) */
  height?: string;
  /** S-curve sway amount */
  sway?: number;
  /** show the falling drop + splash ring at the end */
  drop?: boolean;
};

export function StreamConnector({ className = "", height = "clamp(110px, 15vw, 210px)", sway = 14, drop = true }: StreamProps) {
  const ref = useRef<HTMLDivElement>(null);
  const id = useId().replace(/:/g, "");
  const d = `M50 0 C 50 40, ${50 - sway} 70, ${50 - sway * 0.4} 120 S ${50 + sway} 200, 50 260 L 50 300`;

  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref);
      mm.add(MQ.motion, () => {
        const paths = gsap.utils.toArray<SVGPathElement>("[data-stream]", ref.current);
        gsap.set(paths, { strokeDasharray: 1, strokeDashoffset: 1 });
        const tl = gsap.timeline({
          scrollTrigger: { trigger: ref.current, start: "top 88%", end: "bottom 55%", scrub: 0.6 },
        });
        tl.to(paths, { strokeDashoffset: 0, ease: "none", duration: 1 });
        if (drop) {
          tl.fromTo("[data-drop]", { y: -30, opacity: 0, scaleY: 1.5 }, { y: 0, opacity: 1, scaleY: 1, duration: 0.25, ease: "power2.in" }, 0.8)
            .fromTo("[data-splash]", { scale: 0.2, opacity: 0.9 }, { scale: 1.6, opacity: 0, duration: 0.3, ease: "power2.out" }, 1.02);
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`pointer-events-none relative mx-auto w-16 ${className}`} style={{ height }} aria-hidden="true">
      <svg viewBox="0 0 100 300" preserveAspectRatio="none" className="absolute inset-0 h-full w-full overflow-visible">
        <defs>
          <linearGradient id={`sg-${id}`} x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="#6f4028" stopOpacity="0" />
            <stop offset="18%" stopColor="#8a4f2a" />
            <stop offset="100%" stopColor="#b97842" />
          </linearGradient>
        </defs>
        <path data-stream d={d} pathLength={1} fill="none" stroke="#b97842" strokeOpacity="0.16" strokeWidth="14" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        <path data-stream d={d} pathLength={1} fill="none" stroke={`url(#sg-${id})`} strokeWidth="4" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        <path data-stream d={d} pathLength={1} fill="none" stroke="#ffe2bc" strokeOpacity="0.45" strokeWidth="1" vectorEffect="non-scaling-stroke" strokeDasharray="0.04 0.08" />
      </svg>
      {drop && (
        <>
          <span data-drop className="absolute -bottom-1 left-1/2 block h-3.5 w-2.5 -translate-x-1/2 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-caramel" />
          <span data-splash className="absolute -bottom-2 left-1/2 block h-3 w-10 -translate-x-1/2 rounded-[50%] border border-caramel/70 opacity-0" />
        </>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  ClipReveal: image unmasked by an animated clip-path + inner        */
/*  parallax drift. Falls back to a plain image for reduced motion.    */
/* ------------------------------------------------------------------ */

type ClipRevealProps = {
  image: Img;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  from?: "bottom" | "left" | "right" | "center";
  parallax?: number;
  children?: React.ReactNode;
};

const clipFrom = {
  bottom: "inset(100% 0% 0% 0%)",
  left: "inset(0% 100% 0% 0%)",
  right: "inset(0% 0% 0% 100%)",
  center: "inset(50% 50% 50% 50% round 24px)",
};

export function ClipReveal({ image, className = "", imgClassName = "", sizes, from = "bottom", parallax = 12, children }: ClipRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(
    () => {
      const mm = gsap.matchMedia(ref);
      mm.add(MQ.motion, () => {
        const img = ref.current!.querySelector("img");
        gsap.fromTo(
          ref.current,
          { clipPath: clipFrom[from] },
          {
            clipPath: from === "center" ? "inset(0% 0% 0% 0% round 24px)" : "inset(0% 0% 0% 0%)",
            duration: 1.4,
            ease: "expo.inOut",
            scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
          },
        );
        if (img) {
          gsap.fromTo(img, { scale: 1.25 }, { scale: 1, duration: 1.8, ease: "expo.out", scrollTrigger: { trigger: ref.current, start: "top 85%", once: true } });
          gsap.fromTo(
            img,
            { yPercent: -parallax / 2 },
            { yPercent: parallax / 2, ease: "none", scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom top", scrub: true } },
          );
        }
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      <div className="absolute inset-[-8%_0]">
        <Picture image={image} sizes={sizes} className={`h-full w-full object-cover ${imgClassName}`} />
      </div>
      {children}
    </div>
  );
}

/**
 * Zero-height marker placed between two sections; the stream straddles
 * the boundary so it visibly pours from one chapter into the next.
 */
export function StreamBoundary({ sway = 14, flip = false }: { sway?: number; flip?: boolean }) {
  return (
    <div className="relative z-20 h-0" aria-hidden="true">
      <div className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 ${flip ? "-scale-x-100" : ""}`}>
        <StreamConnector sway={sway} />
      </div>
    </div>
  );
}
