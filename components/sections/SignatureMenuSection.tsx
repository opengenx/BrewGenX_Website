"use client";

import { useCallback, useState } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { menuItems, type MenuItem } from "@/lib/content";
import RevealText from "@/components/ui/RevealText";
import CoffeeCard from "@/components/ui/CoffeeCard";
import ProductDialog from "@/components/ui/ProductDialog";
import CoffeeBeanParticles from "@/components/animations/CoffeeBeanParticles";

/**
 * SECTION 4: Signature menu. Desktop: pinned horizontal gallery whose
 * backdrop shifts through coffee tones as each cup passes centre stage.
 * Mobile/tablet: native swipeable snap carousel (no scroll hijacking).
 */
export default function SignatureMenuSection() {
  const [active, setActive] = useState<MenuItem | null>(null);
  const close = useCallback(() => setActive(null), []);

  const scope = useGSAPAnimation<HTMLElement>(({ isDesktop, reduce, q, root }) => {
    if (reduce) return;

    // cups enter with a staggered rise + slight rotation
    gsap.fromTo(
      "[data-card-wrap]",
      { y: 140, rotate: (i) => (i % 2 ? 4 : -4), opacity: 0 },
      {
        y: 0,
        rotate: 0,
        opacity: 1,
        duration: 1.4,
        ease: "expo.out",
        stagger: 0.09,
        scrollTrigger: { trigger: q("[data-track]")[0], start: "top 88%", once: true },
      },
    );

    if (!isDesktop) return;

    const section = root;
    const track = q("[data-track]")[0] as HTMLElement;
    const bg = q("[data-menu-bg]")[0];
    const counter = q("[data-counter]")[0];
    const distance = () => track.scrollWidth - track.clientWidth;
    let last = -1;

    gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => `+=${distance()}`,
        pin: true,
        scrub: 0.8,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const idx = Math.min(menuItems.length - 1, Math.round(self.progress * (menuItems.length - 1)));
          if (idx === last) return;
          last = idx;
          gsap.to(bg, { backgroundColor: menuItems[idx].tone, duration: 0.9, ease: "power2.out" });
          if (counter) counter.textContent = String(idx + 1).padStart(2, "0");
        },
      },
    });

    // progress bar
    gsap.fromTo(
      "[data-menu-progress]",
      { scaleX: 0 },
      { scaleX: 1, ease: "none", scrollTrigger: { trigger: section, start: "top top", end: () => `+=${distance()}`, scrub: true, invalidateOnRefresh: true } },
    );
  });

  const heading = (
    <>
      <p className="eyebrow mb-5 flex items-center gap-4">
        <span className="h-px w-10 bg-caramel/60" aria-hidden="true" />
        Signature menu
      </p>
      <RevealText
        lines={["Made to be", "savoured."]}
        className="display text-[clamp(2.6rem,5.4vw,6rem)] text-cream uppercase"
        lineClassName={(i) => (i === 1 ? "italic normal-case text-crema" : "")}
      />
      <p className="mt-6 max-w-xs text-sm leading-relaxed text-ink/65 lg:text-base">
        Six house favourites, made with our seasonal espresso blend and single-origin filter.
      </p>
    </>
  );

  return (
    <>
      <section id="menu" ref={scope} className="relative overflow-hidden lg:h-svh" aria-label="Signature menu">
        <div data-menu-bg className="absolute inset-0 bg-[#2b1810]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_20%_0%,rgba(217,160,102,0.12),transparent_55%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 opacity-50" aria-hidden="true">
          <CoffeeBeanParticles className="h-full w-full" count={12} parallax={14} />
        </div>

        <div className="relative flex h-full flex-col justify-center py-20 lg:py-0">
          {/* mobile / tablet heading */}
          <div className="container-x lg:hidden">{heading}</div>

          <ul
            data-track
            className="mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-[var(--gutter)] pb-6 [scrollbar-width:none] lg:mt-0 lg:snap-none lg:items-center lg:gap-12 lg:overflow-visible lg:pb-0 lg:will-change-transform [&::-webkit-scrollbar]:hidden"
            aria-label="Coffee menu"
          >
            {/* desktop heading travels with the gallery */}
            <li className="hidden w-[34vw] shrink-0 flex-col justify-center pr-[4vw] lg:flex">
              {heading}
              <div className="mt-10 flex items-baseline gap-1 font-display text-cream" aria-hidden="true">
                <span data-counter className="text-5xl">01</span>
                <span className="text-xl text-ink/40">/ 0{menuItems.length}</span>
              </div>
            </li>
            {menuItems.map((item, i) => (
              <li
                key={item.id}
                data-card-wrap
                className={`w-[78vw] shrink-0 snap-center sm:w-[46vw] lg:w-[clamp(270px,min(25vw,40svh),400px)] ${i % 2 ? "lg:translate-y-10" : "lg:-translate-y-6"}`}
              >
                <CoffeeCard item={item} index={i} onExplore={setActive} />
              </li>
            ))}
            <li className="hidden w-[22vw] shrink-0 items-center lg:flex" aria-hidden="true">
              <p className="font-display text-4xl leading-tight text-cream/50 italic">…and a rotating guest filter every week.</p>
            </li>
          </ul>

          <div className="absolute inset-x-0 bottom-8 hidden lg:block">
            <div className="container-x">
              <div className="h-px w-full bg-cream/10">
                <div data-menu-progress className="h-full origin-left scale-x-0 bg-caramel" />
              </div>
            </div>
          </div>
        </div>
      </section>
      <ProductDialog item={active} onClose={close} />
    </>
  );
}
