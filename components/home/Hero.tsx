"use client";

import Image from "next/image";
import { homeContent } from "@/lib/content/home";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Container } from "@/components/ui/Container";

export function Hero() {
  const { hero } = homeContent;

  return (
    <section className="border-b border-rule bg-white">
      <Container>
        <div className="grid lg:grid-cols-[1fr_1px_1fr] lg:gap-0">
          <ScrollReveal className="py-16 sm:py-20 lg:py-24 lg:pr-16">
            <div className="rule-accent" />
            <p className="mt-6 text-caption text-accent">Scientific Consulting</p>
            <h1 className="mt-4 text-display text-accent-dark">{hero.title}</h1>
            <p className="mt-8 max-w-lg text-body-lg text-foreground">{hero.tagline}</p>
            <p className="mt-6 max-w-lg border-l border-accent pl-4 text-body text-foreground/80">
              <span className="font-normal text-accent-dark">{hero.lead}</span>
              {" — "}
              {hero.description}
            </p>
          </ScrollReveal>

          <div className="hidden bg-rule lg:block" aria-hidden />

          <ScrollReveal delay={0.1} className="border-t border-rule py-16 sm:py-20 lg:border-t-0 lg:py-24 lg:pl-16">
            <div className="relative aspect-[5/4] border border-rule">
              <Image
                src={hero.image}
                alt="Scie-Con laboratory automation and bioprinting equipment"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </ScrollReveal>
        </div>
      </Container>
    </section>
  );
}
