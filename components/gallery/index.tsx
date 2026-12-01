"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useState } from "react";

import { Image as ImageType } from "@/types";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/utils";

export interface GalleryProps {
  images: ImageType[];
  alt?: string;
}

/** Single-image slider with side arrows and square dot pagination. */
export default function Gallery({ images, alt = "Product image" }: GalleryProps) {
  const [index, setIndex] = useState(0);
  const [dir, setDir] = useState(1);
  const many = images.length > 1;

  const go = (next: number) => {
    setDir(next > index ? 1 : -1);
    setIndex((next + images.length) % images.length);
  };

  const current = images[index];

  return (
    <div className="flex flex-col items-center gap-6" aria-roledescription="carousel" aria-label="Product images">
      <div className="flex w-full items-center gap-4">
        {many && (
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous image" className="shrink-0 p-2 transition hover:opacity-60">
            <ArrowLeft size={20} aria-hidden />
          </button>
        )}
        <div className="relative aspect-square w-full overflow-hidden bg-paper">
          <AnimatePresence initial={false} custom={dir} mode="popLayout">
            {current && (
              <motion.div
                key={current.id}
                custom={dir}
                initial={{ opacity: 0, x: dir * 40 }}
                animate={{ opacity: 1, x: 0, transition: { duration: 0.5, ease: ease.outExpo } }}
                exit={{ opacity: 0, x: dir * -40, transition: { duration: 0.25 } }}
                className="absolute inset-0"
              >
                <Image
                  fill
                  src={current.url}
                  alt={`${alt}${many ? ` (${index + 1} of ${images.length})` : ""}`}
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  priority={index === 0}
                  className="object-contain"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {many && (
          <button type="button" onClick={() => go(index + 1)} aria-label="Next image" className="shrink-0 p-2 transition hover:opacity-60">
            <ArrowRight size={20} aria-hidden />
          </button>
        )}
      </div>
      {many && (
        <div className="flex gap-2">
          {images.map((img, i) => (
            <button
              key={img.id}
              type="button"
              onClick={() => go(i)}
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              className={cn("h-2 w-2 rounded-[2px] border border-ink transition", i === index && "bg-ink")}
            />
          ))}
        </div>
      )}
    </div>
  );
}
