import type { Metadata } from "next";
import { nanoplotterContent } from "@/lib/content/products/nanoplotter";
import {
  ProductPage,
  buildProductMetadata,
} from "@/components/products/ProductPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildProductMetadata(nanoplotterContent);

export default function NanoplotterPage() {
  return (
    <ProductPage
      content={nanoplotterContent}
      breadcrumbParent={{
        label: "GeSiM Bioinstruments",
        href: "/nanodispensing-and-3d-bioprinting",
      }}
    />
  );
}
