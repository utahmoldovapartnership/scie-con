import type { Metadata } from "next";
import { images } from "@/lib/content/images";
import { buildVideoMetadata, VideoPage } from "@/components/products/VideoPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildVideoMetadata(
  "bioscaffolder",
  "/bioscaffoldervideofullscreen",
);

export default function BioScaffolderVideoPage() {
  return (
    <VideoPage
      videoKey="bioscaffolder"
      poster={images.bioscaffolder.hero}
    />
  );
}
