"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { MenuItem } from "@/lib/content";
import Picture from "./Picture";
import { SteamWisps } from "@/components/animations/SteamAnimation";

type Props = {
  item: MenuItem;
  index: number;
  onExplore: (item: MenuItem) => void;
};

/** Menu product card: tall photo that tilts on hover, steam, name, notes, price. */
export default function CoffeeCard({ item, index, onExplore }: Props) {
  const hot = item.id !== "cold-brew";
  return (
    <motion.article
      data-card
      className="group relative flex h-full w-full flex-col"
      initial="rest"
      whileHover="hover"
      animate="rest"
      data-cursor-label="Taste"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-roast">
        <motion.div
          className="absolute inset-0"
          variants={{ rest: { scale: 1, rotate: 0 }, hover: { scale: 1.07, rotate: -1.5 } }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          <Picture image={item.image} sizes="(min-width:1024px) 30vw, 80vw" className="h-full w-full object-cover" />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-espresso via-espresso/10 to-transparent" />
        {hot && <SteamWisps className="top-[14%] left-1/2 -translate-x-1/2 opacity-70 transition-opacity duration-700 group-hover:opacity-100" />}
        <span className="absolute top-5 left-5 rounded-full border border-cream/30 bg-espresso/40 px-3 py-1 text-[0.68rem] tracking-[0.25em] text-cream backdrop-blur-md">
          0{index + 1}
        </span>
        <span className="absolute top-5 right-5 rounded-full bg-cream px-3.5 py-1 text-sm font-semibold text-espresso">{item.price}</span>
        <div className="absolute inset-x-0 bottom-0 p-6">
          <ul className="flex flex-wrap gap-1.5" aria-label="Tasting notes">
            {item.notes.map((n) => (
              <li key={n} className="rounded-full bg-cream/10 px-2.5 py-1 text-[0.68rem] tracking-wide text-cream/90 backdrop-blur-md">
                {n}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-6">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="display text-4xl text-cream md:text-[2.6rem]">{item.name}</h3>
          <span className="text-xs tracking-[0.2em] text-ink/50 uppercase">{item.size}</span>
        </div>
        <p className="mt-3 max-w-sm leading-relaxed text-ink/65">{item.description}</p>
        <button
          type="button"
          onClick={() => onExplore(item)}
          className="mt-6 inline-flex w-fit items-center gap-2 border-b border-caramel/50 pb-1 text-[0.75rem] font-semibold tracking-[0.22em] text-crema uppercase transition-colors hover:border-crema hover:text-cream"
          aria-label={`Explore ${item.name}`}
        >
          Explore
          <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </motion.article>
  );
}
