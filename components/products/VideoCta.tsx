import { videos } from "@/lib/content/videos";
import { Button } from "@/components/ui/Button";

type VideoCtaProps = {
  videoKey: keyof typeof videos;
};

export function VideoCta({ videoKey }: VideoCtaProps) {
  const video = videos[videoKey];

  return (
    <div className="mt-16 border border-rule border-l-2 border-l-accent p-8 sm:p-10">
      <p className="text-caption text-accent">Demonstration</p>
      <h2 className="mt-3 text-h3 font-light text-accent-dark">Watch the full video</h2>
      <p className="mt-3 text-body text-foreground/70">
        See {video.title} in action.
      </p>
      <div className="mt-8">
        <Button href={video.fullscreenPath}>Watch Video</Button>
      </div>
    </div>
  );
}
