import type { Metadata } from "next";
import { bioscaffolderContent } from "@/lib/content/products/bioscaffolder";
import {
  ProductPage,
  buildProductMetadata,
} from "@/components/products/ProductPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildProductMetadata(bioscaffolderContent);

export default function BioScaffolderPage() {
  return (
    <ProductPage
      content={bioscaffolderContent}
      breadcrumbParent={{
        label: "GeSiM Bioinstruments",
        href: "/nanodispensing-and-3d-bioprinting",
      }}
    />
  );
}
