import { getImage } from "../../content/media";

/** Responsive AVIF/WebP image with intrinsic size reserved (no layout shift). */
function Picture({ name, alt, sizes = "100vw", eager = false, className }) {
  const img = getImage(name);
  return (
    <picture className={className}>
      <source type="image/avif" srcSet={img.avif} sizes={sizes} />
      <source type="image/webp" srcSet={img.webp} sizes={sizes} />
      <img
        src={img.fallback}
        alt={alt}
        width={img.width}
        height={img.height}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
      />
    </picture>
  );
}

export default Picture;
