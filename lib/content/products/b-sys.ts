import { images } from "../images";
import type { ProductPageContent } from "./hub";

export const bSysContent: ProductPageContent = {
  slug: "b-sys-automation-platform",
  title: "The GeSiM B-Sys Automation Platform",
  subtitle: "Liquid Handling Multitool",
  metaDescription:
    "GeSiM B-Sys Automation Platform — advanced liquid handling multitool with particle pipette, filter columns, septa piercing, and vial heating.",
  heroImage: {
    src: images.bSys.long,
    alt: "GeSiM B-Sys Automation Platform",
  },
  intro: [
    "More than a liquid handler — automation multitool. Moves solids with particle pipette, filter-columns, septa piercing, vial heating to 150°C at 8 bar; nanoliter to mL dispensing.",
  ],
  sections: [
    {
      title: "Platform Features",
      items: [
        "Based on Research Platform C Line (BioScaffolder 3.2, µCP 4.1)",
        "Adds powder pipette, 3-lumen dispenser, syringe needles, disposable pipette tips",
        "Two deck sizes; trays/racks for SBS plates, microscopy slides, tubes/vials",
        "Port-Rack for in-line filters and SPE columns",
        "7-axis toolhead (independent Z); 3-Lumen Dispenser (syringe pump, gas dry, Ar/N2 displacement, vacuum gripper)",
        "Pipette Tool: syringe needles + disposable tips; septa piercing; HPLC port injection",
        "Solids Pipette: controlled particle transfer with microscope camera verification",
      ],
    },
  ],
  capabilities: [
    {
      src: images.bSys.short,
      alt: "B-Sys automation platform compact configuration",
      caption: "B-Sys short deck",
    },
    {
      src: images.bSys.toolhead,
      alt: "7-axis toolhead on B-Sys platform",
      caption: "7-axis toolhead",
    },
    {
      src: images.bSys.headTools,
      alt: "Annotated B-Sys head tools",
      caption: "Head tools annotated",
    },
    {
      src: images.bSys.lumenDispenser,
      alt: "3-lumen dispenser module",
      caption: "3-Lumen Dispenser",
    },
    {
      src: images.bSys.vacuumGripper,
      alt: "Vacuum gripper vial reactor",
      caption: "Vacuum Gripper Vial Reactor",
    },
    {
      src: images.bSys.syringeNeedle,
      alt: "Syringe needle pipette tool",
      caption: "Syringe Needle",
    },
    {
      src: images.bSys.flipTube,
      alt: "Flip tube opener module",
      caption: "Flip Tube Opener",
    },
  ],
  videoKey: "bSys",
  relatedProducts: [
    { title: "BioScaffolder", href: "/bioscaffolder" },
    { title: "Nanoplotter", href: "/nanoplotter" },
    { title: "Micro-Contact Printer", href: "/micro-contact-printer" },
  ],
};
