import type { Metadata } from "next";
import Link from "next/link";
import { videos } from "@/lib/content/videos";
import { createPageMetadata } from "@/lib/seo/metadata";
import { VideoEmbed } from "@/components/ui/VideoEmbed";
import { Container } from "@/components/ui/Container";

export const dynamic = "force-static";

const productPaths: Record<keyof typeof videos, string> = {
  bioscaffolder: "/bioscaffolder",
  nanoplotter: "/nanoplotter",
  microContactPrinter: "/micro-contact-printer",
  bSys: "/b-sys-automation-platform",
};

type VideoPageProps = {
  videoKey: keyof typeof videos;
  poster?: string;
};

function VideoPage({ videoKey, poster }: VideoPageProps) {
  const video = videos[videoKey];

  return (
    <div className="min-h-[60vh] border-t border-rule bg-accent-dark">
      <Container className="py-10">
        <Link
          href={productPaths[videoKey]}
          className="text-caption text-white/50 hover:text-accent transition-colors"
        >
          ← Back to product
        </Link>
        <h1 className="mt-8 text-h3 font-light text-white">{video.title}</h1>
        <div className="mt-8">
          <VideoEmbed
            wixVideoId={video.wixVideoId}
            title={video.title}
            poster={poster}
          />
        </div>
      </Container>
    </div>
  );
}

export function buildVideoMetadata(
  videoKey: keyof typeof videos,
  path: string,
): Metadata {
  const video = videos[videoKey];
  return createPageMetadata({
    title: `${video.title} | Scie-Con`,
    description: `Watch the ${video.title} demonstration from Scie-Con Scientific Consulting.`,
    path,
  });
}

export { VideoPage };
