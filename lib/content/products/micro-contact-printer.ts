import { images } from "../images";
import type { ProductPageContent } from "./hub";

export const microContactPrinterContent: ProductPageContent = {
  slug: "micro-contact-printer",
  title: "The GeSiM Micro-contact Printer",
  subtitle: "µCP 4.1 Patterning Platform",
  metaDescription:
    "GeSiM Micro-contact Printer µCP 4.1 — flexible automated platform for submicrometer patterning, micro contact printing, and nanoimprint lithography.",
  heroImage: {
    src: images.microContactPrinter.ucp41,
    alt: "GeSiM Micro-contact Printer µCP 4.1",
  },
  intro: [
    "µCP 4.1 — flexible, fully automated patterning and micro contact printing platform; submicrometer patterning + NIL; custom PDMS stamps; fits biosafety cabinets; multiple stamps, centrifuge inking station, UV-curing, dispense tools.",
  ],
  sections: [
    {
      title: "Capabilities",
      items: [
        "Polymer stamps for image fields up to 22mm × 22mm; stamp casting tool included",
        "Viscous polymer delivery from compressed-air extruder; cartridge heated to 190°C",
        "Liquid delivery for µCP: nL to µL range",
        "µCP on nanoscale: PDMS stamp on micro/nanostructured master; chemicals, biomolecules, nanoparticles, beads, cells",
        "Microneedle Arrays via NIL for minimally invasive transdermal drug/vaccine delivery",
        "Solids Pipette: controlled uptake/release of beads, crystals, small solids; microscope camera verification",
      ],
    },
  ],
  capabilities: [
    {
      src: images.microContactPrinter.worktray,
      alt: "Micro-contact printer work tray",
      caption: "µCP Worktray",
    },
    {
      src: images.microContactPrinter.stampSizes,
      alt: "PDMS stamp sizes for micro-contact printing",
      caption: "Stamp Sizes",
    },
    {
      src: images.microContactPrinter.principle,
      alt: "Micro-contact printing principle diagram",
      caption: "µCP Principle",
    },
    {
      src: images.microContactPrinter.inkSpinning,
      alt: "Centrifuge inking station",
      caption: "Ink-spinning",
    },
    {
      src: images.microContactPrinter.detaching,
      alt: "Stamp detaching process",
      caption: "Detaching",
    },
    {
      src: images.microContactPrinter.microneedle,
      alt: "Microneedle array printing",
      caption: "Microneedle array application",
    },
    {
      src: images.microContactPrinter.nanopillars,
      alt: "Nanopillar structures",
      caption: "Nanopillars",
    },
    {
      src: images.microContactPrinter.powderPip,
      alt: "Solids pipette on µCP platform",
      caption: "Powder Pipette",
    },
    {
      src: images.microContactPrinter.powderPip2,
      alt: "Solids pipette array demonstration",
      caption: "Solids pipette array",
    },
  ],
  videoKey: "microContactPrinter",
  relatedProducts: [
    { title: "Microneedle Array Application Note", href: "/microneedle-array" },
    { title: "BioScaffolder", href: "/bioscaffolder" },
    { title: "Nanoplotter", href: "/nanoplotter" },
  ],
};
