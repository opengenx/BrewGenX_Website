"use client";

import { useRef, type DependencyList, type RefObject } from "react";
import { gsap, useGSAP, MQ } from "@/lib/gsap";

type Ctx<T extends HTMLElement> = {
  /** true on ≥1024px with motion allowed */
  isDesktop: boolean;
  /** true below 1024px with motion allowed */
  isMobile: boolean;
  /** user prefers reduced motion — timelines should render final state only */
  reduce: boolean;
  q: (selector: string) => Element[];
  /** the scoped root element */
  root: T;
};

/**
 * Scoped GSAP setup with responsive + reduced-motion branches.
 * Every tween/ScrollTrigger created inside is reverted automatically on
 * unmount or when a media query flips (no leaked triggers).
 */
export function useGSAPAnimation<T extends HTMLElement = HTMLElement>(
  setup: (ctx: Ctx<T>) => void | (() => void),
  deps: DependencyList = [],
): RefObject<T | null> {
  const scope = useRef<T>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia(scope);
      mm.add(
        { isDesktop: MQ.desktop, isMobile: MQ.mobile, reduce: MQ.reduce },
        (context) => {
          const { isDesktop, isMobile, reduce } = context.conditions as Record<string, boolean>;
          const q = gsap.utils.selector(scope);
          return setup({ isDesktop, isMobile, reduce, q, root: scope.current! });
        },
      );
      return () => mm.revert();
    },
    { scope, dependencies: [...deps] },
  );

  return scope;
}
