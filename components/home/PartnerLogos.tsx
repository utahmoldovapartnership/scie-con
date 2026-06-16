import Image from "next/image";
import { images } from "@/lib/content/images";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { Section } from "@/components/ui/Section";

const logos = [
  { src: images.gesimLogo, alt: "GeSiM bioinstruments logo" },
  { src: images.partnerLogo1, alt: "Partner logo" },
  { src: images.partnerLogo2, alt: "Partner logo" },
];

export function PartnerLogos() {
  return (
    <Section>
      <ScrollReveal>
        <div className="rule-accent" />
        <h2 className="mt-6 text-h2 text-accent-dark">Our Partners</h2>
        <p className="mt-4 max-w-xl text-body text-foreground/70">
          GeSiM bioinstruments and microfluidics platforms used in academia,
          pharma R&D, and translational science worldwide.
        </p>
      </ScrollReveal>

      <div className="mt-12 grid grid-cols-3 border border-rule">
        {logos.map((logo, index) => (
          <ScrollReveal
            key={logo.src}
            delay={index * 0.06}
            className={index < logos.length - 1 ? "border-r border-rule" : ""}
          >
            <div className="relative flex h-24 items-center justify-center p-6 sm:h-28">
              <Image
                src={logo.src}
                alt={logo.alt}
                width={160}
                height={64}
                className="max-h-full w-auto object-contain opacity-80"
              />
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
