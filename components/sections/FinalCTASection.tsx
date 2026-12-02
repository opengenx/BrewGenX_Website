"use client";

import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { finalCta } from "@/lib/content";
import RevealText from "@/components/ui/RevealText";
import Button from "@/components/ui/Button";
import CoffeeCupArt from "@/components/ui/CoffeeCupArt";
import SteamAnimation from "@/components/animations/SteamAnimation";
import CoffeeBeanParticles from "@/components/animations/CoffeeBeanParticles";

/**
 * SECTION 9: One last sip. A single cup under a warm spotlight; the cup
 * rises into the light as you arrive, steam curls up through the headline.
 */
export default function FinalCTASection() {
  const scope = useGSAPAnimation<HTMLElement>(({ reduce, root }) => {
    if (reduce) return;
    const tl = gsap.timeline({
      scrollTrigger: { trigger: root, start: "top 75%", end: "top 5%", scrub: 1 },
    });
    tl.fromTo("[data-spot]", { opacity: 0, scaleX: 0.4 }, { opacity: 1, scaleX: 1, ease: "power2.out" }, 0)
      .fromTo("[data-final-cup]", { y: 160, scale: 0.8, rotate: -6 }, { y: 0, scale: 1, rotate: 0, ease: "power3.out" }, 0)
      .fromTo("[data-final-glow]", { opacity: 0 }, { opacity: 1 }, 0.3);

    gsap.fromTo(
      "[data-final-cta] > *",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 1.2, stagger: 0.1, ease: "expo.out", scrollTrigger: { trigger: "[data-final-cta]", start: "top 92%", once: true } },
    );
  });

  return (
    <section ref={scope} id="visit-cta" className="relative isolate overflow-hidden bg-espresso pt-36 pb-28 md:pt-48 md:pb-36" aria-labelledby="final-heading">
      {/* spotlight */}
      <div data-spot className="pointer-events-none absolute top-0 left-1/2 -z-10 h-[95%] w-[min(1100px,140vw)] -translate-x-1/2 origin-top bg-[conic-gradient(from_180deg_at_50%_0%,transparent_155deg,rgba(255,214,170,0.13)_172deg,rgba(255,214,170,0.2)_180deg,rgba(255,214,170,0.13)_188deg,transparent_205deg)] blur-xl" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-80" aria-hidden="true">
        <CoffeeBeanParticles className="h-full w-full" count={20} mode="rise" parallax={34} />
      </div>

      <div className="container-x relative flex flex-col items-center text-center">
        <p className="eyebrow mb-8 flex items-center gap-4">
          <span className="h-px w-10 bg-caramel/60" aria-hidden="true" />
          One last sip
          <span className="h-px w-10 bg-caramel/60" aria-hidden="true" />
        </p>
        <RevealText
          lines={finalCta.heading}
          className="display relative z-0 text-[clamp(2.8rem,8vw,8.6rem)] text-cream uppercase"
          lineClassName={(i) => (i === 1 ? "italic normal-case text-crema" : "")}
        />
        <span id="final-heading" className="sr-only">{finalCta.heading.join(" ")}</span>

        <div className="relative z-10 -mt-[clamp(1rem,4vw,4rem)] w-[min(560px,86vw)]">
          <div data-final-glow className="absolute bottom-[-8%] left-1/2 h-1/2 w-[130%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(217,160,102,0.28),transparent_65%)] blur-2xl" aria-hidden="true" />
          <SteamAnimation className="pointer-events-none absolute bottom-[66%] left-1/2 h-[150%] w-[80%] -translate-x-1/2" intensity={1} spread={0.42} origin={0.98} />
          <div data-final-cup className="relative">
            <CoffeeCupArt filled className="w-full drop-shadow-[0_50px_70px_rgba(0,0,0,0.6)]" />
          </div>
        </div>

        <div data-final-cta className="relative z-10 mt-12 flex flex-col items-center">
          <p className="max-w-md text-lg text-ink/75 md:text-xl">{finalCta.sub}</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3 md:gap-4">
            {finalCta.ctas.map((c) => (
              <Button key={c.label} href={c.href} variant={c.variant}>
                {c.label}
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
