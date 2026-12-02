import { useId } from "react";

type Props = {
  className?: string;
  /** Tiny marker at the spout tip; canvas reads its screen position each frame. */
  tipRef?: React.Ref<SVGCircleElement>;
};

/**
 * Copper gooseneck pour-over kettle, facing left. viewBox 0 0 320 260.
 * The spout tip sits at (16, 96).
 */
export default function KettleArt({ className, tipRef }: Props) {
  const id = useId().replace(/:/g, "");
  const g = (n: string) => `${n}-${id}`;

  return (
    <svg viewBox="0 0 320 260" className={className} aria-hidden="true" overflow="visible">
      <defs>
        <linearGradient id={g("copper")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#3b1c0e" />
          <stop offset="18%" stopColor="#8a4a27" />
          <stop offset="38%" stopColor="#e4a26c" />
          <stop offset="52%" stopColor="#b9703f" />
          <stop offset="80%" stopColor="#6a3519" />
          <stop offset="100%" stopColor="#2a1208" />
        </linearGradient>
        <linearGradient id={g("copperV")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#fff" stopOpacity="0.25" />
          <stop offset="40%" stopColor="#fff" stopOpacity="0" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={g("spout")} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#e9ad78" />
          <stop offset="50%" stopColor="#a35f33" />
          <stop offset="100%" stopColor="#4a220f" />
        </linearGradient>
        <linearGradient id={g("wood")} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0%" stopColor="#2a160c" />
          <stop offset="50%" stopColor="#5c3520" />
          <stop offset="100%" stopColor="#1e0f07" />
        </linearGradient>
        <filter id={g("soft")} x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.2" />
        </filter>
      </defs>

      {/* Gooseneck spout */}
      <path d="M122 196 C 84 206, 62 178, 52 140 C 44 112, 32 100, 16 96" stroke="#2a1208" strokeWidth="15" fill="none" strokeLinecap="round" />
      <path d="M122 196 C 84 206, 62 178, 52 140 C 44 112, 32 100, 16 96" stroke={`url(#${g("spout")})`} strokeWidth="11" fill="none" strokeLinecap="round" />
      <path d="M118 190 C 86 198, 68 174, 58 140 C 50 114, 38 102, 22 97" stroke="#ffd9b0" strokeOpacity="0.55" strokeWidth="2" fill="none" filter={`url(#${g("soft")})`} />
      <circle ref={tipRef} data-tip cx="14" cy="97" r="1" fill="transparent" />

      {/* Handle */}
      <path d="M262 92 C 312 92, 318 196, 262 214" stroke={`url(#${g("wood")})`} strokeWidth="18" fill="none" strokeLinecap="round" />
      <path d="M266 100 C 302 104, 306 186, 266 204" stroke="#8b5a3a" strokeOpacity="0.5" strokeWidth="3" fill="none" />

      {/* Body */}
      <path d="M100 230 C 96 170, 112 104, 150 82 L 236 82 C 274 104, 290 170, 286 230 Z" fill={`url(#${g("copper")})`} />
      <path d="M100 230 C 96 170, 112 104, 150 82 L 236 82 C 274 104, 290 170, 286 230 Z" fill={`url(#${g("copperV")})`} />
      <path d="M140 102 C 126 140, 124 190, 132 222" stroke="#ffe6c8" strokeOpacity="0.6" strokeWidth="6" fill="none" strokeLinecap="round" filter={`url(#${g("soft")})`} />
      {/* Base band */}
      <rect x="96" y="226" width="194" height="12" rx="6" fill="#2a1208" />
      <rect x="100" y="227" width="186" height="3" rx="1.5" fill="#e4a26c" opacity="0.5" />

      {/* Lid */}
      <ellipse cx="193" cy="82" rx="46" ry="9" fill="#5a2c14" />
      <ellipse cx="193" cy="79" rx="44" ry="7" fill={`url(#${g("copper")})`} />
      <path d="M182 72 C 182 58, 204 58, 204 72 Z" fill={`url(#${g("wood")})`} />
      <circle cx="193" cy="60" r="7" fill={`url(#${g("wood")})`} />
    </svg>
  );
}
