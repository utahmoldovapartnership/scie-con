import type { Metadata } from "next";
import { microneedleContent } from "@/lib/content/microneedle-array";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { ImageGallery } from "@/components/ui/ImageGallery";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-static";

export const metadata: Metadata = createPageMetadata({
  title: `${microneedleContent.title} | Scie-Con`,
  description: microneedleContent.metaDescription,
  path: "/microneedle-array",
});

export default function MicroneedleArrayPage() {
  return (
    <Section>
      <Breadcrumbs
        items={[
          { label: "Micro-Contact Printer", href: "/micro-contact-printer" },
          { label: microneedleContent.title },
        ]}
      />

      <ScrollReveal>
        <div className="rule-accent" />
        <h1 className="mt-6 text-h1 text-accent-dark">{microneedleContent.title}</h1>
        <div className="mt-8 max-w-2xl space-y-4">
          {microneedleContent.intro.map((p) => (
            <p key={p.slice(0, 50)} className="text-body text-foreground/80">
              {p}
            </p>
          ))}
        </div>
      </ScrollReveal>

      <ScrollReveal className="mt-16 max-w-2xl border-t border-rule pt-16">
        <h2 className="text-h4 text-accent-dark">{microneedleContent.process.title}</h2>
        <ol className="mt-8 space-y-4 border-l border-rule pl-5 text-body text-foreground/80">
          {microneedleContent.process.steps.map((step, i) => (
            <li key={step} className="flex gap-4 font-light">
              <span className="text-caption text-accent">{String(i + 1).padStart(2, "0")}</span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </ScrollReveal>

      <ScrollReveal className="mt-16 max-w-2xl border-t border-rule pt-16">
        <h2 className="text-h4 text-accent-dark">{microneedleContent.example.title}</h2>
        <p className="mt-4 text-body text-foreground/80">
          {microneedleContent.example.description}
        </p>
      </ScrollReveal>

      <div className="mt-16 border-t border-rule pt-16">
        <p className="text-caption text-accent">Documentation</p>
        <h2 className="mt-3 text-h3 font-light text-accent-dark">Results</h2>
        <div className="mt-10">
          <ImageGallery images={[...microneedleContent.results]} columns={2} />
        </div>
      </div>

      <div className="mt-16 border-t border-rule pt-10">
        <Button href={microneedleContent.relatedLink.href}>
          {microneedleContent.relatedLink.title}
        </Button>
      </div>
    </Section>
  );
}
