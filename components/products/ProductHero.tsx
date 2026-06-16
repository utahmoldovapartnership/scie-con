import Image from "next/image";
import type { ProductPageContent } from "@/lib/content/products/hub";
import { ScrollReveal } from "@/components/ui/ScrollReveal";

export function ProductHero({ content }: { content: ProductPageContent }) {
  return (
    <div className="grid border-b border-rule pb-16 lg:grid-cols-[1fr_1px_1fr] lg:pb-20">
      <ScrollReveal className="lg:pr-16">
        <div className="rule-accent" />
        <p className="mt-6 text-caption text-accent">{content.subtitle}</p>
        <h1 className="mt-4 text-h1 text-accent-dark">{content.title}</h1>
        <div className="mt-8 space-y-4">
          {content.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-body text-foreground/80">
              {paragraph}
            </p>
          ))}
        </div>
      </ScrollReveal>

      <div className="hidden bg-rule lg:block" aria-hidden />

      <ScrollReveal delay={0.1} className="mt-12 border-t border-rule pt-12 lg:mt-0 lg:border-t-0 lg:pt-0 lg:pl-16">
        <div className="relative aspect-[16/10] border border-rule">
          <Image
            src={content.heroImage.src}
            alt={content.heroImage.alt}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </div>
      </ScrollReveal>
    </div>
  );
}
