import type { Metadata } from "next";
import { siteConfig } from "@/lib/content/site";

type PageMetadataInput = {
  title: string;
  description: string;
  path: string;
  image?: string;
};

export function createPageMetadata({
  title,
  description,
  path,
  image,
}: PageMetadataInput): Metadata {
  const url = `${siteConfig.url}${path}`;
  const ogImage = image ?? `${siteConfig.url}/og-default.jpg`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: "website",
      images: [{ url: ogImage, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
    robots: { index: true, follow: true },
  };
}

export const defaultMetadata: Metadata = createPageMetadata({
  title: `${siteConfig.name} — Laboratory Automation, Microarray Printing & 3D Bioprinting`,
  description: siteConfig.description,
  path: "/",
  image: "https://static.wixstatic.com/media/1e47b2_5933ee74ead1423ea0746d23c30f1b4e~mv2.png",
});
