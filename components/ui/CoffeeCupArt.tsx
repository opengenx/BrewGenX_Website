import { useId } from "react";

type Props = {
  className?: string;
  /**
   * When true the cup renders its own static coffee surface (crema + latte art).
   * The hero leaves this off: there the liquid is drawn live on canvas.
   */
  filled?: boolean;
  /** Attach data-rim to the inner rim ellipse so canvas code can measure it. */
  rimRef?: React.Ref<SVGEllipseElement>;
};

/**
 * A premium ceramic cup + saucer, drawn as layered SVG with soft studio
 * shading. viewBox is 400 × 300; the inner rim ellipse sits at (200, 70).
 */
export default function CoffeeCupArt({ className, filled = false, rimRef }: Props) {
  const id = useId().replace(/:/g, "");
  const g = (n: string) => `${n}-${id}`;

  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <radialGradient id={g("saucer")} cx="50%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#fbf4e8" />
          <stop offset="55%" stopColor="#e6d7c2" />
          <stop offset="85%" stopColor="#b9a48b" />
          <stop offset="100%" stopColor="#7e6a56" />
        </radialGradient>
        <radialGradient id={g("well")} cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#d9c8b1" />
          <stop offset="100%" stopColor="#a48f78" />
        </radialGradient>
        <linearGradient id={g("body")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#7d6957" />
          <stop offset="12%" stopColor="#c8b59e" />
          <stop offset="30%" stopColor="#fffaf2" />
          <stop offset="46%" stopColor="#f3e8d8" />
          <stop offset="74%" stopColor="#cdb9a1" />
          <stop offset="92%" stopColor="#8c7764" />
          <stop offset="100%" stopColor="#5e4b3c" />
        </linearGradient>
        <linearGradient id={g("bodyShade")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#000" stopOpacity="0" />
          <stop offset="70%" stopColor="#000" stopOpacity="0.04" />
          <stop offset="100%" stopColor="#2a1408" stopOpacity="0.35" />
        </linearGradient>
        <linearGradient id={g("interior")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#a8927a" />
          <stop offset="55%" stopColor="#e2d4c0" />
          <stop offset="100%" stopColor="#f7efe3" />
        </linearGradient>
        <linearGradient id={g("rim")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#cbb8a0" />
          <stop offset="35%" stopColor="#fffdf8" />
          <stop offset="70%" stopColor="#efe3d1" />
          <stop offset="100%" stopColor="#a8927a" />
        </linearGradient>
        <linearGradient id={g("handle")} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stopColor="#efe3d2" />
          <stop offset="60%" stopColor="#bfa98f" />
          <stop offset="100%" stopColor="#6d5847" />
        </linearGradient>
        <radialGradient id={g("coffee")} cx="46%" cy="42%" r="62%">
          <stop offset="0%" stopColor="#c58a52" />
          <stop offset="38%" stopColor="#9a5a2c" />
          <stop offset="78%" stopColor="#5a2f17" />
          <stop offset="100%" stopColor="#2e170b" />
        </radialGradient>
        <filter id={g("blur8")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
        <filter id={g("blur3")} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <clipPath id={g("rimClip")}>
          <ellipse cx="200" cy="70" rx="113" ry="20.5" />
        </clipPath>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="200" cy="268" rx="200" ry="26" fill="#000" opacity="0.55" filter={`url(#${g("blur8")})`} />

      {/* Saucer */}
      <ellipse cx="200" cy="254" rx="192" ry="36" fill="#5d4a3a" />
      <ellipse cx="200" cy="249" rx="192" ry="34" fill={`url(#${g("saucer")})`} />
      <ellipse cx="200" cy="246" rx="118" ry="19" fill={`url(#${g("well")})`} opacity="0.85" />
      <path d="M30 240 Q200 205 370 240" stroke="#fff" strokeOpacity="0.35" strokeWidth="2" fill="none" filter={`url(#${g("blur3")})`} />

      {/* Contact shadow of cup on saucer */}
      <ellipse cx="205" cy="242" rx="80" ry="10" fill="#2a1408" opacity="0.55" filter={`url(#${g("blur3")})`} />

      {/* Handle (behind body edge) */}
      <path d="M312 96 C 372 84, 388 160, 318 184" stroke={`url(#${g("handle")})`} strokeWidth="17" fill="none" strokeLinecap="round" />
      <path d="M314 104 C 360 98, 368 156, 318 172" stroke="#5c4838" strokeOpacity="0.35" strokeWidth="4" fill="none" strokeLinecap="round" />

      {/* Body */}
      <path d="M80 70 C 80 168, 118 232, 168 240 L 232 240 C 282 232, 320 168, 320 70 Z" fill={`url(#${g("body")})`} />
      <path d="M80 70 C 80 168, 118 232, 168 240 L 232 240 C 282 232, 320 168, 320 70 Z" fill={`url(#${g("bodyShade")})`} />
      {/* Specular streak */}
      <path d="M128 92 C 124 150, 140 196, 162 220" stroke="#fff" strokeOpacity="0.7" strokeWidth="9" fill="none" strokeLinecap="round" filter={`url(#${g("blur3")})`} />
      {/* Caramel rim light on the shadow side */}
      <path d="M318 84 C 316 160, 288 220, 236 238" stroke="#d9a066" strokeOpacity="0.45" strokeWidth="2.5" fill="none" filter={`url(#${g("blur3")})`} />

      {/* Rim (lip thickness) */}
      <ellipse cx="200" cy="70" rx="120" ry="24" fill={`url(#${g("rim")})`} />
      {/* Interior wall */}
      <ellipse ref={rimRef} data-rim cx="200" cy="70" rx="113" ry="20.5" fill={`url(#${g("interior")})`} />
      {/* Shadow cast by the back of the rim onto the interior */}
      <ellipse cx="200" cy="62" rx="110" ry="14" fill="#3a2414" opacity="0.28" filter={`url(#${g("blur3")})`} clipPath={`url(#${g("rimClip")})`} />

      {filled && (
        <g clipPath={`url(#${g("rimClip")})`}>
          <ellipse cx="200" cy="74" rx="108" ry="18" fill={`url(#${g("coffee")})`} />
          {/* rosetta latte art */}
          <g opacity="0.92" fill="#f6e9d6">
            <path d="M200 60 C 214 61, 226 66, 228 72 C 226 79, 214 84, 200 86 C 186 84, 174 79, 172 72 C 174 66, 186 61, 200 60 Z" opacity="0.18" />
            <path d="M200 64 C 210 65, 218 68, 219 72 C 218 77, 210 80, 200 81 C 190 80, 182 77, 181 72 C 182 68, 190 65, 200 64 Z" opacity="0.5" />
            <path d="M200 67 C 206 67.5, 210 69.5, 210.5 72 C 210 75, 206 77, 200 77.5 C 194 77, 190 75, 189.5 72 C 190 69.5, 194 67.5, 200 67 Z" />
          </g>
          <ellipse cx="200" cy="74" rx="108" ry="18" fill="none" stroke="#2a140a" strokeWidth="3" opacity="0.6" />
          <ellipse cx="176" cy="66" rx="40" ry="4" fill="#fff" opacity="0.18" filter={`url(#${g("blur3")})`} />
        </g>
      )}

      {/* Front lip highlight */}
      <path d="M86 76 Q 200 112 314 76" stroke="#fffaf2" strokeOpacity="0.85" strokeWidth="2" fill="none" />
    </svg>
  );
}
