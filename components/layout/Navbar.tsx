"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { brand, navLinks } from "@/lib/content";
import { getLenis } from "@/lib/lenis";

/**
 * Minimal fixed navigation. Hides while scrolling down, returns on scroll
 * up, and gains a blurred backdrop once past the hero. Mobile opens a
 * full-screen editorial menu.
 */
export default function Navbar() {
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 80);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 400);
        lastY = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // lock page scroll while the mobile menu is open
  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[transform,background-color,backdrop-filter] duration-500 ease-[var(--ease-brew)] ${
          hidden && !open ? "-translate-y-full" : "translate-y-0"
        } ${solid && !open ? "bg-espresso/70 backdrop-blur-xl" : "bg-transparent"}`}
      >
        <nav className="container-x flex h-18 items-center justify-between md:h-20" aria-label="Main">
          <a href="#top" className="text-cream" aria-label={`${brand.name} — back to top`}>
            <Logo />
          </a>

          <ul className="hidden items-center gap-9 lg:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="group relative py-2 text-[0.78rem] font-medium tracking-[0.2em] text-ink/80 uppercase transition-colors hover:text-cream">
                  {l.label}
                  <span className="absolute inset-x-0 -bottom-0.5 h-px origin-right scale-x-0 bg-caramel transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href="#visit"
              className="hidden rounded-full border border-cream/25 px-5 py-2.5 text-[0.72rem] font-semibold tracking-[0.2em] text-cream uppercase transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso sm:inline-flex"
            >
              Visit us
            </a>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              className="grid size-12 place-items-center rounded-full border border-cream/20 text-cream lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col bg-roast pt-24 lg:hidden"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <ul className="container-x flex flex-1 flex-col justify-center gap-2">
              {navLinks.map((l, i) => (
                <motion.li
                  key={l.href}
                  initial={{ y: 40, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.06, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                >
                  <a href={l.href} onClick={() => setOpen(false)} className="flex items-baseline gap-4 py-2 font-display text-5xl text-cream sm:text-6xl">
                    <span className="font-sans text-xs tracking-[0.2em] text-caramel">0{i + 1}</span>
                    {l.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="container-x border-t border-cream/10 py-8 text-sm text-ink/60">
              <p>{brand.address.join(", ")}</p>
              <p className="mt-1">{brand.phone}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
