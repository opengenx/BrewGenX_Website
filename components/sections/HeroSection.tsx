"use client";

import { useRef } from "react";
import { gsap } from "@/lib/gsap";
import { useGSAPAnimation } from "@/hooks/useGSAPAnimation";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { hero } from "@/lib/content";
import CoffeePourAnimation, { createPourState, type PourState } from "@/components/animations/CoffeePourAnimation";
import CoffeeBeanParticles from "@/components/animations/CoffeeBeanParticles";
import CoffeeCupArt from "@/components/ui/CoffeeCupArt";
import KettleArt from "@/components/ui/KettleArt";
import RevealText from "@/components/ui/RevealText";
import Button from "@/components/ui/Button";

/**
 * SECTION 1 + 2 — Cinematic pour, then a pinned scroll timeline where the
 * camera follows the stream down into the cup until the coffee floods the
 * screen and becomes the background of the story section.
 */
export default function HeroSection() {
  const pour = useRef<PourState>(createPourState());
  const rimRef = useRef<SVGEllipseElement>(null);
  const tipRef = useRef<SVGCircleElement>(null);
  const reduce = useReducedMotion();

  const scope = useGSAPAnimation<HTMLElement>(({ isDesktop, reduce, q, root }) => {
    const p = pour.current;

    if (reduce) {
      Object.assign(p, { flow: 1, head: 1, level: 0.8, steam: 0 });
      gsap.set("[data-kettle]", { rotate: -26 });
      return;
    }

    /* ------------------------- Intro (on load) ------------------------- */
    const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
    intro
      .fromTo("[data-bg]", { opacity: 0, scale: 1.15 }, { opacity: 1, scale: 1, duration: 2.2, ease: "power2.out" }, 0)
      .fromTo("[data-cup]", { opacity: 0, scale: 0.78, y: 70 }, { opacity: 1, scale: 1, y: 0, duration: 1.6 }, 0.25)
      .fromTo("[data-kettle]", { opacity: 0, x: 140, y: -160, rotate: 6 }, { opacity: 1, x: 0, y: 0, rotate: -26, duration: 1.7, ease: "power3.inOut" }, 0.45)
      .to(p, { flow: 1, duration: 0.25, ease: "power1.out" }, 1.75)
      .to(p, { head: 1, duration: 0.5, ease: "power2.in" }, 1.75)
      .to(p, { level: 0.84, duration: 7, ease: "sine.out" }, 2.15)
      .to(p, { steam: 1, duration: 3, ease: "sine.inOut" }, 2.4)
      .fromTo("[data-reveal-line] > span", { y: 0, yPercent: 110, rotate: 3 }, { y: 0, yPercent: 0, rotate: 0, duration: 1.4, stagger: 0.11 }, 0.7)
      .fromTo("[data-intro]", { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 1.15);

    /* --------------------- Mouse parallax (desktop) --------------------- */
    let onMove: ((e: PointerEvent) => void) | undefined;
    if (isDesktop) {
      const sx = gsap.quickTo("[data-mouse]", "x", { duration: 1.2, ease: "power3.out" });
      const sy = gsap.quickTo("[data-mouse]", "y", { duration: 1.2, ease: "power3.out" });
      const kx = gsap.quickTo("[data-kettle-par]", "x", { duration: 1.4, ease: "power3.out" });
      const ky = gsap.quickTo("[data-kettle-par]", "y", { duration: 1.4, ease: "power3.out" });
      const lx = gsap.quickTo("[data-light]", "x", { duration: 2, ease: "power3.out" });
      const tx = gsap.quickTo("[data-copy-par]", "x", { duration: 1.6, ease: "power3.out" });
      onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        sx(nx * 22);
        sy(ny * 14);
        kx(nx * 34);
        ky(ny * 18);
        lx(nx * -60);
        tx(nx * -10);
      };
      window.addEventListener("pointermove", onMove, { passive: true });
    }

    /* ------------- Scroll: follow the stream into the cup -------------- */
    const section = root;
    const scene = q("[data-scene]")[0] as HTMLElement;

    const par = q("[data-parallax]")[0] as HTMLElement;
    const cup = q("[data-cup]")[0] as HTMLElement;

    /**
     * Where is the cup rim when nothing is transformed? Uses offset* metrics
     * (which ignore transforms) so intro/mouse motion can't skew the zoom.
     * Returns the translate that centres the rim in the viewport, and the
     * transform-origin (rim position inside the scene box) to zoom around.
     */
    const measure = () => {
      gsap.set(scene, { x: 0, y: 0, scale: 1 });
      const sec = section.getBoundingClientRect();
      const sc = scene.getBoundingClientRect();
      const pr = par.getBoundingClientRect();
      // [data-parallax] is never animated, so its rect is the true layout box
      const rimX = pr.left + cup.offsetLeft + cup.offsetWidth * 0.5;
      const rimY = pr.top + cup.offsetTop + cup.offsetWidth * 0.75 * (70 / 300);
      gsap.set(scene, { transformOrigin: `${rimX - sc.left}px ${rimY - sc.top}px` });
      return { x: sec.left + sec.width / 2 - rimX, y: sec.top + sec.height * 0.5 - rimY };
    };
    let off = measure();

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: isDesktop ? "+=150%" : "+=95%",
        pin: true,
        scrub: 0.9,
        // scrolling before the intro ends: finish it so the two never fight
        onUpdate: (self) => {
          if (self.progress > 0.001 && intro.progress() < 1) intro.progress(1);
        },
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onRefreshInit: () => {
          off = measure();
        },
      },
    });

    tl.to("[data-copy]", { y: -90, opacity: 0, duration: 0.22, ease: "power2.in" }, 0)
      .to("[data-cue]", { opacity: 0, duration: 0.08 }, 0)
      // the kettle lifts away → the stream stretches downward, camera follows it
      .fromTo("[data-kettle]", { yPercent: 0, rotate: -26 }, { yPercent: -150, rotate: -32, duration: 0.42, ease: "power1.in", immediateRender: false }, 0.02)
      .to(scene, { x: () => off.x, y: () => off.y, scale: isDesktop ? 1.5 : 1.35, duration: 0.34, ease: "power2.inOut" }, 0.04)
      .fromTo(p, { level: 0.84 }, { level: 0.97, duration: 0.3, immediateRender: false }, 0.1)
      .to(scene, { scale: 6.5, duration: 0.42, ease: "power3.in" }, 0.38)
      .fromTo(p, { flow: 1 }, { flow: 0, duration: 0.14, immediateRender: false }, 0.5)
      .fromTo(p, { steam: 1 }, { steam: 0.25, duration: 0.2, immediateRender: false }, 0.4)
      .to("[data-beans]", { opacity: 0, scale: 1.4, duration: 0.3 }, 0.4)
      .fromTo(
        "[data-flood]",
        { clipPath: "circle(0% at 50% 50%)" },
        { clipPath: "circle(78% at 50% 50%)", duration: 0.24, ease: "power2.in" },
        0.6,
      )
      .fromTo("[data-ring]", { scale: 0.2, opacity: 0 }, { scale: 2.6, opacity: 0.6, duration: 0.16, ease: "power2.out" }, 0.78)
      .to("[data-ring]", { opacity: 0, duration: 0.08 }, 0.92)
      .to("[data-flood-crema]", { opacity: 0, duration: 0.18 }, 0.82)
      .fromTo("[data-flood-title]", { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.14, ease: "power2.out" }, 0.84);

    return () => {
      if (onMove) window.removeEventListener("pointermove", onMove);
    };
  });

  return (
    <section
      id="top"
      ref={scope}
      className="relative h-svh min-h-[640px] overflow-hidden bg-espresso"
      aria-label="Welcome"
    >
      {/* Background: warm light pool + vignette */}
      <div data-bg className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_58%,#3b2418_0%,#22150f_38%,#17100d_70%)] max-lg:bg-[radial-gradient(ellipse_at_50%_36%,#3b2418_0%,#22150f_42%,#17100d_75%)]" />
        <div data-light className="absolute top-[-20%] left-[40%] h-[90%] w-[45%] rotate-[14deg] bg-[linear-gradient(180deg,rgba(255,214,170,0.13),rgba(255,214,170,0))] blur-3xl max-lg:left-[25%] max-lg:w-[60%]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(8,5,3,0.75)_100%)]" />
      </div>

      <div data-beans className="absolute inset-0" aria-hidden="true">
        <CoffeeBeanParticles className="h-full w-full" count={24} parallax={26} />
      </div>

      <div className="container-x relative grid h-full grid-rows-[minmax(0,1fr)_auto] lg:grid-cols-12 lg:grid-rows-1">
        {/* Pour scene */}
        <div className="relative row-start-1 lg:col-span-5 lg:col-start-8">
          <div data-scene className="absolute inset-0 will-change-transform">
            <div data-parallax className="absolute bottom-[2%] left-1/2 aspect-[4/5] lg:left-[42%] h-[96%] max-h-[760px] -translate-x-1/2 max-lg:bottom-0 max-lg:h-[calc(100%-4.5rem)] max-lg:max-w-[82vw] lg:top-1/2 lg:bottom-auto lg:h-[78%] lg:-translate-y-[42%]">
              {/* warm pool of light under the cup */}
              <div className="absolute bottom-[-4%] left-1/2 h-[30%] w-[120%] -translate-x-1/2 rounded-[50%] bg-[radial-gradient(ellipse,rgba(217,160,102,0.24),transparent_65%)] blur-2xl" aria-hidden="true" />
              <div data-mouse className="absolute inset-0">
              <div data-cup className="absolute bottom-[4%] left-[12%] w-[76%]">
                <CoffeeCupArt className="w-full drop-shadow-[0_40px_60px_rgba(0,0,0,0.55)]" rimRef={rimRef} />
              </div>
              <div data-kettle-par className="absolute inset-0">
                <div data-kettle className="absolute top-[2.4%] left-[55.9%] w-[48%] origin-[4.4%_37.3%]">
                  <KettleArt className="w-full drop-shadow-[0_30px_40px_rgba(0,0,0,0.5)]" tipRef={tipRef} />
                </div>
              </div>
              </div>
            </div>
          </div>
        </div>

        {/* Copy */}
        <div data-copy className="relative z-10 row-start-2 pb-10 lg:col-span-7 lg:col-start-1 lg:row-start-1 lg:flex lg:flex-col lg:justify-center lg:pb-0">
          <div data-copy-par>
            <p data-intro className="eyebrow mb-5 flex items-center gap-4 lg:mb-8">
              <span className="h-px w-10 bg-caramel/60" aria-hidden="true" />
              {hero.eyebrow}
            </p>
            <RevealText
              as="h1"
              mode="manual"
              lines={hero.headingLines}
              className="display text-[clamp(2.9rem,6vw,6.6rem)] text-cream uppercase"
              lineClassName={(i) => (i === 2 ? "italic normal-case text-crema" : "")}
            />
            <p data-intro className="mt-5 max-w-md text-base leading-relaxed text-ink/75 md:text-lg lg:mt-8">
              {hero.sub}
            </p>
            <div data-intro className="mt-7 flex flex-wrap gap-3 lg:mt-10 lg:gap-4">
              {hero.ctas.map((c) => (
                <Button key={c.label} href={c.href} variant={c.variant}>
                  {c.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Live liquid — above the cup, below the copy */}
      <CoffeePourAnimation
        state={pour}
        rimRef={rimRef}
        tipRef={tipRef}
        still={reduce}
        className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      />

      {/* Scroll cue */}
      <div data-cue data-intro className="absolute right-[var(--gutter)] bottom-8 z-10 hidden items-center gap-3 text-[0.68rem] tracking-[0.3em] text-ink/60 uppercase lg:flex">
        Scroll to pour
        <span className="relative h-12 w-px overflow-hidden bg-cream/15">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[drip_1.8s_ease-in_infinite] bg-caramel" />
        </span>
      </div>

      {/* Coffee flood: the liquid fills the screen and becomes the next section */}
      <div data-flood className="pointer-events-none absolute inset-0 z-20 bg-roast [clip-path:circle(0%_at_50%_50%)]" aria-hidden="true">
        <div data-flood-crema className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,#c98f57_0%,#a8662f_18%,#6d381a_42%,#3a1d0d_70%,#2a1b15_100%)]" />
        <div data-ring className="absolute top-1/2 left-1/2 size-[40vmin] -translate-1/2 rounded-full border border-crema/50 opacity-0" />
        <p data-flood-title className="absolute inset-x-0 top-1/2 -translate-y-1/2 text-center font-display text-[clamp(1.6rem,3.4vw,3rem)] text-cream/90 italic opacity-0">
          let&rsquo;s go back to where it began…
        </p>
      </div>
    </section>
  );
}
