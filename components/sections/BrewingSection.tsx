"use client";

import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { brewingImages, brewingSteps } from "@/lib/content";
import SectionHeading from "@/components/ui/SectionHeading";
import Picture from "@/components/ui/Picture";
import BrewingScene from "./BrewingScene";

/** which backdrop photo sits behind each step */
const stepImage = [0, 0, 1, 2, 2, 3, 4];

/**
 * SECTION 5: The art of brewing. A pinned, scroll-scrubbed mini commercial:
 * beans → grinder → portafilter → extraction → cup → milk → latte art.
 */
export default function BrewingSection() {
  const scope = useGSAPAnimation<HTMLElement>(({ isDesktop, reduce, q }) => {
    const beans = q("[data-bean]");
    const photos = q("[data-photo]");
    const captions = q("[data-caption]");
    const dots = q("[data-step]");
    let last = -1;

    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut", duration: 0.5 },
      scrollTrigger: reduce
        ? undefined
        : {
            trigger: q("[data-pin]")[0],
            start: "top top",
            end: isDesktop ? "+=420%" : "+=260%",
            pin: true,
            scrub: 0.7,
            anticipatePin: 1,
            onUpdate: (self) => {
              const idx = Math.min(6, Math.floor(self.progress * 7));
              if (idx === last) return;
              last = idx;
              dots.forEach((d, i) => d.toggleAttribute("data-active", i === idx));
            },
          },
    });

    // initial states
    gsap.set("[data-stream-l], [data-stream-r]", { scaleY: 0, transformOrigin: "50% 0%" });
    gsap.set("[data-mound]", { scaleY: 0, transformOrigin: "50% 100%" });
    gsap.set("[data-needle]", { rotation: 0, svgOrigin: "560 186" });
    gsap.set("[data-burr]", { svgOrigin: "150 240" });
    gsap.set("[data-pitcher-tilt]", { transformOrigin: "0% 0%" });

    /* 01 — beans tumble into the hopper */
    tl.from(beans, { y: "-=190", rotation: "+=140", duration: 0.75, ease: "bounce.out", stagger: 0.02 }, 0)
      /* 02 — grind */
      .to("[data-burr]", { rotation: 900, duration: 1, ease: "none" }, 1)
      .to("[data-grind-light]", { opacity: 1, duration: 0.2 }, 1)
      .to(q("[data-bean-inner]"), { scale: 0, opacity: 0, duration: 0.6, stagger: { each: 0.03, from: "end" } }, 1.25)
      /* 03 — grounds fall into the portafilter */
      .fromTo(
        "[data-ground]",
        { y: 0, opacity: 0 },
        { y: 34, opacity: 1, duration: 0.18, ease: "power1.in", stagger: { each: 0.035, repeat: 2 } },
        2,
      )
      .to("[data-mound]", { scaleY: 1, duration: 0.8, ease: "power1.out" }, 2.1)
      .to("[data-ground]", { opacity: 0, duration: 0.1 }, 2.9)
      .to("[data-grind-light]", { opacity: 0.25, duration: 0.2 }, 2.9)
      /* 04 — lock in + extraction */
      .to("[data-pf]", { x: 460, y: 300, duration: 0.55, ease: "power3.inOut" }, 3)
      .to("[data-needle]", { rotation: 120, duration: 0.5, ease: "power2.out" }, 3.5)
      .to("[data-stream-l], [data-stream-r]", { scaleY: 1, duration: 0.4, ease: "power2.in", stagger: 0.06 }, 3.55)
      /* 05 — espresso fills the glass */
      .to("[data-espresso]", { y: -34, duration: 0.9, ease: "none" }, 4)
      .to("[data-crema]", { y: -40, duration: 0.9, ease: "none" }, 4)
      /* 06 — milk */
      .to("[data-stream-l], [data-stream-r]", { scaleY: 0, transformOrigin: "50% 100%", duration: 0.25, ease: "power2.in" }, 4.95)
      .to("[data-needle]", { rotation: 0, duration: 0.4 }, 5)
      .to("[data-pitcher]", { x: 620, duration: 0.4, ease: "power3.out" }, 5)
      .to("[data-pitcher-tilt]", { rotation: -40, duration: 0.3 }, 5.3)
      .to("[data-milk-stream]", { strokeDashoffset: 0, duration: 0.2, ease: "power1.in" }, 5.42)
      .to("[data-milk]", { opacity: 1, y: -98, duration: 0.5, ease: "power1.out" }, 5.5)
      .to("[data-foam]", { opacity: 1, y: -106, duration: 0.5, ease: "power1.out" }, 5.52)
      .to("[data-crema]", { opacity: 0, duration: 0.2 }, 5.55)
      .to("[data-milk-stream]", { strokeDashoffset: -1, duration: 0.15 }, 5.88)
      /* 07 — cut to overhead: latte art */
      .to("[data-top]", { opacity: 1, duration: 0.3, ease: "power1.inOut" }, 6)
      .fromTo("[data-top]", { scale: 1.12, transformOrigin: "50% 50%" }, { scale: 1, duration: 0.6, ease: "power2.out" }, 6)
      .to("[data-art]", { strokeDashoffset: 0, duration: 0.18, stagger: 0.09, ease: "power1.inOut" }, 6.25);

    // photo + caption crossfades
    stepImage.forEach((img, i) => {
      if (i === 0 || stepImage[i - 1] !== img) {
        tl.to(photos, { opacity: (j: number) => (j === img ? 1 : 0), duration: 0.3, ease: "none" }, i);
      }
    });
    if (!reduce) {
      gsap.set(captions.slice(1), { opacity: 0 });
      captions.forEach((c, i) => {
        if (i === 0) return;
        tl.to(captions[i - 1], { opacity: 0, y: -20, duration: 0.15 }, i - 0.05);
        tl.fromTo(c, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.2, immediateRender: false }, i + 0.05);
      });
    }
    tl.fromTo("[data-brew-progress]", { scaleX: 0 }, { scaleX: 1, duration: 7, ease: "none" }, 0);
    tl.set({}, {}, 7);

    // reduced motion: show the finished cup, no pinning
    if (reduce) tl.progress(1).pause();
  });

  return (
    <section id="brewing" ref={scope} className="relative bg-espresso pt-24 md:pt-36" aria-labelledby="brewing-heading">
      <div className="container-x" id="brewing-heading">
        <SectionHeading
          eyebrow="The art of brewing"
          lines={["Crafted with passion.", "Brewed with precision."]}
          intro="Seven steps, twenty-eight seconds, and a few thousand hours of practice. Scroll to pull the shot."
          className="max-w-5xl"
        />
      </div>

      <div data-pin className="relative h-svh min-h-[600px] overflow-hidden motion-reduce:h-auto motion-reduce:overflow-visible">
        <div className="container-x grid h-full content-center items-center gap-8 py-20 lg:grid-cols-12 lg:content-normal lg:gap-10 lg:py-10">
          {/* Stage */}
          <div className="relative order-1 lg:order-2 lg:col-span-8">
            <div className="relative mx-auto aspect-[4/3] max-h-[52svh] w-full overflow-hidden rounded-[1.75rem] bg-roast ring-1 ring-cream/10 lg:max-h-[82svh] lg:rounded-[2rem]">
              {brewingImages.map((im, i) => (
                <div key={im.src} data-photo className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }} aria-hidden="true">
                  <Picture image={im} sizes="(min-width:1024px) 60vw, 100vw" className="h-full w-full scale-110 object-cover blur-[2px]" />
                </div>
              ))}
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_55%,rgba(23,16,13,0.45),rgba(23,16,13,0.92)_75%)]" aria-hidden="true" />
              <div className="absolute inset-0 p-[2%]">
                <BrewingScene />
              </div>
              <div className="absolute inset-x-6 bottom-5 h-px bg-cream/15">
                <div data-brew-progress className="h-full origin-left scale-x-0 bg-crema" />
              </div>
            </div>
          </div>

          {/* Steps + caption */}
          <div className="relative order-2 self-start lg:order-1 lg:col-span-4 lg:self-center">
            <ol className="mb-6 flex gap-2 lg:mb-10 lg:flex-col lg:gap-3" aria-label="Brewing steps">
              {brewingSteps.map((s, i) => (
                <li
                  key={s.no}
                  data-step
                  data-active={i === 0 ? "" : undefined}
                  className="group flex items-center gap-4 text-ink/35 transition-colors duration-500 data-[active]:text-cream"
                >
                  <span className="h-1 w-6 rounded-full bg-cream/15 transition-all duration-500 group-data-[active]:w-10 group-data-[active]:bg-caramel lg:w-8 lg:group-data-[active]:w-14" />
                  <span className="hidden text-sm tracking-[0.18em] uppercase lg:inline">
                    {s.no} · {s.title}
                  </span>
                </li>
              ))}
            </ol>
            <div className="relative min-h-[150px] lg:min-h-[190px] motion-reduce:min-h-0">
              {brewingSteps.map((s) => (
                <div key={s.no} data-caption className="absolute inset-x-0 top-0 motion-reduce:static motion-reduce:mb-6">
                  <p className="font-display text-6xl leading-none text-crema/90 lg:text-7xl">{s.no}</p>
                  <h3 className="display mt-2 text-3xl text-cream lg:text-4xl">{s.title}</h3>
                  <p className="mt-3 max-w-sm leading-relaxed text-ink/65">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
