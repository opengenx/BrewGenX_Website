"use client";

import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { testimonials } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Picture from "@/components/ui/Picture";

const AUTOPLAY = 7000;

/**
 * SECTION 8: Testimonials as an editorial pull-quote carousel. Words
 * re-set themselves on each slide, autoplay pauses on hover/focus, swipe
 * and arrow keys supported, announced politely to screen readers.
 */
export default function TestimonialsSection() {
  const [[index, dir], setSlide] = useState<[number, number]>([0, 1]);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const t = testimonials[index];

  const go = useCallback((d: number) => {
    setSlide(([i]) => [(i + d + testimonials.length) % testimonials.length, d]);
  }, []);

  useEffect(() => {
    if (paused || reduce) return;
    const id = setTimeout(() => go(1), AUTOPLAY);
    return () => clearTimeout(id);
  }, [index, paused, reduce, go]);

  const scope = useGSAPAnimation<HTMLElement>(({ reduce, root }) => {
    if (reduce) return;
    gsap.fromTo(
      "[data-t-photo] img",
      { yPercent: -8 },
      { yPercent: 8, ease: "none", scrollTrigger: { trigger: root, start: "top bottom", end: "bottom top", scrub: true } },
    );
    gsap.fromTo("[data-t-photo]", { clipPath: "inset(12% 12% 12% 12% round 2rem)" }, { clipPath: "inset(0% 0% 0% 0% round 2rem)", ease: "expo.out", duration: 1.6, scrollTrigger: { trigger: root, start: "top 70%", once: true } });
  });

  const words = t.quote.split(" ");

  return (
    <section ref={scope} id="reviews" className="relative overflow-hidden bg-roast py-24 md:py-36" aria-labelledby="reviews-heading">
      <div className="container-x">
        <div id="reviews-heading">
          <SectionHeading eyebrow="Kind words" lines={["Brewed with love.", "Loved by you."]} />
        </div>

        <div
          className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-10"
          onPointerEnter={() => setPaused(true)}
          onPointerLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={() => setPaused(false)}
        >
          {/* photo */}
          <div data-t-photo className="relative hidden aspect-[3/4] overflow-hidden rounded-[2rem] lg:col-span-4 lg:block">
            <div className="absolute inset-[-10%_0]">
              <Picture image={{ src: "/images/testimonial-cup", alt: "Coffee with crema in a white cup on a wooden table", w: 1600, h: 2400 }} sizes="30vw" className="h-full w-full object-cover" />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-roast/80 via-transparent to-transparent" />
            <div className="absolute bottom-7 left-7 flex items-center gap-3 text-cream">
              <span className="font-display text-6xl leading-none">4.9</span>
              <span className="text-xs leading-snug tracking-[0.2em] text-ink/75 uppercase">
                Average from
                <br />
                2,300+ reviews
              </span>
            </div>
          </div>

          {/* quote */}
          <div
            className="relative flex flex-col lg:col-span-8 lg:pl-10"
            role="region"
            aria-roledescription="carousel"
            aria-label="Customer testimonials"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight") go(1);
              if (e.key === "ArrowLeft") go(-1);
            }}
          >
            <span className="pointer-events-none absolute -top-16 -left-2 font-display text-[16rem] leading-none text-caramel/15 select-none lg:-top-24 lg:left-4" aria-hidden="true">
              &ldquo;
            </span>

            <motion.div
              aria-live={paused || reduce ? "polite" : "off"}
              className="relative min-h-[300px] cursor-grab touch-pan-y active:cursor-grabbing sm:min-h-[280px] md:min-h-[320px]"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1);
                else if (info.offset.x > 60) go(-1);
              }}
            >
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${testimonials.length}`}
                >
                  <div className="flex gap-1 text-crema" aria-label={`${t.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <motion.span
                        key={i}
                        variants={{ enter: { scale: 0, rotate: -90 }, center: { scale: 1, rotate: 0 }, exit: { scale: 0 } }}
                        transition={{ delay: reduce ? 0 : i * 0.05, type: "spring", stiffness: 300, damping: 16 }}
                      >
                        <Star className={`size-5 ${i < t.rating ? "fill-current" : ""}`} aria-hidden="true" />
                      </motion.span>
                    ))}
                  </div>
                  <blockquote className="display mt-8 text-[clamp(1.9rem,3.4vw,3.4rem)] leading-[1.12] text-cream">
                    {words.map((w, i) => (
                      <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-top">
                        <motion.span
                          className="inline-block"
                          variants={{
                            enter: (d: number) => ({ y: "105%", x: d * 10, opacity: 0 }),
                            center: { y: "0%", x: 0, opacity: 1 },
                            exit: { y: "-105%", opacity: 0 },
                          }}
                          custom={dir}
                          transition={{ duration: reduce ? 0 : 0.7, delay: reduce ? 0 : i * 0.018, ease: [0.22, 1, 0.36, 1] }}
                        >
                          {w}&nbsp;
                        </motion.span>
                      </span>
                    ))}
                  </blockquote>
                  <motion.figcaption
                    className="mt-10 flex items-center gap-4"
                    variants={{ enter: { opacity: 0, y: 12 }, center: { opacity: 1, y: 0 }, exit: { opacity: 0 } }}
                    transition={{ delay: reduce ? 0 : 0.35, duration: 0.6 }}
                  >
                    <span className="grid size-12 place-items-center rounded-full bg-caramel font-display text-xl text-espresso" aria-hidden="true">
                      {t.name[0]}
                    </span>
                    <span>
                      <span className="block font-semibold text-cream">{t.name}</span>
                      <span className="block text-sm text-ink/55">{t.role}</span>
                    </span>
                  </motion.figcaption>
                </motion.figure>
              </AnimatePresence>
            </motion.div>

            {/* controls */}
            <div className="mt-12 flex items-center gap-6">
              <div className="flex gap-3">
                <button type="button" onClick={() => go(-1)} className="grid size-14 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso" aria-label="Previous testimonial">
                  <ArrowLeft className="size-5" />
                </button>
                <button type="button" onClick={() => go(1)} className="grid size-14 place-items-center rounded-full border border-cream/20 text-cream transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso" aria-label="Next testimonial">
                  <ArrowRight className="size-5" />
                </button>
              </div>
              <div className="flex flex-1 gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setSlide([i, i > index ? 1 : -1])}
                    className="group relative h-8 flex-1"
                    aria-label={`Show testimonial ${i + 1}`}
                    aria-current={i === index}
                  >
                    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 overflow-hidden rounded-full bg-cream/15">
                      <span
                        key={`${index}-${paused}`}
                        className="absolute inset-0 origin-left bg-caramel"
                        style={{
                          transform: i < index ? "scaleX(1)" : "scaleX(0)",
                          animation: i === index && !paused && !reduce ? `fill ${AUTOPLAY}ms linear forwards` : undefined,
                          ...(i === index && (paused || reduce) ? { transform: "scaleX(1)", opacity: 0.6 } : {}),
                        }}
                      />
                    </span>
                  </button>
                ))}
              </div>
              <span className="font-display text-lg text-ink/60 tabular-nums" aria-hidden="true">
                {String(index + 1).padStart(2, "0")} / {String(testimonials.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
