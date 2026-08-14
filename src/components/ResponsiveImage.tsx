import { sitePath } from "../sitePaths";

type ResponsiveImageProps = {
  stem: string;
  alt: string;
  widths?: number[];
  width: number;
  height: number;
  sizes?: string;
  className?: string;
  eager?: boolean;
};

export function ResponsiveImage({
  stem,
  alt,
  widths = [640, 960, 1280],
  width,
  height,
  sizes = "(max-width: 760px) 100vw, 50vw",
  className,
  eager = false,
}: ResponsiveImageProps) {
  const available = widths.filter((itemWidth) => itemWidth <= Math.max(widths.at(-1) ?? width, width));
  const srcSet = (extension: "avif" | "webp") => available.map((itemWidth) => `${sitePath(`/images/${stem}-${itemWidth}.${extension}`)} ${itemWidth}w`).join(", ");
  const fallbackWidth = available.at(-1) ?? width;

  return (
    <picture className={className}>
      <source type="image/avif" srcSet={srcSet("avif")} sizes={sizes} />
      <source type="image/webp" srcSet={srcSet("webp")} sizes={sizes} />
      <img
        src={sitePath(`/images/${stem}-${fallbackWidth}.webp`)}
        alt={alt}
        width={width}
        height={height}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : "auto"}
        decoding="async"
      />
    </picture>
  );
}
