import type { Metadata } from "next";
import { servicesContent } from "@/lib/content/services";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Button } from "@/components/ui/Button";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-static";

export const metadata: Metadata = createPageMetadata({
  title: "What we can do for you | Scie-Con Scientific Consulting",
  description:
    "Laboratory automation consulting for researchers and equipment vendors. Scie-Con helps you select the right automation solution for your application.",
  path: "/what-we-can-do-for-you",
});

export default function ServicesPage() {
  return (
    <Section>
      <Breadcrumbs items={[{ label: servicesContent.title }]} />

      <ScrollReveal>
        <div className="rule-accent" />
        <h1 className="mt-6 text-h1 text-accent-dark">{servicesContent.title}</h1>
        <p className="mt-6 max-w-2xl text-body text-foreground/70">
          {servicesContent.intro}
        </p>
      </ScrollReveal>

      <div className="mt-20 divide-y divide-rule">
        {servicesContent.sections.map((section, index) => (
          <ScrollReveal key={section.id} delay={index * 0.1}>
            <article id={section.id} className="max-w-2xl py-16 first:pt-0">
              <h2 className="text-h4 text-accent-dark">{section.title}</h2>
              <div className="mt-8 space-y-4">
                {section.paragraphs.map((p) => (
                  <p key={p.slice(0, 50)} className="text-body text-foreground/80">
                    {p}
                  </p>
                ))}
              </div>
              <p className="mt-10 border-l border-accent pl-4 text-body text-foreground">
                {section.cta}
              </p>
              <div className="mt-8">
                <Button href={section.ctaHref}>
                  {section.id === "researchers" ? "Schedule a call" : "Contact us"}
                </Button>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
