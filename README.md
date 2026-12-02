# BrewGenX: Specialty Coffee Website

An immersive, scroll-driven single-page site for a specialty coffee house, told as one continuous pour.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript · Tailwind CSS 4 · GSAP + ScrollTrigger · Framer Motion · Lenis · Lucide

## Run

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site written to /out, deploy anywhere
```

## The story, section by section

| # | Section | Technique |
|---|---------|-----------|
| 1 | Hero: live coffee pour | SVG ceramic cup + copper kettle; **canvas** liquid (ballistic stream with varicose wobble, travelling highlights, crema surface, ripple rings, splash droplets, steam); GSAP intro timeline; mouse parallax |
| 2 | Into the cup | Pinned ScrollTrigger: kettle lifts, camera follows the stream, zooms into the cup, crema floods the screen and becomes the next section's background |
| 3 | Every cup has a story | Sticky image stack that "blooms" from sourced → roasted → ground → brewed; scroll-drawn coffee stream links the chapters; falling beans |
| 4 | Made to be savoured | Desktop pinned horizontal gallery with tone-shifting backdrop; native snap carousel on touch; accessible product dialog |
| 5 | The art of brewing | Pinned, scrubbed SVG espresso bar: beans → grinder → portafilter → extraction → glass → milk → overhead latte art |
| 6 | More than a coffee break | Editorial grid: clip-path reveals, depth parallax, drifting outline type |
| 7 | Why choose us | Custom icons that draw on scroll and animate on hover, cursor glow |
| 8 | Brewed with love | Editorial quote carousel: autoplay with pause, swipe, arrow keys, live region |
| 9 | One last sip | Spotlit cup rising into view with canvas steam |
| 10 | Footer | Address, hours, contact, socials, marquee |

`StreamConnector`s pour across every section boundary, so the coffee stream threads the whole page.

## Editing content

All copy, prices, images, hours and links live in **`lib/content.ts`**. Images are referenced by base name. Each one ships as `public/images/<name>-800.webp` and `-1600.webp` and is served via `srcset`.

## Project structure

```
app/                  layout (fonts, metadata), page, global styles
components/
  layout/             Navbar, Footer
  sections/           Hero, CoffeeStory, SignatureMenu, Brewing (+ BrewingScene SVG),
                      CafeExperience, WhyChooseUs, Testimonials, FinalCTA
  animations/         CoffeePourAnimation (canvas), SteamAnimation, CoffeeBeanParticles,
                      ScrollTransitions (StreamConnector, ClipReveal), SmoothScroll (Lenis)
  ui/                 Button (magnetic), RevealText, SectionHeading, CoffeeCard,
                      ProductDialog, CoffeeCupArt, KettleArt, Picture, Logo, CustomCursor
hooks/                useGSAPAnimation (scoped, responsive, reduced-motion aware), useInView…
lib/                  content.ts, gsap.ts, lenis.ts, canvas.ts (steam + bean sprites)
public/images/        optimised WebP photography (800w / 1600w)
```

## Performance & accessibility notes

- Particles, steam and liquid each draw on a **single canvas** with pre-rendered sprites, and every loop pauses off-screen.
- All GSAP timelines and ScrollTriggers are created through `gsap.matchMedia` inside `useGSAP`, so they are reverted on unmount and on breakpoint change.
- **Reduced motion:** no Lenis, no pinning, no intro hiding. The pour renders as a still frame and the brewing scene shows its finished state with all steps listed.
- **Mobile:** dedicated portrait hero, shorter pins, a native swipe carousel instead of a pinned gallery, fewer particles and a capped DPR.
- The custom cursor appears only for fine pointers with motion allowed.
- Inline script sets `.motion-ok` before paint, so animated elements never flash. Explicit image dimensions prevent layout shift.

## Credits

Photography from [Unsplash](https://unsplash.com) (free to use under the Unsplash License). Cup, kettle, espresso bar and icon artwork are original SVG.
