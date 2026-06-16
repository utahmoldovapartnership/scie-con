import type { Metadata } from "next";
import { images } from "@/lib/content/images";
import { buildVideoMetadata, VideoPage } from "@/components/products/VideoPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildVideoMetadata(
  "microContactPrinter",
  "/ucpvideofullscreen",
);

export default function UcpVideoPage() {
  return (
    <VideoPage
      videoKey="microContactPrinter"
      poster={images.microContactPrinter.ucp41}
    />
  );
}
