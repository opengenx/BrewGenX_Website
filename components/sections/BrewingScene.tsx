/**
 * Illustrated espresso bar used by BrewingSection. Pure SVG markup —
 * every moving part carries a data-* hook that the section's scroll
 * timeline animates. viewBox 0 0 800 600.
 */
const beans = [
  [128, 148, -20], [146, 152, 30], [164, 147, -50], [138, 136, 60], [156, 138, 10], [172, 136, -30],
  [120, 132, 40], [148, 124, -10], [166, 126, 70], [132, 118, -60], [178, 150, 20], [116, 146, -40],
] as const;

export default function BrewingScene() {
  return (
    <svg viewBox="50 24 700 525" className="h-full w-full" role="img" aria-label="Animated illustration of espresso being made, from beans to latte art">
      <defs>
        <linearGradient id="steel" x1="0" x2="1">
          <stop offset="0" stopColor="#3a3330" />
          <stop offset="0.2" stopColor="#8f8781" />
          <stop offset="0.45" stopColor="#d9d2cb" />
          <stop offset="0.6" stopColor="#9c948d" />
          <stop offset="1" stopColor="#2e2825" />
        </linearGradient>
        <linearGradient id="steelV" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.2" />
          <stop offset="1" stopColor="#000" stopOpacity="0.4" />
        </linearGradient>
        <linearGradient id="matte" x1="0" x2="1">
          <stop offset="0" stopColor="#120c09" />
          <stop offset="0.4" stopColor="#3a2a22" />
          <stop offset="1" stopColor="#0d0806" />
        </linearGradient>
        <linearGradient id="copperB" x1="0" x2="1">
          <stop offset="0" stopColor="#5a2c14" />
          <stop offset="0.45" stopColor="#e0a06a" />
          <stop offset="1" stopColor="#5a2c14" />
        </linearGradient>
        <linearGradient id="counter" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#4a3022" />
          <stop offset="0.08" stopColor="#2c1c14" />
          <stop offset="1" stopColor="#140d0a" />
        </linearGradient>
        <linearGradient id="glassG" x1="0" x2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.28" />
          <stop offset="0.2" stopColor="#fff" stopOpacity="0.06" />
          <stop offset="0.8" stopColor="#fff" stopOpacity="0.04" />
          <stop offset="1" stopColor="#fff" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="espressoG" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#7a3f1c" />
          <stop offset="1" stopColor="#2a1208" />
        </linearGradient>
        <linearGradient id="streamG" x1="0" x2="1">
          <stop offset="0" stopColor="#3b1a0a" />
          <stop offset="0.5" stopColor="#b8733c" />
          <stop offset="1" stopColor="#3b1a0a" />
        </linearGradient>
        <radialGradient id="latteTop" cx="0.45" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#c48a55" />
          <stop offset="0.7" stopColor="#8d5228" />
          <stop offset="1" stopColor="#4a2410" />
        </radialGradient>
        <radialGradient id="saucerTop" cx="0.45" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#fbf4e8" />
          <stop offset="0.8" stopColor="#d8c7b0" />
          <stop offset="1" stopColor="#a8927a" />
        </radialGradient>
        <clipPath id="glassClip">
          <path d="M424 362 L 496 362 L 490 468 Q 460 474 430 468 Z" />
        </clipPath>
        <clipPath id="hopperClip">
          <path d="M92 64 L 208 64 L 178 172 L 122 172 Z" />
        </clipPath>
        <clipPath id="topCupClip">
          <circle cx="460" cy="300" r="118" />
        </clipPath>
        <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* counter */}
      <rect x="0" y="498" width="800" height="102" fill="url(#counter)" />
      <rect x="0" y="498" width="800" height="2" fill="#d9a066" opacity="0.25" />

      {/* ---------------- Grinder ---------------- */}
      <g data-grinder>
        <ellipse cx="150" cy="500" rx="80" ry="8" fill="#000" opacity="0.5" filter="url(#softShadow)" />
        {/* beans live behind the hopper glass */}
        <g clipPath="url(#hopperClip)">
          {beans.map(([x, y, r], i) => (
            <g key={i} data-bean transform={`translate(${x} ${y}) rotate(${r})`}>
              <g data-bean-inner>
                <ellipse rx="7" ry="10" fill={i % 3 ? "#4e2915" : "#6b3a1f"} />
                <path d="M0.6 -8.5 C -3 -3, 3 3, -0.6 8.5" stroke="#1a0b05" strokeWidth="1.4" fill="none" />
              </g>
            </g>
          ))}
        </g>
        <path d="M92 64 L 208 64 L 178 172 L 122 172 Z" fill="url(#glassG)" stroke="#fff" strokeOpacity="0.25" />
        <rect x="88" y="58" width="124" height="10" rx="4" fill="url(#matte)" />
        <rect x="112" y="170" width="76" height="16" rx="4" fill="url(#copperB)" />
        <path d="M106 186 L 194 186 L 198 372 Q 150 382 102 372 Z" fill="url(#matte)" />
        <path d="M114 196 L 118 362" stroke="#fff" strokeOpacity="0.12" strokeWidth="4" strokeLinecap="round" />
        {/* burr window */}
        <circle cx="150" cy="240" r="30" fill="#0b0705" stroke="url(#copperB)" strokeWidth="4" />
        <g data-burr>
          {Array.from({ length: 10 }).map((_, i) => (
            <rect key={i} x="148" y="214" width="4" height="12" rx="1" fill="#b97842" transform={`rotate(${i * 36} 150 240)`} />
          ))}
          <circle cx="150" cy="240" r="9" fill="#3a2a22" stroke="#b97842" strokeWidth="2" />
        </g>
        <circle data-grind-light cx="150" cy="300" r="4" fill="#d9a066" opacity="0.25" />
        <text x="150" y="330" textAnchor="middle" fontSize="9" letterSpacing="3" fill="#d9a066" opacity="0.6" fontFamily="sans-serif">GRIND</text>
        {/* chute */}
        <path d="M138 372 L 162 372 L 158 396 L 142 396 Z" fill="url(#steel)" />
        {/* grounds falling */}
        <g data-grounds>
          {Array.from({ length: 16 }).map((_, i) => (
            <circle key={i} data-ground cx={144 + (i % 5) * 3} cy={398} r={1.6 + (i % 3) * 0.5} fill={i % 2 ? "#5a2f17" : "#7a4626"} opacity="0" />
          ))}
        </g>
        {/* fork holder + base */}
        <rect x="96" y="470" width="108" height="28" rx="6" fill="url(#matte)" />
      </g>

      {/* ---------------- Espresso machine ---------------- */}
      <g data-machine>
        <ellipse cx="465" cy="502" rx="190" ry="10" fill="#000" opacity="0.5" filter="url(#softShadow)" />
        <rect x="292" y="28" width="340" height="40" rx="10" fill="url(#steel)" />
        <rect x="300" y="64" width="324" height="190" rx="14" fill="url(#steel)" />
        <rect x="300" y="64" width="324" height="190" rx="14" fill="url(#steelV)" />
        <rect x="324" y="88" width="276" height="6" rx="3" fill="#000" opacity="0.18" />
        <text x="462" y="140" textAnchor="middle" fontSize="15" letterSpacing="6" fill="#2a1b15" fontFamily="Georgia, serif" fontStyle="italic">BrewGenX</text>
        {/* pressure gauge */}
        <circle cx="560" cy="186" r="26" fill="#f3e8d5" stroke="url(#copperB)" strokeWidth="5" />
        <path d="M540 196 A 22 22 0 1 1 580 196" fill="none" stroke="#b97842" strokeWidth="1.5" strokeDasharray="2 4" />
        <line data-needle x1="560" y1="186" x2="545" y2="176" stroke="#7a1d0e" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="560" cy="186" r="3" fill="#2a1b15" />
        {/* steam wand */}
        <path d="M612 236 L 612 320 Q 612 340 596 346" stroke="url(#steel)" strokeWidth="7" fill="none" strokeLinecap="round" />
        {/* group head */}
        <rect x="420" y="252" width="80" height="16" rx="3" fill="url(#steel)" />
        <rect x="428" y="266" width="64" height="20" rx="4" fill="url(#steel)" />
        <rect x="428" y="266" width="64" height="20" rx="4" fill="url(#steelV)" />
        {/* drip tray */}
        <rect x="330" y="474" width="270" height="24" rx="5" fill="url(#steel)" />
        {Array.from({ length: 16 }).map((_, i) => (
          <rect key={i} x={342 + i * 16} y="478" width="8" height="3" rx="1.5" fill="#1c1512" opacity="0.6" />
        ))}
      </g>

      {/* espresso streams from the portafilter spouts */}
      <g data-streams>
        <rect data-stream-l x="450" y="336" width="3.2" height="136" rx="1.6" fill="url(#streamG)" />
        <rect data-stream-r x="467" y="336" width="3.2" height="136" rx="1.6" fill="url(#streamG)" />
      </g>

      {/* glass with layered liquid */}
      <g data-glass>
        <g clipPath="url(#glassClip)">
          <rect data-espresso x="420" y="470" width="80" height="110" fill="url(#espressoG)" />
          <rect data-crema x="420" y="470" width="80" height="7" fill="#c98f57" />
          <rect data-milk x="420" y="470" width="80" height="110" fill="#b77b49" opacity="0" />
          <rect data-foam x="420" y="470" width="80" height="12" fill="#efdcc2" opacity="0" />
        </g>
        <path d="M424 362 L 496 362 L 490 468 Q 460 474 430 468 Z" fill="url(#glassG)" stroke="#fff" strokeOpacity="0.4" strokeWidth="1.5" />
        <path d="M430 372 L 434 456" stroke="#fff" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="460" cy="362" rx="36" ry="3.5" fill="none" stroke="#fff" strokeOpacity="0.45" />
      </g>

      {/* ---------------- Portafilter ---------------- */}
      <g data-pf transform="translate(150 436)">
        <rect x="-118" y="-4" width="80" height="12" rx="6" fill="#1a0f0a" />
        <rect x="-122" y="-5" width="30" height="14" rx="7" fill="url(#copperB)" />
        <path d="M-42 -6 L 42 -6 L 36 18 Q 0 26 -36 18 Z" fill="url(#steel)" />
        <ellipse cx="0" cy="-6" rx="42" ry="5" fill="#1c1310" />
        <ellipse data-mound cx="0" cy="-6" rx="38" ry="7" fill="#5a2f17" />
        <path d="M-10 20 L 10 20 L 8 30 L -8 30 Z" fill="url(#steel)" />
      </g>

      {/* ---------------- Milk pitcher ---------------- */}
      <g data-pitcher transform="translate(980 380)">
        <g data-pitcher-tilt>
          <path d="M-46 -60 L 40 -60 L 50 40 Q 0 54 -50 40 Z" fill="url(#steel)" />
          <path d="M-46 -60 L 40 -60 L 50 40 Q 0 54 -50 40 Z" fill="url(#steelV)" />
          <path d="M-46 -60 L -66 -74 L -40 -60" fill="url(#steel)" />
          <path d="M44 -44 C 82 -40, 82 20, 48 24" stroke="url(#steel)" strokeWidth="9" fill="none" strokeLinecap="round" />
          <path d="M-34 -50 L -36 30" stroke="#fff" strokeOpacity="0.3" strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>
      <path data-milk-stream d="M548 322 C 520 330, 486 340, 470 372 L 466 410" pathLength={1} stroke="#f6ead8" strokeWidth="6" fill="none" strokeLinecap="round" strokeDasharray="1" strokeDashoffset="1" />

      {/* ---------------- Overhead cut: latte art ---------------- */}
      <g data-top opacity="0">
        <rect x="0" y="0" width="800" height="600" fill="#140d0a" opacity="0.92" />
        <circle cx="468" cy="312" r="200" fill="#000" opacity="0.45" filter="url(#softShadow)" />
        <circle cx="460" cy="300" r="196" fill="url(#saucerTop)" />
        <circle cx="460" cy="300" r="146" fill="#efe4d3" />
        <path d="M600 260 C 690 250, 700 340, 604 340" stroke="#e6d7c2" strokeWidth="26" fill="none" strokeLinecap="round" />
        <circle cx="460" cy="300" r="130" fill="#d8c8b2" />
        <g clipPath="url(#topCupClip)">
          <circle cx="460" cy="300" r="122" fill="url(#latteTop)" />
          {/* rosetta: leaves drawn one by one */}
          <g fill="none" stroke="#f6ead8" strokeLinecap="round">
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const y = 228 + i * 22;
              const w = 70 - i * 9;
              return (
                <path key={i} data-art d={`M${460 - w} ${y + 10} Q 460 ${y - 16 - i}, ${460 + w} ${y + 10}`} pathLength={1} strokeWidth={13 - i} strokeDasharray="1" strokeDashoffset="1" />
              );
            })}
            <path data-art d="M460 232 C 446 252, 446 282, 460 300 C 474 282, 474 252, 460 232" pathLength={1} strokeWidth="9" strokeDasharray="1" strokeDashoffset="1" />
            <path data-art d="M460 214 L 460 392" pathLength={1} strokeWidth="3.5" strokeDasharray="1" strokeDashoffset="1" />
          </g>
          <circle cx="420" cy="250" r="60" fill="#fff" opacity="0.06" />
        </g>
      </g>
    </svg>
  );
}
