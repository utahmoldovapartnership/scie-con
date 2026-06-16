import type { Metadata } from "next";
import { microContactPrinterContent } from "@/lib/content/products/micro-contact-printer";
import {
  ProductPage,
  buildProductMetadata,
} from "@/components/products/ProductPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildProductMetadata(microContactPrinterContent);

export default function MicroContactPrinterPage() {
  return (
    <ProductPage
      content={microContactPrinterContent}
      breadcrumbParent={{
        label: "GeSiM Bioinstruments",
        href: "/nanodispensing-and-3d-bioprinting",
      }}
    />
  );
}
