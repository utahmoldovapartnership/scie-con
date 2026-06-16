import { Hero } from "@/components/home/Hero";
import { ExpertiseStrip } from "@/components/home/ExpertiseStrip";
import { PartnerLogos } from "@/components/home/PartnerLogos";
import { ContactSection } from "@/components/home/ContactSection";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { homeContent } from "@/lib/content/home";

export const dynamic = "force-static";

export default function HomePage() {
  const { servicesTeaser } = homeContent;

  return (
    <>
      <Hero />
      <ExpertiseStrip />
      <PartnerLogos />

      <Section>
        <ScrollReveal>
          <div className="rule-accent" />
          <h2 className="mt-6 text-h2 text-accent-dark">{servicesTeaser.title}</h2>
          <p className="mt-4 max-w-xl text-body text-foreground/70">
            {servicesTeaser.description}
          </p>
          <div className="mt-10">
            <Button href={servicesTeaser.cta.href}>{servicesTeaser.cta.label}</Button>
          </div>
        </ScrollReveal>
      </Section>

      <ContactSection />
    </>
  );
}
