import type { Metadata } from "next";
import { termsContent } from "@/lib/content/terms";
import { createPageMetadata } from "@/lib/seo/metadata";
import { Section } from "@/components/ui/Section";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

export const dynamic = "force-static";

export const metadata: Metadata = createPageMetadata({
  title: "Terms and Conditions | Scie-Con Scientific Consulting",
  description: "Terms and conditions for purchasing laboratory automation equipment from Scie-Con Scientific Consulting LLC.",
  path: "/terms-and-conditions",
});

export default function TermsPage() {
  return (
    <Section>
      <Breadcrumbs items={[{ label: termsContent.title }]} />

      <div className="lg:grid lg:grid-cols-[200px_1fr] lg:gap-16">
        <nav className="hidden lg:block" aria-label="Table of contents">
          <div className="sticky top-24 border-l border-rule pl-5">
            <p className="text-caption text-foreground/50">Contents</p>
            <ul className="mt-4 space-y-2">
              {termsContent.sections.map((section) => (
                <li key={section.title}>
                  <a
                    href={`#${section.title.replace(/\s+/g, "-").toLowerCase()}`}
                    className="text-xs font-light text-foreground/60 hover:text-accent transition-colors"
                  >
                    {section.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </nav>

        <div>
          <ScrollReveal>
            <div className="rule-accent" />
            <h1 className="mt-6 text-h1 text-accent-dark">{termsContent.title}</h1>
            <p className="mt-6 border-l border-accent pl-4 text-body text-foreground/80">
              {termsContent.purchasingNote}
            </p>
          </ScrollReveal>

          <div className="mt-16 divide-y divide-rule">
            {termsContent.sections.map((section, index) => (
              <ScrollReveal key={section.title} delay={index * 0.03}>
                <article
                  id={section.title.replace(/\s+/g, "-").toLowerCase()}
                  className="scroll-mt-24 py-10"
                >
                  <h2 className="text-h4 text-accent-dark">{section.title}</h2>
                  <p className="mt-4 text-body text-foreground/75">{section.body}</p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
