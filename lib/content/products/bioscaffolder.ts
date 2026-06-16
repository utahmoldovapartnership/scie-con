import { images } from "../images";
import type { ProductPageContent } from "./hub";

export const bioscaffolderContent: ProductPageContent = {
  slug: "bioscaffolder",
  title: "The GeSiM BioScaffolder",
  subtitle: "3D Bioprinting Multitool",
  metaDescription:
    "GeSiM BioScaffolder — customizable bioprinting multitool for tissue engineering, regenerative medicine, and biomaterials research.",
  heroImage: {
    src: images.bioscaffolder.hero,
    alt: "GeSiM BioScaffolder 3D bioprinter",
  },
  intro: [
    "Customizable bioprinting multitool for regenerative medicine, tissue engineering, and biomaterials research; fits in biosafety cabinets.",
    "Applications include bone/cartilage/soft tissue scaffolding, electroactive tissues, heart valves, vasculature, bioMEMS, organ-on-a-chip, organoids, microtissues, drug testing, and disease modeling.",
    "Reconfigurable as research changes. Handles liquids, gels, and pasty high-viscosity materials; heated/chilled bio-inks and printed objects.",
  ],
  sections: [],
  capabilities: [
    {
      src: images.bioscaffolder.safeMate,
      alt: "BioScaffolder in SafeMate biosafety enclosure",
      caption: "BioScaffolder in SafeMate",
    },
    {
      src: images.bioscaffolder.cartridge,
      alt: "BioScaffolder 6-well cartridge",
      caption: "Import 3D objects (STL/3MF); variety of infill patterns",
    },
    {
      src: images.bioscaffolder.earPrint,
      alt: "Human ear bioprint test print",
      caption: "Human Ear Testprint",
    },
    {
      src: images.bioscaffolder.scaffold1,
      alt: "BioScaffolder printed scaffold",
      caption: "Compressed-air extrusion: 0°C–190°C (20°C below ambient), up to 7 bar",
    },
    {
      src: images.bioscaffolder.scaffold2,
      alt: "BioScaffolder tissue scaffold print",
      caption: "Piezo or Solenoid Pipette for picoliter activators/cofactors/cell culture",
    },
    {
      src: images.bioscaffolder.semScaffolds,
      alt: "SEM image of cultured scaffolds",
      caption: "Piston positive-displacement extruder: ambient to 250°C",
    },
    {
      src: images.bioscaffolder.coreShell,
      alt: "Core-shell REM structure",
      caption: "Photocuring/UV curing at various wavelengths",
    },
    {
      src: images.bioscaffolder.filament,
      alt: "Filament extruder on BioScaffolder",
      caption: "Melt-Electrospin-Writing (MES): up to 190°C, filaments as small as 10 microns",
    },
    {
      src: images.bioscaffolder.coaxial,
      alt: "Coaxial extrusion of two materials",
      caption: "Coaxial/Core-Shell extrusion at ambient temperature; Plasma Pen; FDM; NEW Syringe Extruder (3/5/10/50 mL)",
    },
  ],
  videoKey: "bioscaffolder",
  relatedProducts: [
    { title: "Nanoplotter", href: "/nanoplotter" },
    { title: "Micro-Contact Printer", href: "/micro-contact-printer" },
    { title: "B-Sys Automation Platform", href: "/b-sys-automation-platform" },
  ],
};
