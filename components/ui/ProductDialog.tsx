"use client";

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { MenuItem } from "@/lib/content";
import { getLenis, scrollToHash } from "@/lib/lenis";
import Picture from "./Picture";
import Button from "./Button";

type Props = { item: MenuItem | null; onClose: () => void };

/** Accessible product detail dialog (Esc / backdrop to close, focus restored). */
export default function ProductDialog({ item, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!item) return;
    lastFocus.current = document.activeElement as HTMLElement;
    getLenis()?.stop();
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 50);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      getLenis()?.start();
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-end justify-center bg-espresso/70 p-0 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          data-lenis-prevent
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-title"
            className="relative grid max-h-[92svh] w-full max-w-4xl overflow-y-auto rounded-t-[2rem] bg-roast shadow-2xl sm:grid-cols-2 sm:rounded-[2rem]"
            initial={{ y: 80, opacity: 0, scale: 0.97 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] sm:aspect-auto sm:min-h-[460px]">
              <Picture image={item.image} sizes="(min-width:640px) 450px, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-roast/80 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-roast/30" />
            </div>
            <div className="flex flex-col p-7 sm:p-10">
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="absolute top-4 right-4 grid size-11 place-items-center rounded-full bg-espresso/60 text-cream backdrop-blur hover:bg-caramel hover:text-espresso"
                aria-label="Close"
              >
                <X className="size-5" />
              </button>
              <p className="eyebrow">Signature menu</p>
              <h3 id="product-title" className="display mt-3 text-5xl text-cream">{item.name}</h3>
              <p className="mt-5 leading-relaxed text-ink/75">{item.description}</p>
              <dl className="mt-8 grid grid-cols-2 gap-5 border-y border-cream/10 py-6 text-sm">
                <div>
                  <dt className="text-xs tracking-[0.2em] text-ink/50 uppercase">Price</dt>
                  <dd className="mt-1 font-display text-3xl text-crema">{item.price}</dd>
                </div>
                <div>
                  <dt className="text-xs tracking-[0.2em] text-ink/50 uppercase">Serve</dt>
                  <dd className="mt-1 font-display text-3xl text-cream">{item.size}</dd>
                </div>
              </dl>
              <p className="mt-6 text-xs tracking-[0.2em] text-ink/50 uppercase">Tasting notes</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {item.notes.map((n) => (
                  <li key={n} className="rounded-full border border-caramel/40 px-3 py-1.5 text-sm text-cream">{n}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <Button
                  variant="primary"
                  magnetic={0}
                  onClick={() => {
                    onClose();
                    setTimeout(() => scrollToHash("#visit"), 80);
                  }}
                >
                  Order at the bar
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
