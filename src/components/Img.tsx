import { useState, type ImgHTMLAttributes } from "react";
import { ImageOff } from "lucide-react";

/**
 * A plain <img> that, for a .webp path, lets phones without WebP support (iOS 13 and older)
 * load the .jpg file with the same name instead.
 */
export function Picture({ src, alt, ...rest }: ImgHTMLAttributes<HTMLImageElement> & { src: string; alt: string }) {
  if (!/\.webp$/i.test(src)) return <img src={src} alt={alt} {...rest} />;
  return (
    <picture className="contents">
      <source srcSet={src} type="image/webp" />
      <img src={src.replace(/\.webp$/i, ".jpg")} alt={alt} {...rest} />
    </picture>
  );
}

interface Props extends Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt"> {
  src: string;
  alt: string;
  /** Shown in place of the image if the file is missing, so gaps are obvious while you fill content in. */
  placeholder?: string;
  tone?: "light" | "dark";
}

/**
 * Lazy, async-decoded image that falls back to a flat labelled block if the file is missing.
 * Uses Picture, so a .webp path gets its .jpg twin on phones without WebP support.
 */
export function Img({ src, alt, placeholder, tone = "light", className = "", loading = "lazy", ...rest }: Props) {
  const [failed, setFailed] = useState(!src);

  if (failed) {
    const fileName = src ? src.split("/").pop() : "no file set";
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-2 p-4 text-center ${
          tone === "dark" ? "bg-deep text-cream" : "bg-[#E9E6DC] text-ink"
        } ${className}`}
      >
        <ImageOff aria-hidden="true" size={22} strokeWidth={1.5} />
        <span className="label">{placeholder ?? "[PHOTO]"}</span>
        <span className="text-[13px] opacity-80 break-all">{fileName}</span>
      </div>
    );
  }

  return (
    <Picture
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      draggable={false}
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
}
