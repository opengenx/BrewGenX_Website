import RevealText from "./RevealText";

type Props = {
  eyebrow: string;
  lines: string[];
  intro?: string;
  align?: "left" | "center";
  className?: string;
  size?: "lg" | "xl";
};

export default function SectionHeading({ eyebrow, lines, intro, align = "left", className = "", size = "lg" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} ${className}`}>
      <p className={`eyebrow mb-6 flex items-center gap-4 ${center ? "justify-center" : ""}`}>
        <span className="h-px w-10 bg-caramel/60" aria-hidden="true" />
        {eyebrow}
        {center && <span className="h-px w-10 bg-caramel/60" aria-hidden="true" />}
      </p>
      <RevealText
        lines={lines}
        className={`display uppercase text-cream ${size === "xl" ? "text-[clamp(2.9rem,8.4vw,8.5rem)]" : "text-[clamp(2.6rem,6.4vw,6.4rem)]"}`}
        lineClassName={(i) => (i % 2 === 1 ? "italic text-crema normal-case" : "")}
      />
      {intro && <p className={`mt-8 max-w-xl text-base leading-relaxed text-ink/70 md:text-lg ${center ? "mx-auto" : ""}`}>{intro}</p>}
    </div>
  );
}
