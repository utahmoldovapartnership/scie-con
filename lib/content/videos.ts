export type VideoConfig = {
  wixVideoId: string;
  title: string;
  poster?: string;
};

export const videos = {
  bioscaffolder: {
    wixVideoId: "fa7ef1_e12c2abf417244d38082b74323f7241e",
    title: "GeSiM BioScaffolder Video",
    fullscreenPath: "/bioscaffoldervideofullscreen",
  },
  nanoplotter: {
    wixVideoId: "fa7ef1_61ba6101825c448298adc9b5fdc08610",
    title: "GeSiM Nanoplotter Video",
    fullscreenPath: "/nanoplottervideofullscreen",
  },
  microContactPrinter: {
    wixVideoId: "fa7ef1_2e5d5d386eff4603a32e2dc68c479fce",
    title: "GeSiM Micro-Contact Printer Video",
    fullscreenPath: "/ucpvideofullscreen",
  },
  bSys: {
    wixVideoId: "fa7ef1_1912c3cb8fb64647b0fdd0a5a2509542",
    title: "GeSiM B-Sys Automation Platform Video",
    fullscreenPath: "/b-sysvideofullscreen",
  },
} as const;

export function wixVideoUrl(videoId: string, quality: "480p" | "720p" | "1080p" = "720p"): string {
  return `https://video.wixstatic.com/video/${videoId}/${quality}/mp4/file.mp4`;
}
