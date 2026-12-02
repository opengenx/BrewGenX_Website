"use client";

import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { storyStages } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Picture from "@/components/ui/Picture";
import { ClipReveal } from "@/components/animations/ScrollTransitions";

/** final "brewed" frame shown after the third stage completes */
const stackImages = [
  storyStages[0].image,
  storyStages[1].image,
  { src: "/images/story-ground", alt: "Freshly ground coffee in a scoop", w: 1600, h: 2400 },
  storyStages[2].image,
];
const stackLabels = ["Sourced", "Roasted", "Ground", "Brewed"];

/** Falling bean positions (x %, start rotation, size px, delay fraction) */
const fallingBeans = [
  [8, 20, 26, 0], [18, -40, 18, 0.1], [30, 70, 30, 0.05], [44, -10, 16, 0.2], [57, 35, 24, 0.08],
  [68, -60, 20, 0.16], [79, 15, 28, 0.02], [90, -25, 18, 0.12], [36, 50, 14, 0.24], [62, -80, 15, 0.26],
] as const;

/**
 * SECTION 3: From bean to cup. Desktop keeps the image stack sticky while
 * the three chapters scroll past; each chapter "transforms" the bean with
 * a circular liquid reveal and a coffee stream draws down to the next stage.
 */
export default function CoffeeStorySection() {
  const scope = useGSAPAnimation<HTMLElement>(({ isDesktop, reduce, q }) => {
    if (reduce) return;

    // beans tumble into the section as it scrolls in
    gsap.fromTo(
      "[data-fall]",
      { y: (i) => -220 - i * 30, rotate: (i) => fallingBeans[i][1], opacity: 0 },
      {
        y: (i) => 260 + (i % 4) * 90,
        rotate: (i) => fallingBeans[i][1] + 260,
        opacity: 1,
        ease: "none",
        stagger: { each: 0.02 },
        scrollTrigger: { trigger: q("[data-fall-zone]")[0], start: "top 95%", end: "bottom top", scrub: 0.8 },
      },
    );

    // chapters: highlight the one in view
    q("[data-stage]").forEach((el) => {
      gsap.fromTo(
        el.querySelectorAll("[data-stage-in]"),
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.08, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: el, start: "top 75%", once: true } },
      );
    });

    // the stream that links the stages
    const path = q("[data-story-stream]") as SVGPathElement[];
    gsap.set(path, { strokeDasharray: 1, strokeDashoffset: 1 });
    gsap.to(path, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: q("[data-stages]")[0], start: "top 60%", end: "bottom 60%", scrub: 0.6 },
    });
    q("[data-node]").forEach((n) =>
      gsap.fromTo(n, { scale: 0 }, { scale: 1, ease: "back.out(3)", duration: 0.6, scrollTrigger: { trigger: n, start: "top 62%", toggleActions: "play none none reverse" } }),
    );

    if (isDesktop) {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: q("[data-stages]")[0], start: "top top", end: "bottom bottom", scrub: 0.8 },
      });
      const layers = q("[data-layer]");
      // each later image grows out of the centre like coffee blooming
      tl.fromTo(layers[1], { clipPath: "circle(0% at 50% 55%)" }, { clipPath: "circle(80% at 50% 55%)", duration: 0.16 }, 0.2)
        .fromTo(layers[2], { clipPath: "circle(0% at 50% 55%)" }, { clipPath: "circle(80% at 50% 55%)", duration: 0.16 }, 0.52)
        .fromTo(layers[3], { clipPath: "circle(0% at 50% 55%)" }, { clipPath: "circle(80% at 50% 55%)", duration: 0.16 }, 0.8)
        .fromTo(q("[data-layer] img"), { scale: 1.18 }, { scale: 1, duration: 1 }, 0)
        .to("[data-frame]", { rotate: -2, duration: 0.5 }, 0)
        .to("[data-frame]", { rotate: 1.5, duration: 0.5 }, 0.5);

      const labels = q("[data-label]");
      [0, 0.28, 0.6, 0.88].forEach((at, i) => {
        if (i > 0) tl.to(labels[i - 1], { yPercent: -100, opacity: 0, duration: 0.04 }, at);
        tl.fromTo(labels[i], { yPercent: 100, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.04, immediateRender: i > 0 }, at);
      });
      tl.fromTo("[data-progress]", { scaleY: 0 }, { scaleY: 1, duration: 1 }, 0);
    }
  });

  return (
    <section id="story" ref={scope} className="relative bg-roast pt-24 pb-24 md:pt-32 lg:pb-40" aria-labelledby="story-heading">
      <div data-fall-zone className="relative">
        <div className="pointer-events-none absolute inset-x-0 -top-24 h-[140%] overflow-hidden" aria-hidden="true">
          {fallingBeans.map(([x, , size], i) => (
            <svg key={i} data-fall viewBox="0 0 20 28" className="absolute top-0 opacity-0" style={{ left: `${x}%`, width: size }}>
              <ellipse cx="10" cy="14" rx="9" ry="13" fill={i % 3 ? "#4a2614" : "#6b3a1f"} />
              <path d="M10.5 2.5c-4 5 3.5 11-0.5 23" stroke="#1a0b05" strokeWidth="1.6" fill="none" strokeLinecap="round" />
              <ellipse cx="6.5" cy="9" rx="2" ry="4.5" fill="#fff" opacity="0.12" />
            </svg>
          ))}
        </div>
        <div className="container-x relative">
          <SectionHeading
            eyebrow="Our story · From bean to cup"
            lines={["Every cup", "has a story."]}
            intro="Three chapters, one obsession. Follow the stream from a hillside in Ethiopia to the cup in your hands."
            size="xl"
          />
        </div>
      </div>

      <div data-stages className="container-x relative mt-16 grid gap-y-20 md:mt-24 lg:grid-cols-12 lg:gap-x-10">
        {/* Sticky transforming image stack (desktop) */}
        <div className="relative hidden lg:col-span-6 lg:block">
          <div className="sticky top-0 flex h-svh items-center">
            <div data-frame className="relative aspect-[4/5] max-h-[78svh] w-full overflow-hidden rounded-[2rem] shadow-[0_60px_120px_-40px_rgba(0,0,0,0.8)]">
              {stackImages.map((im, i) => (
                <div key={im.src} data-layer className="absolute inset-0" style={{ zIndex: i, clipPath: i ? "circle(0% at 50% 55%)" : undefined }}>
                  <Picture image={im} sizes="(min-width:1024px) 45vw, 100vw" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/70 via-transparent to-espresso/10" />
                </div>
              ))}
              <div className="absolute bottom-6 left-6 z-10 h-8 overflow-hidden">
                {stackLabels.map((l, i) => (
                  <span key={l} data-label className={`absolute top-0 left-0 rounded-full bg-cream/90 px-4 py-1.5 text-[0.7rem] font-bold tracking-[0.25em] whitespace-nowrap text-espresso uppercase ${i ? "opacity-0" : ""}`}>
                    {l}
                  </span>
                ))}
              </div>
              <div className="absolute top-6 right-6 bottom-6 z-10 w-px bg-cream/20">
                <div data-progress className="h-full w-full origin-top scale-y-0 bg-crema" />
              </div>
            </div>
          </div>
        </div>

        {/* Stream connecting the chapters */}
        <div className="pointer-events-none absolute top-0 bottom-0 left-[calc(var(--gutter)+6px)] w-6 lg:left-[54%]" aria-hidden="true">
          <svg className="h-full w-full overflow-visible" viewBox="0 0 24 1000" preserveAspectRatio="none">
            <path d="M12 0 C 12 120, 4 200, 12 330 S 20 560, 12 660 S 6 880, 12 1000" fill="none" stroke="#b97842" strokeOpacity="0.12" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <path data-story-stream d="M12 0 C 12 120, 4 200, 12 330 S 20 560, 12 660 S 6 880, 12 1000" pathLength={1} fill="none" stroke="#b97842" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
          </svg>
        </div>

        {/* Chapters */}
        <div className="relative lg:col-span-5 lg:col-start-8">
          {storyStages.map((s, i) => (
            <article key={s.no} data-stage className="relative flex min-h-[auto] flex-col justify-center pb-20 pl-10 lg:min-h-[100svh] lg:pb-0 lg:pl-0">
              <span data-node className="absolute top-2 left-[3px] grid size-[18px] place-items-center rounded-full bg-caramel ring-8 ring-roast lg:top-1/2 lg:-left-[calc(4.1666%+14px)] lg:hidden" aria-hidden="true" />
              <ClipReveal image={i === 2 ? stackImages[3] : s.image} className="mb-8 aspect-[4/3] rounded-3xl lg:hidden" sizes="100vw" />
              <p data-stage-in className="font-display text-[5.5rem] leading-none text-transparent [-webkit-text-stroke:1px_rgba(217,160,102,0.6)] md:text-[7rem]">
                {s.no}
              </p>
              <h3 data-stage-in className="display mt-4 text-[clamp(2.2rem,3.6vw,3.6rem)] text-cream">{s.title}</h3>
              <p data-stage-in className="mt-6 max-w-md text-base leading-relaxed text-ink/70 md:text-lg">{s.body}</p>
              <div data-stage-in className="mt-10 flex items-end gap-4 border-t border-cream/10 pt-6">
                <span className="font-display text-5xl text-crema">{s.stat.value}</span>
                <span className="pb-1.5 text-xs tracking-[0.25em] text-ink/55 uppercase">{s.stat.label}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
