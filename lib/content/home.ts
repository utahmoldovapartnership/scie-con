import { images } from "./images";

export const homeContent = {
  hero: {
    title: "Scie-Con Scientific Consulting LLC",
    tagline:
      "Every problem has an infinite number of solutions! We will help you select the one that fits your needs.",
    lead: "Benefit from our 20 years of experience in Laboratory Automation",
    description:
      "We represent manufacturers of equipment for 3D-Bioprinting, Microfluidics, Nanodispensing, Microarray Printing, Micro-Contact Printing, Nanoimprint Lithography and custom liquid handling solutions as well as Bioreactors.",
    partnersLink: { href: "/ourpartners", label: "List of manufacturers" },
    image: images.homeHero,
  },
  contact: {
    title: "Greetings from ScieCon!",
    subtitle:
      "To request a call, offer or submit a project proposal contact us via the form below",
    formTitle: "Contact Us",
    successMessage: "Thank you for your message. We'll get back to you shortly!",
  },
  servicesTeaser: {
    title: "How we help",
    description:
      "We help scientists work less with their hands and more with their brain — connecting researchers and equipment vendors through proven laboratory automation consulting.",
    cta: { href: "/what-we-can-do-for-you", label: "Learn what we can do for you" },
  },
} as const;
