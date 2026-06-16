import Image from "next/image";
import type { ContentImage } from "@/lib/content/images";
import { ScrollReveal } from "./ScrollReveal";

type ImageGalleryProps = {
  images: ContentImage[];
  columns?: 2 | 3;
};

export function ImageGallery({ images, columns = 3 }: ImageGalleryProps) {
  const gridCols =
    columns === 2
      ? "sm:grid-cols-2"
      : "sm:grid-cols-2 lg:grid-cols-3";

  return (
    <div className={`grid gap-px bg-rule ${gridCols}`}>
      {images.map((image, index) => (
        <ScrollReveal key={image.src} delay={index * 0.05} className="bg-white">
          <figure>
            <div className="relative aspect-[4/3] bg-gray-50">
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
            </div>
            {image.caption && (
              <figcaption className="border-t border-rule px-4 py-3 text-xs font-light leading-relaxed text-foreground/70">
                {image.caption}
              </figcaption>
            )}
          </figure>
        </ScrollReveal>
      ))}
    </div>
  );
}
