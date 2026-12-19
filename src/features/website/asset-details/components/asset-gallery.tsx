"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";

import type { AssetDetails } from "../types/asset-details.types";

type AssetGalleryProps = {
  images: AssetDetails["images"];
  alt: string;
};

const arrowClass =
  "absolute top-1/2 flex size-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-[#101D3A] shadow transition-colors hover:bg-white";

export function AssetGallery({ images, alt }: AssetGalleryProps) {
  const [index, setIndex] = useState(0);
  const count = images.length;

  if (count === 0) return null;

  const go = (step: number) => setIndex((current) => (current + step + count) % count);

  return (
    <div className="relative aspect-[631/442] overflow-hidden rounded-xl bg-gray-100">
      <Image
        src={images[index]}
        alt={`${alt} - صورة ${index + 1} من ${count}`}
        fill
        priority={index === 0}
        sizes="(max-width: 1024px) 100vw, 50vw"
        className="object-cover"
      />

      {count > 1 && (
        <>
          {/* RTL: التالي on the left, السابق on the right */}
          <button
            type="button"
            aria-label="الصورة السابقة"
            onClick={() => go(-1)}
            className={`${arrowClass} right-3`}
          >
            <ChevronRight size={18} />
          </button>

          <button
            type="button"
            aria-label="الصورة التالية"
            onClick={() => go(1)}
            className={`${arrowClass} left-3`}
          >
            <ChevronLeft size={18} />
          </button>

          <div className="absolute inset-x-0 bottom-3 flex items-center justify-center gap-2">
            {images.map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                aria-label={`عرض الصورة ${dotIndex + 1}`}
                aria-current={dotIndex === index}
                onClick={() => setIndex(dotIndex)}
                className={`size-2 rounded-full transition-colors ${
                  dotIndex === index ? "bg-[#E2531F]" : "bg-white/70 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
