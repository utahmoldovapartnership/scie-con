import type { Metadata } from "next";
import { bSysContent } from "@/lib/content/products/b-sys";
import {
  ProductPage,
  buildProductMetadata,
} from "@/components/products/ProductPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildProductMetadata(bSysContent);

export default function BSysPage() {
  return (
    <ProductPage
      content={bSysContent}
      breadcrumbParent={{
        label: "GeSiM Bioinstruments",
        href: "/nanodispensing-and-3d-bioprinting",
      }}
    />
  );
}
