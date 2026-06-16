import type { Metadata } from "next";
import type { ProductPageContent } from "@/lib/content/products/hub";
import { siteConfig } from "@/lib/content/site";
import { createPageMetadata } from "@/lib/seo/metadata";
import {
  JsonLd,
  breadcrumbJsonLd,
  productJsonLd,
} from "@/lib/seo/json-ld";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { ProductHero } from "@/components/products/ProductHero";
import { RelatedProducts } from "@/components/products/ProductCardGrid";
import { VideoCta } from "@/components/products/VideoCta";

type ProductPageProps = {
  content: ProductPageContent;
  breadcrumbParent?: { label: string; href: string };
};

export function buildProductMetadata(content: ProductPageContent): Metadata {
  return createPageMetadata({
    title: `${content.title} | Scie-Con Scientific Consulting`,
    description: content.metaDescription,
    path: `/${content.slug}`,
    image: content.heroImage.src,
  });
}

export function ProductPage({ content, breadcrumbParent }: ProductPageProps) {
  const path = `/${content.slug}`;
  const url = `${siteConfig.url}${path}`;

  const breadcrumbs = [
    ...(breadcrumbParent ? [breadcrumbParent] : []),
    { label: content.title },
  ];

  const breadcrumbItems = [
    { name: "Home", url: siteConfig.url },
    ...(breadcrumbParent
      ? [{ name: breadcrumbParent.label, url: `${siteConfig.url}${breadcrumbParent.href}` }]
      : []),
    { name: content.title, url },
  ];

  return (
    <>
      <JsonLd
        data={[
          productJsonLd({
            name: content.title,
            description: content.metaDescription,
            image: content.heroImage.src,
            url,
          }),
          breadcrumbJsonLd(breadcrumbItems),
        ]}
      />

      <Section>
        <Breadcrumbs items={breadcrumbs} />
        <ProductHero content={content} />

        {content.sections.map((section) => (
          <ScrollReveal key={section.title ?? "default"} className="mt-16 max-w-2xl border-t border-rule pt-16">
            {section.title && (
              <h2 className="text-h4 text-accent-dark">{section.title}</h2>
            )}
            {section.paragraphs?.map((p) => (
              <p key={p.slice(0, 50)} className="mt-4 text-body text-foreground/80">
                {p}
              </p>
            ))}
            {section.items && (
              <ul className="mt-6 space-y-3 border-l border-rule pl-5 text-body text-foreground/80">
                {section.items.map((item) => (
                  <li key={item.slice(0, 40)} className="font-light">{item}</li>
                ))}
              </ul>
            )}
          </ScrollReveal>
        ))}

        <div className="mt-16 border-t border-rule pt-16">
          <p className="text-caption text-accent">Gallery</p>
          <h2 className="mt-3 text-h3 font-light text-accent-dark">Capabilities</h2>
          <div className="mt-8">
            <ImageGallery images={content.capabilities} />
          </div>
        </div>

        {content.videoKey && <VideoCta videoKey={content.videoKey} />}
        <RelatedProducts products={content.relatedProducts} />
      </Section>
    </>
  );
}
