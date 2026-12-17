"use client";

import { useState, type ReactNode } from "react";

type SafeImageProps = {
  src: string | null | undefined;
  alt: string;
  className?: string;
  /** shown when there is no src or the image fails to load */
  fallback?: ReactNode;
};

/**
 * A plain <img> that shows `fallback` instead of a broken image. It is not
 * next/image on purpose: the links are placeholders / user uploads (blob:).
 */
export function SafeImage({ src, alt, className, fallback = null }: SafeImageProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);

  if (!src || failedSrc === src) return <>{fallback}</>;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={className}
      onError={() => setFailedSrc(src)}
    />
  );
}
