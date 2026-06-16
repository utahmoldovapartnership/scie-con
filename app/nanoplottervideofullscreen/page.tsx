import type { Metadata } from "next";
import { images } from "@/lib/content/images";
import { buildVideoMetadata, VideoPage } from "@/components/products/VideoPage";

export const dynamic = "force-static";

export const metadata: Metadata = buildVideoMetadata(
  "nanoplotter",
  "/nanoplottervideofullscreen",
);

export default function NanoplotterVideoPage() {
  return (
    <VideoPage
      videoKey="nanoplotter"
      poster={images.nanoplotter.np21}
    />
  );
}
