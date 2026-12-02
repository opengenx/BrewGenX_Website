"use client";

import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { experience } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import { ClipReveal } from "@/components/animations/ScrollTransitions";

/** layout recipe per tile: grid placement, aspect, reveal direction, depth */
const layout = [
  { cls: "lg:col-span-7 lg:col-start-1", aspect: "aspect-[4/3]", from: "left", speed: 0.06 },
  { cls: "lg:col-span-4 lg:col-start-9 lg:mt-48", aspect: "aspect-[3/4]", from: "bottom", speed: -0.12 },
  { cls: "lg:col-span-5 lg:col-start-2 lg:-mt-24", aspect: "aspect-[4/5]", from: "bottom", speed: 0.1 },
  { cls: "lg:col-span-5 lg:col-start-8 lg:mt-24", aspect: "aspect-[16/11]", from: "right", speed: -0.06 },
  { cls: "lg:col-span-4 lg:col-start-1 lg:mt-10", aspect: "aspect-square", from: "center", speed: 0.08 },
  { cls: "lg:col-span-6 lg:col-start-6 lg:mt-40", aspect: "aspect-[3/2]", from: "left", speed: -0.1 },
] as const;

/**
 * SECTION 6: Cafe experience. Editorial, asymmetric photo layout. Images
 * unmask with clip-path, drift at different depths, and oversized outline
 * type slides behind them.
 */
export default function CafeExperienceSection() {
  const scope = useGSAPAnimation<HTMLElement>(({ isDesktop, reduce, q, root }) => {
    if (reduce) return;

    gsap.fromTo(
      "[data-outline]",
      { xPercent: 8 },
      { xPercent: -38, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
    );
    gsap.fromTo(
      "[data-outline-2]",
      { xPercent: -40 },
      { xPercent: 4, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
    );

    if (isDesktop) {
      q("[data-tile]").forEach((el, i) => {
        gsap.to(el, {
          yPercent: layout[i].speed * -100,
          ease: "none",
          scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
        });
      });
    }

    q("[data-cap]").forEach((el) =>
      gsap.fromTo(el, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 92%", once: true } }),
    );
  });

  return (
    <section id="experience" ref={scope} className="relative overflow-hidden bg-roast py-24 md:py-36" aria-labelledby="experience-heading">
      {/* layered outline type */}
      <div className="pointer-events-none absolute inset-x-0 top-[28%] select-none" aria-hidden="true">
        <p data-outline className="font-display text-[22vw] leading-none whitespace-nowrap text-transparent italic [-webkit-text-stroke:1px_rgba(217,160,102,0.16)]">
          stay a while · stay a while
        </p>
      </div>
      <div className="pointer-events-none absolute inset-x-0 top-[66%] select-none" aria-hidden="true">
        <p data-outline-2 className="font-display text-[18vw] leading-none whitespace-nowrap text-transparent uppercase [-webkit-text-stroke:1px_rgba(243,232,213,0.08)]">
          warm light · good company
        </p>
      </div>

      <div className="container-x relative" id="experience-heading">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <SectionHeading eyebrow="The cafe experience" lines={experience.heading} className="lg:col-span-8" />
          <p className="max-w-md text-base leading-relaxed text-ink/70 md:text-lg lg:col-span-4 lg:pb-4">{experience.intro}</p>
        </div>

        <div className="mt-16 grid gap-14 md:mt-24 md:grid-cols-2 md:gap-x-8 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-0">
          {experience.tiles.map((t, i) => {
            const l = layout[i];
            return (
              <figure key={t.label} data-tile className={`${l.cls} ${i % 2 ? "w-[88%] justify-self-end md:w-full" : "w-[92%] md:w-full"}`}>
                <ClipReveal image={t.image} from={l.from} className={`${l.aspect} rounded-[1.5rem] lg:rounded-[2rem]`} sizes="(min-width:1024px) 45vw, 90vw" parallax={14}>
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/50 via-transparent to-transparent" />
                </ClipReveal>
                <figcaption data-cap className="mt-4 flex items-baseline justify-between gap-6 border-b border-cream/10 pb-4">
                  <span className="font-display text-2xl text-cream italic md:text-3xl">{t.label}</span>
                  <span className="text-right text-sm text-ink/60">{t.caption}</span>
                </figcaption>
              </figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
