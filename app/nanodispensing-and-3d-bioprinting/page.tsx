import type { Metadata } from "next";
import { productHub } from "@/lib/content/products/hub";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ProductCardGrid } from "@/components/products/ProductCardGrid";

export const dynamic = "force-static";

export const metadata: Metadata = createPageMetadata({
  title: "GeSiM Bioinstruments and Microfluidics | Scie-Con",
  description: productHub.metaDescription,
  path: "/nanodispensing-and-3d-bioprinting",
});

export default function ProductHubPage() {
  return (
    <Section>
      <Breadcrumbs
        items={[
          { label: "Our Partners", href: "/ourpartners" },
          { label: productHub.title },
        ]}
      />

      <ScrollReveal>
        <div className="rule-accent" />
        <h1 className="mt-6 text-h1 text-accent-dark">{productHub.title}</h1>
        <p className="mt-6 max-w-2xl text-body text-foreground/70">
          {productHub.intro}
        </p>
      </ScrollReveal>

      <div className="mt-16 border-t border-rule pt-16">
        <ProductCardGrid products={[...productHub.products]} />
      </div>
    </Section>
  );
}
