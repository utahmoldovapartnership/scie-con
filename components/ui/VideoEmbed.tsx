"use client";

import { wixVideoUrl } from "@/lib/content/videos";

type VideoEmbedProps = {
  wixVideoId: string;
  title: string;
  poster?: string;
  fullscreen?: boolean;
};

export function VideoEmbed({
  wixVideoId,
  title,
  poster,
  fullscreen = false,
}: VideoEmbedProps) {
  const videoSrc = wixVideoUrl(wixVideoId, "720p");

  return (
    <div
      className={
        fullscreen
          ? "fixed inset-0 z-50 bg-accent-dark"
          : "relative aspect-video w-full border border-rule bg-accent-dark"
      }
    >
      <video
        className="h-full w-full object-contain"
        controls
        playsInline
        preload="metadata"
        poster={poster}
        title={title}
      >
        <source src={videoSrc} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}
