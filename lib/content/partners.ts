import { images } from "./images";

export const partnersContent = {
  title: "Our Partners",
  sectionTitle: "GeSiM Bioinstruments and Microfluidics",
  body: "GeSiM bioinstruments such as the BioScaffolder, Nanoplotter, Micro-contact Printer and BioSynthesizer are in use around the world in academia and research as well as in R&D labs and translational science facilities. From Microarray Printing and Nanodispensing on Microfluidic Devices (bioMEMS) with the Nanoplotter to 3D BioPrinting for tissue engineering in regenerative medicine with the BioScaffolder, ScieCon and GeSiM are committed to enhancing your research through German engineering and creative custom solutions.",
  logo: images.gesimLogo,
  products: [
    {
      title: "GeSiM Bioinstruments and Microfluidics",
      href: "/nanodispensing-and-3d-bioprinting",
      description: "Overview of GeSiM nanodispensing and 3D bioprinting platforms.",
    },
    {
      title: "BioScaffolder",
      href: "/bioscaffolder",
      description: "Customizable bioprinting multitool for tissue engineering.",
    },
    {
      title: "Nanoplotter",
      href: "/nanoplotter",
      description: "Versatile non-contact microarray printing platform.",
    },
    {
      title: "Micro-contact Printer",
      href: "/micro-contact-printer",
      description: "Automated micro contact printing and NIL platform.",
    },
    {
      title: "B-Sys Automation Platform",
      href: "/b-sys-automation-platform",
      description: "Liquid handling automation multitool for advanced workflows.",
    },
  ],
} as const;
