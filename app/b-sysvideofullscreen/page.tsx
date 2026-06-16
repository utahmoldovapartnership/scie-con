import type { Metadata } from "next";
import { images } from "@/lib/content/images";
import { buildVideoMetadata, VideoPage } from "@/components/products/VideoPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildVideoMetadata(
  "bSys",
  "/b-sysvideofullscreen",
);

export default function BSysVideoPage() {
  return (
    <VideoPage
      videoKey="bSys"
      poster={images.bSys.long}
    />
  );
}
