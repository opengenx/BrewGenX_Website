import { brand } from "@/lib/content";

/** Wordmark with a coffee-bean glyph. */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <circle cx="16" cy="16" r="15" fill="none" stroke="currentColor" strokeOpacity="0.35" />
        <ellipse cx="16" cy="16" rx="7.5" ry="10.5" transform="rotate(28 16 16)" fill="#b97842" />
        <path d="M18.6 6.6c-4.4 3.4-.8 8.8-5.2 18.8" stroke="#17100d" strokeWidth="1.6" fill="none" strokeLinecap="round" />
      </svg>
      <span className="font-display text-[1.6rem] leading-none font-semibold tracking-tight">
        {brand.name.replace("X", "")}
        <span className="text-caramel italic">X</span>
      </span>
    </span>
  );
}
