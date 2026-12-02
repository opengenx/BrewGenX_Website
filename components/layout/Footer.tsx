import { Clock, Mail, MapPin, Phone } from "lucide-react";
import Logo from "@/components/ui/Logo";
import SocialIcon from "@/components/ui/SocialIcon";
import { brand, footerMenuLinks, marqueeWords, navLinks } from "@/lib/content";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer id="visit" className="grain relative overflow-hidden bg-[#110b09] pt-20 text-ink/75 md:pt-28">
      {/* oversized wordmark marquee */}
      <div className="pointer-events-none mb-16 overflow-hidden border-y border-cream/8 py-6 md:mb-24" aria-hidden="true">
        <div className="marquee flex w-max gap-12 whitespace-nowrap">
          {[...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="flex items-center gap-12 font-display text-5xl text-cream/80 italic md:text-7xl">
              {w}
              <span className="inline-block size-3 rotate-45 rounded-[50%] bg-caramel" />
            </span>
          ))}
        </div>
      </div>

      <div className="container-x grid grid-cols-2 gap-x-6 gap-y-14 pb-16 lg:grid-cols-12 lg:gap-10">
        <div className="col-span-2 lg:col-span-4">
          <a href="#top" className="text-cream" aria-label={`${brand.name} — back to top`}>
            <Logo />
          </a>
          <p className="mt-6 max-w-sm leading-relaxed">{brand.description}</p>
          <ul className="mt-8 flex gap-3">
            {brand.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="grid size-11 place-items-center rounded-full border border-cream/15 text-cream transition-colors hover:border-caramel hover:bg-caramel hover:text-espresso"
                >
                  <SocialIcon name={s.icon} />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <nav className="lg:col-span-2" aria-label="Footer">
          <h3 className="eyebrow mb-5">Explore</h3>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-cream">{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-2">
          <h3 className="eyebrow mb-5">Menu</h3>
          <ul className="space-y-3">
            {footerMenuLinks.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="transition-colors hover:text-cream">{l.label}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 space-y-8 lg:col-span-4">
          <div className="grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="eyebrow mb-5 flex items-center gap-2"><MapPin className="size-3.5" /> Find us</h3>
              <address className="leading-relaxed not-italic">
                {brand.address.map((a) => (
                  <span key={a} className="block">{a}</span>
                ))}
              </address>
              <a href={brand.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 inline-block text-sm text-caramel underline-offset-4 hover:underline">
                Get directions →
              </a>
            </div>
            <div>
              <h3 className="eyebrow mb-5 flex items-center gap-2"><Clock className="size-3.5" /> Opening hours</h3>
              <dl className="space-y-1.5 text-sm">
                {brand.hours.map((h) => (
                  <div key={h.days} className="flex justify-between gap-4">
                    <dt>{h.days}</dt>
                    <dd className="text-cream">{h.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="flex flex-col gap-3 border-t border-cream/10 pt-6 text-sm sm:flex-row sm:gap-8">
            <a href={`tel:${brand.phone.replace(/[^+\d]/g, "")}`} className="flex items-center gap-2 hover:text-cream"><Phone className="size-4 text-caramel" /> {brand.phone}</a>
            <a href={`mailto:${brand.email}`} className="flex items-center gap-2 hover:text-cream"><Mail className="size-4 text-caramel" /> {brand.email}</a>
          </div>
        </div>
      </div>

      <div className="border-t border-cream/8">
        <div className="container-x flex flex-col items-center justify-between gap-3 py-7 text-xs tracking-wide text-ink/45 sm:flex-row">
          <p>© {year} {brand.name}. All rights reserved.</p>
          <p>Brewed with care · Photography via Unsplash</p>
        </div>
      </div>
    </footer>
  );
}
