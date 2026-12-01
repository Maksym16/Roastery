"use client";

import Image from "next/image";
import { Tab } from "@headlessui/react";
import { AnimatePresence, motion } from "motion/react";

import { Image as ImageType } from "@/types";
import GalleryTab from "./gallery-tab";

export interface GalleryProps {
  images: ImageType[];
  alt?: string;
}

const Gallery: React.FC<GalleryProps> = ({ images, alt = "Product image" }) => {
  return (
    <Tab.Group as="div" className="flex flex-col-reverse gap-4">
      {images.length > 1 && (
        <Tab.List className="grid grid-cols-4 gap-3">
          {images.map((image) => (
            <GalleryTab key={image.id} image={image} />
          ))}
        </Tab.List>
      )}
      <Tab.Panels className="relative aspect-[4/5] w-full overflow-hidden rounded-panel bg-espresso">
        {images.map((image, i) => (
          <Tab.Panel key={image.id} className="absolute inset-0">
            <AnimatePresence>
              <motion.div
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0"
              >
                <Image
                  fill
                  src={image.url}
                  alt={`${alt}${images.length > 1 ? ` (${i + 1} of ${images.length})` : ""}`}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  priority={i === 0}
                  className="object-cover object-center"
                />
              </motion.div>
            </AnimatePresence>
          </Tab.Panel>
        ))}
      </Tab.Panels>
    </Tab.Group>
  );
};

export default Gallery;
