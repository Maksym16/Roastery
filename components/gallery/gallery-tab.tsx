import Image from "next/image";
import { Tab } from "@headlessui/react";

import { Image as ImageType } from "@/types";
import { cn } from "@/lib/utils";

export default function GalleryTab({ image }: { image: ImageType }) {
  return (
    <Tab className="relative aspect-square overflow-hidden rounded-card bg-espresso">
      {({ selected }) => (
        <>
          <span className="sr-only">View image</span>
          <Image fill src={image.url} alt="" sizes="120px" className="object-cover" />
          <span
            className={cn(
              "absolute inset-0 rounded-card ring-2 ring-inset transition",
              selected ? "ring-caramel" : "ring-transparent"
            )}
          />
        </>
      )}
    </Tab>
  );
}
