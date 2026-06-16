export const siteConfig = {
  name: "Scie-Con Scientific Consulting LLC",
  shortName: "Scie-Con",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.scie-con.com",
  contactEmail: "info@scie-con.com",
  description:
    "Scie-Con Scientific Consulting LLC is your partner for Laboratory Automation, Microarray Printing and 3D Bioprinting.",
  youtubeChannel: "https://www.youtube.com/channel/UCI89d2ktGnjbN1HoUKTyxkA",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/what-we-can-do-for-you", label: "What we can do for you" },
  { href: "/ourpartners", label: "Our Partners" },
  { href: "/#contact", label: "Contact Us" },
] as const;

export const socialLinks = [
  { href: "#", label: "Facebook", icon: "facebook" as const },
  { href: "#", label: "Twitter", icon: "twitter" as const },
  { href: "#", label: "Instagram", icon: "instagram" as const },
  {
    href: siteConfig.youtubeChannel,
    label: "YouTube",
    icon: "youtube" as const,
  },
] as const;

export const expertiseAreas = [
  "3D-Bioprinting",
  "Microfluidics",
  "Nanodispensing",
  "Microarray Printing",
  "Micro-Contact Printing",
  "Nanoimprint Lithography",
  "Custom liquid handling",
  "Bioreactors",
] as const;
