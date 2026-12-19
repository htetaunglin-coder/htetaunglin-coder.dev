"use client";

import { PhotoProvider } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import type { ProjectVideo as ProjectVideoData } from "../data";
import { LIGHTBOX_PROPS } from "../lightbox";
import { ProjectVideo } from "./project-video";

/** The demo clips of a project, one under another. Their own provider, so the lightbox arrows step through clips only. */
const ProjectDemo = ({ videos }: { videos: ProjectVideoData[] }) => (
  <PhotoProvider {...LIGHTBOX_PROPS}>
    <div className="space-y-10">
      {videos.map((video) => (
        <ProjectVideo key={video.title} video={video} />
      ))}
    </div>
  </PhotoProvider>
);

export { ProjectDemo };
