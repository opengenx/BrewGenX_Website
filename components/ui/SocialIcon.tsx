type Props = { name: "instagram" | "tiktok" | "pinterest"; className?: string };

/** Minimal brand glyphs (lucide-react no longer ships brand icons). */
export default function SocialIcon({ name, className = "size-5" }: Props) {
  const common = { className, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "instagram")
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4.2" />
        <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
      </svg>
    );
  if (name === "tiktok")
    return (
      <svg {...common}>
        <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
        <path d="M14 3c.4 2.6 2.2 4.4 5 4.6" />
      </svg>
    );
  return (
    <svg {...common}>
      <circle cx="12" cy="12" r="9" />
      <path d="M11 8.5c3.5-1 6 1 5 4s-4 3-5 1.5M11.5 10l-2.5 10" />
    </svg>
  );
}
