/* eslint-disable @next/next/no-img-element */
import type { Img } from "@/lib/content";

type Props = {
  image: Img;
  className?: string;
  /** CSS sizes attribute — tells the browser which width to fetch */
  sizes?: string;
  priority?: boolean;
  style?: React.CSSProperties;
};

/**
 * Responsive WebP image with explicit dimensions (no layout shift) and
 * native lazy-loading. Each image ships at 800w and 1600w.
 */
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export default function Picture({ image, className, sizes = "100vw", priority = false, style }: Props) {
  const src = base + image.src;
  return (
    <img
      src={`${src}-1600.webp`}
      srcSet={`${src}-800.webp 800w, ${src}-1600.webp 1600w`}
      sizes={sizes}
      width={image.w}
      height={image.h}
      alt={image.alt}
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      fetchPriority={priority ? "high" : "auto"}
      className={className}
      style={style}
      draggable={false}
    />
  );
}
