import type { ContentImage } from "../images";
import { images } from "../images";
import type { videos } from "../videos";

export type ProductPageContent = {
  slug: string;
  title: string;
  subtitle: string;
  metaDescription: string;
  heroImage: ContentImage;
  intro: string[];
  sections: {
    title?: string;
    paragraphs?: string[];
    items?: string[];
  }[];
  capabilities: ContentImage[];
  videoKey?: keyof typeof videos;
  relatedProducts: { title: string; href: string }[];
};

export const productHub = {
  title: "GeSiM Bioinstruments and Microfluidics",
  metaDescription:
    "Explore GeSiM BioScaffolder, Nanoplotter, Micro-Contact Printer, and B-Sys automation platforms for laboratory automation and bioprinting.",
  intro:
    "Scie-Con distributes GeSiM bioinstruments for nanodispensing, microarray printing, 3D bioprinting, and advanced liquid handling.",
  products: [
    {
      title: "GeSiM BioScaffolder",
      href: "/bioscaffolder",
      description:
        "Customizable bioprinting multitool for tissue engineering, scaffolding, and 3D printing of medical devices. Reconfigurable; handles liquids, gels, and high-viscosity pastes with heated/chilled options.",
      image: images.bioscaffolder.hero,
    },
    {
      title: "GeSiM Nanoplotter 2.1",
      href: "/nanoplotter",
      description:
        "Expandable Microarraying Platform; up to 16 Nanopipettes; slides and microplates on temperature-controlled worktrays; onboard camera microscope for target recognition.",
      image: images.nanoplotter.np21,
    },
    {
      title: "Micro-Contact Printer",
      href: "/micro-contact-printer",
      description:
        "µCP 4.1 for submicrometer surface patterning and Nano-Imprint Lithography; custom PDMS stamps; centrifuge inking station, UV-curing light, dispense tools.",
      image: images.microContactPrinter.ucp41,
    },
    {
      title: "B-Sys Automation Platform",
      href: "/b-sys-automation-platform",
      description:
        "Liquid handling multitool: particle pipette, filter-columns, septa piercing, vial heating to 150°C at 8 bar; nanoliter to mL dispensing.",
      image: images.bSys.long,
    },
  ],
} as const;
