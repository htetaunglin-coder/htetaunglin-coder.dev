"use client";

import { getCldImageUrl } from "next-cloudinary";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { CloudinaryImage } from "@/components/cloudinary-image";
import { cn } from "@/lib/utils";
import type { GalleryGroup, GalleryScreen } from "../data";

/** Pixel size of the uploaded screenshots, per device. */
const SCREEN_SIZE = {
  desktop: { width: 2400, height: 1500 },
  mobile: { width: 1170, height: 2532 },
} as const;

/** Rendered widths: the content column is 848px; the mobile row has 5 columns. */
const SCREEN_SIZES = {
  lead: "(min-width: 896px) 848px, 100vw",
  desktop: "(min-width: 896px) 416px, (min-width: 640px) 50vw, 100vw",
  mobile: "(min-width: 640px) 160px, 33vw",
} as const;

const ProjectGallery = ({ groups }: { groups: GalleryGroup[] }) => (
  // One provider for every group, so the viewer arrows step through all screens.
  <PhotoProvider maskOpacity={0.9} speed={() => 300}>
    <div className="space-y-10">
      {groups.map((group) => {
        const isMobileRow = group.screens.every(
          (screen) => screen.device === "mobile"
        );

        return (
          <section key={group.title}>
            <h3 className="font-medium text-fg-secondary">{group.title}</h3>
            <div
              className={cn(
                "mt-4 grid gap-x-4 gap-y-6",
                isMobileRow ? "grid-cols-3 sm:grid-cols-5" : "sm:grid-cols-2"
              )}
            >
              {group.screens.map((screen, index) => (
                <Screen
                  // The first desktop screen of a group leads at full width.
                  isLead={!isMobileRow && index === 0}
                  key={screen.id}
                  screen={screen}
                />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  </PhotoProvider>
);

const Screen = ({
  screen,
  isLead,
}: {
  screen: GalleryScreen;
  isLead: boolean;
}) => {
  const { width, height } = SCREEN_SIZE[screen.device];
  const isMobile = screen.device === "mobile";
  const layout = isLead ? "lead" : screen.device;

  return (
    <figure className={cn(isLead && "sm:col-span-2")}>
      <PhotoView
        height={height}
        src={getCldImageUrl({ src: screen.src, width, height })}
        width={width}
      >
        <button
          aria-label={`Open full size: ${screen.alt}`}
          className={cn(
            "block w-full cursor-zoom-in overflow-hidden border border-outline-tertiary bg-bg-secondary transition-opacity hover:opacity-90",
            isMobile ? "rounded-xl" : "rounded-lg"
          )}
          type="button"
        >
          <CloudinaryImage
            alt={screen.alt}
            className="h-auto w-full"
            height={height}
            sizes={SCREEN_SIZES[layout]}
            src={screen.src}
            width={width}
          />
        </button>
      </PhotoView>
      <figcaption className="mt-2 text-fg-tertiary text-sm">
        {screen.caption}
      </figcaption>
    </figure>
  );
};

export { ProjectGallery };
