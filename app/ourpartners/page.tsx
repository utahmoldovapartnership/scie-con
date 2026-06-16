import type { Metadata } from "next";
import Image from "next/image";
import { partnersContent } from "@/lib/content/partners";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCardGrid } from "@/components/products/ProductCardGrid";

export const dynamic = "force-static";

export const metadata: Metadata = createPageMetadata({
  title: "Our Partners | Scie-Con Scientific Consulting",
  description:
    "Scie-Con partners with GeSiM for BioScaffolder, Nanoplotter, Micro-contact Printer, and B-Sys automation platforms.",
  path: "/ourpartners",
  image: partnersContent.logo,
});

export default function PartnersPage() {
  const productCards = [
    {
      title: partnersContent.products[0].title,
      href: partnersContent.products[0].href,
      description: partnersContent.products[0].description,
      image: partnersContent.logo,
    },
    ...partnersContent.products.slice(1).map((p, i) => ({
      title: p.title,
      href: p.href,
      description: p.description,
      image: [
        "https://static.wixstatic.com/media/fa7ef1_6f78bdb8d2f143fab37653aa6a72fcac~mv2.png",
        "https://static.wixstatic.com/media/fa7ef1_584d0a5c0a224e4bacceb3852ce84939~mv2.jpg",
        "https://static.wixstatic.com/media/fa7ef1_9a03f478f4d3420ba5420d32bc71f87f~mv2.jpg",
        "https://static.wixstatic.com/media/fa7ef1_eb7a4e817942408ebf448360fe03678f~mv2.jpg",
      ][i],
    })),
  ];

  return (
    <Section>
      <Breadcrumbs items={[{ label: partnersContent.title }]} />

      <div className="grid lg:grid-cols-[240px_1fr] lg:gap-16">
        <ScrollReveal>
          <div className="border border-rule p-8">
            <div className="relative aspect-square w-full">
              <Image
                src={partnersContent.logo}
                alt="GeSiM bioinstruments logo"
                fill
                className="object-contain"
                sizes="240px"
              />
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="rule-accent" />
          <h1 className="mt-6 text-h1 text-accent-dark">{partnersContent.title}</h1>
          <p className="mt-8 text-caption text-accent">{partnersContent.sectionTitle}</p>
          <p className="mt-4 text-body text-foreground/80">{partnersContent.body}</p>
        </ScrollReveal>
      </div>

      <div className="mt-20 border-t border-rule pt-16">
        <p className="text-caption text-accent">Product Lines</p>
        <h2 className="mt-3 text-h3 font-light text-accent-dark">Equipment</h2>
        <div className="mt-10">
          <ProductCardGrid products={productCards} />
        </div>
      </div>
    </Section>
  );
}
