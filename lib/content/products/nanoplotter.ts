import { images } from "../images";
import type { ProductPageContent } from "./hub";

export const nanoplotterContent: ProductPageContent = {
  slug: "nanoplotter",
  title: "The GeSiM Nanoplotter",
  subtitle: "Microarray Printing Platform",
  metaDescription:
    "GeSiM Nanoplotter — versatile non-contact microarray printer for medium to large throughput nanodispensing and microfluidic device fabrication.",
  heroImage: {
    src: images.nanoplotter.np21,
    alt: "GeSiM Nanoplotter 2.1 microarray printer",
  },
  intro: [
    "Versatile, non-contact Microarray Printer for medium to large throughput; various pipetting/dispensing tools; two sizes.",
  ],
  sections: [
    {
      title: "Feature of the Month",
      paragraphs: [
        "TwinTip Pipette: two Solenoid or Piezo Pipettes simultaneously dispense picoliter–nanoliter droplets of two liquids into the same spot; used for hydrogel objects with compound gradients; gelling agent + crosslinker mixing applications.",
        "More Videos on the Scie-Con YouTube Channel.",
      ],
    },
    {
      title: "Specifications",
      items: [
        "NP 2.1: 55 slides or 6 SBS microplates",
        "NP 2.1/E: 120 slides or 12 SBS plates; integrated plate hotel for unattended 12+ plate runs",
        "Worktrays for slides, microplates, magnetic/vacuum trays for membranes/wafers; backlight tray for transparent substrates",
        "Right side: blotting/drying pad, wash station, Stobocheck Verification, Source Plate",
        "Piezo Pipettes: droplets as small as 50 pL; heated versions; cartridge dispensers; solenoid valve pipettes with glass/steel capillaries",
        "Temperature-controlled targets and sample sources; humidified enclosure; camera-microscope for QC and fiducial alignment",
        "MTP-Nest connectable to recirculating water bath; Thermostat + slide-tray + MTP-nest kit",
      ],
    },
  ],
  capabilities: [
    {
      src: images.nanoplotter.np21e,
      alt: "Nanoplotter 2.1/E extended configuration",
      caption: "Nanoplotter 2.1/E",
    },
    {
      src: images.nanoplotter.np21eExtended,
      alt: "Nanoplotter 2.1/E extended deck",
      caption: "Nanoplotter 2.1/E extended deck",
    },
    {
      src: images.nanoplotter.np21Alt,
      alt: "Nanoplotter 2.1 instrument",
      caption: "Nanoplotter 2.1",
    },
    {
      src: images.nanoplotter.trays,
      alt: "Nanoplotter work trays",
      caption: "Nano-Plotter Trays",
    },
    {
      src: images.nanoplotter.coolableTray,
      alt: "Coolable tray with microwell plate",
      caption: "Coolable tray microwell plate",
    },
    {
      src: images.nanoplotter.fourTips,
      alt: "Nanoplotter with 4 tips and Z-sensor",
      caption: "Nanoplotter with 4 Tips + Z-Sensor",
    },
    {
      src: images.nanoplotter.stroboscope,
      alt: "Nanoplotter stroboscope verification",
      caption: "Nano-Plotter Stroboscope",
    },
    {
      src: images.nanoplotter.camera,
      alt: "Camera microscope on Nanoplotter",
      caption: "Camera-microscope",
    },
    {
      src: images.nanoplotter.mtpNest,
      alt: "MTP-Nest with hose barbs",
      caption: "MTP-Nest with hose barbs",
    },
  ],
  videoKey: "nanoplotter",
  relatedProducts: [
    { title: "BioScaffolder", href: "/bioscaffolder" },
    { title: "Micro-Contact Printer", href: "/micro-contact-printer" },
    { title: "B-Sys Automation Platform", href: "/b-sys-automation-platform" },
  ],
};
