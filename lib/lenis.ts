import type Lenis from "lenis";

/** Module-level handle so any component can scroll programmatically. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Smoothly scroll to an in-page anchor such as "#menu". Falls back to native scrolling. */
export function scrollToHash(hash: string) {
  if (typeof document === "undefined") return;
  const el = hash === "#top" ? document.body : document.querySelector<HTMLElement>(hash);
  if (!el) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (instance && !reduce) {
    instance.scrollTo(el, { offset: 0, duration: 1.6 });
  } else {
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  }
  history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
}
