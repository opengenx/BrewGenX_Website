"use client";

import { useRef } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Props = {
  lines: string[];
  as?: "h1" | "h2" | "h3" | "p" | "div";
  className?: string;
  lineClassName?: (i: number) => string;
  /**
   * "scroll": animates itself when it enters the viewport.
   * "manual": only renders masked lines; a parent timeline animates
   *           `[data-reveal-line] > span`.
   */
  mode?: "scroll" | "manual";
  delay?: number;
  stagger?: number;
};

/**
 * Editorial line-by-line reveal. Lines come from content data, so there is
 * no runtime text measuring and no layout shift.
 */
export default function RevealText({ lines, as: Tag = "h2", className = "", lineClassName, mode = "scroll", delay = 0, stagger = 0.1 }: Props) {
  const ref = useRef<HTMLHeadingElement>(null);

  useGSAP(
    () => {
      if (mode !== "scroll") return;
      const mm = gsap.matchMedia(ref);
      mm.add(MQ.motion, () => {
        gsap.fromTo(
          "[data-reveal-line] > span",
          { y: 0, yPercent: 110, rotate: 2.5 },
          {
            y: 0,
            yPercent: 0,
            rotate: 0,
            duration: 1.25,
            ease: "expo.out",
            stagger,
            delay,
            scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: ref },
  );

  return (
    <Tag ref={ref} className={className} aria-label={lines.join(" ")}>
      {lines.map((line, i) => (
        <span key={i} data-reveal-line aria-hidden="true" className={lineClassName?.(i)}>
          <span>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
