import Link from "next/link";
import { expertiseAreas } from "@/lib/content/site";
import { homeContent } from "@/lib/content/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

export function ExpertiseStrip() {
  return (
    <Section>
      <div className="grid gap-12 lg:grid-cols-[280px_1fr] lg:gap-16">
        <ScrollReveal>
          <div className="rule-accent" />
          <h2 className="mt-6 text-h2 text-accent-dark">Areas of Expertise</h2>
          <p className="mt-4 text-body text-foreground/70">
            Equipment representation across laboratory automation disciplines.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.08}>
          <ul className="grid gap-px border border-rule bg-rule sm:grid-cols-2">
            {expertiseAreas.map((area) => (
              <li
                key={area}
                className="bg-accent/10 px-5 py-4 text-sm font-light text-accent-dark"
              >
                {area}
              </li>
            ))}
          </ul>

          <Link
            href={homeContent.hero.partnersLink.href}
            className="mt-8 inline-block text-caption text-accent hover:text-accent-dark transition-colors"
          >
            {homeContent.hero.partnersLink.label} →
          </Link>
        </ScrollReveal>
      </div>
    </Section>
  );
}
