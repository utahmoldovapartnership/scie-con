import type { ContentImage } from "./images";
import { images } from "./images";

export const microneedleContent = {
  title: "Nanoimprint Lithography of Microneedle Arrays",
  metaDescription:
    "Application note: nanoimprint lithography of microneedle arrays using the GeSiM µCP 4.1 for transdermal drug and vaccine delivery research.",
  intro: [
    "Microneedle arrays enable minimally invasive transdermal delivery of drugs and vaccines. Types include solid, coated, dissolving, and hollow microneedles.",
    "The GeSiM µCP 4.1 with vacuum adapter enables PDMS mold fabrication and photocurable material molding for microneedle array production.",
  ],
  process: {
    title: "Process Overview",
    steps: [
      "Mount PDMS stamp on vacuum adapter",
      "Dispense photocurable resin (e.g. NOA-63)",
      "Bring stamp into contact with substrate",
      "Evacuate vacuum chamber",
      "Hold 3–5 minutes for resin flow",
      "UV exposure (~20 seconds)",
      "Vent chamber",
      "De-mold microneedle array",
    ],
  },
  example: {
    title: "Example Array",
    description:
      "5×5 array, base radius 200 µm, height 1200 µm, NOA-63 resin (Norland Products).",
  },
  results: [
    {
      src: images.microneedle.master,
      alt: "2-photon lithography master microneedles",
      caption: "2-photon-lithography master needles",
    },
    {
      src: images.microneedle.pdmsCasting,
      alt: "PDMS replica casting with Sylgard 184",
      caption: "PDMS replica (Sylgard 184)",
    },
    {
      src: images.microneedle.stamp,
      alt: "Microneedle PDMS stamp",
      caption: "Microneedle stamp",
    },
    {
      src: images.microneedle.resin,
      alt: "Resin addition for NIL molding",
      caption: "Microneedle resin addition",
    },
    {
      src: images.microneedle.vacuumStamp,
      alt: "µCP 4.1 vacuum stamp adapter",
      caption: "µCP 4.1 vacuum stamp",
    },
    {
      src: images.microneedle.uvCuring,
      alt: "UV curing of microneedle array",
      caption: "Microneedle UV-curing",
    },
    {
      src: images.microneedle.array,
      alt: "5x5 microneedle array NOA-63",
      caption: "5×5 UV-NIL needle array (NOA-63, Norland Products)",
    },
  ] satisfies ContentImage[],
  relatedLink: {
    title: "GeSiM Micro-contact Printer",
    href: "/micro-contact-printer",
  },
} as const;
