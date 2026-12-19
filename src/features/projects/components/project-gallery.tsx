"use client";

import { getCldImageUrl } from "next-cloudinary";
import { useState } from "react";
import { PhotoProvider, PhotoView } from "react-photo-view";
import "react-photo-view/dist/react-photo-view.css";
import { CloudinaryImage } from "@/components/cloudinary-image";
import { cn } from "@/lib/utils";
import type { GalleryGroup, GalleryScreen } from "../data";
import { useThemedSrc } from "../hooks/use-themed-src";
import { LIGHTBOX_PROPS } from "../lightbox";

/** Pixel size of the uploaded screenshots, per device. */
const SCREEN_SIZE = {
  desktop: { width: 2400, height: 1500 },
  mobile: { width: 1170, height: 2532 },
} as const;

/** Rendered widths: the content column is 848px; the mobile row has 5 columns. */
const SCREEN_SIZES = {
  lead: "(min-width: 896px) 848px, 100vw",
  thumb: "(min-width: 896px) 280px, 33vw",
  mobile: "(min-width: 640px) 160px, 33vw",
} as const;

type SizeKey = keyof typeof SCREEN_SIZES;

const ProjectGallery = ({ groups }: { groups: GalleryGroup[] }) => (
  // One provider for every group, so the viewer arrows step through all screens.
  <PhotoProvider {...LIGHTBOX_PROPS}>
    <div className="space-y-10">
      {groups.map((group) => (
        <section key={group.title}>
          <h3 className="font-medium text-fg-secondary">{group.title}</h3>
          <Group screens={group.screens} />
        </section>
      ))}
    </div>
  </PhotoProvider>
);

/** Phone screens sit in one row; desktop screens show one at a time, large. */
const Group = ({ screens }: { screens: GalleryScreen[] }) => {
  const isMobileRow = screens.every((screen) => screen.device === "mobile");

  if (isMobileRow) {
    return (
      <div className="mt-4 grid grid-cols-3 gap-x-4 gap-y-6 sm:grid-cols-5">
        {screens.map((screen) => (
          <Screen key={screen.id} screen={screen} size="mobile" />
        ))}
      </div>
    );
  }

  return <SwitchGroup screens={screens} />;
};

/** One large screen, with a row of small ones under it that pick which screen is large. */
const SwitchGroup = ({ screens }: { screens: GalleryScreen[] }) => {
  const [current, setCurrent] = useState(0);

  return (
    <div className="mt-4">
      {/* Every screen keeps its place in the lightbox; only the picked one shows here. */}
      {screens.map((screen, index) => (
        <ScreenFrame
          hidden={index !== current}
          key={screen.id}
          screen={screen}
          size="lead"
        />
      ))}
      <p className="mt-2 min-h-5 text-fg-tertiary text-sm">
        {screens[current].caption}
      </p>
      {screens.length > 1 && (
        <div
          className="mt-4 grid gap-3"
          // One column per screen, so the row ends without an empty slot.
          style={{
            gridTemplateColumns: `repeat(${screens.length}, minmax(0, 1fr))`,
          }}
        >
          {screens.map((screen, index) => (
            <Thumb
              isCurrent={index === current}
              key={screen.id}
              onSelect={() => setCurrent(index)}
              screen={screen}
            />
          ))}
        </div>
      )}
    </div>
  );
};

const Thumb = ({
  screen,
  isCurrent,
  onSelect,
}: {
  screen: GalleryScreen;
  isCurrent: boolean;
  onSelect: () => void;
}) => {
  const { width, height } = SCREEN_SIZE.desktop;
  const src = useThemedSrc(screen.src);

  return (
    <button
      aria-label={`Show: ${screen.alt}`}
      aria-pressed={isCurrent}
      className={cn(
        "block w-full cursor-pointer overflow-hidden rounded-md border bg-bg-secondary transition-opacity duration-300",
        // 2px in all for the picked one: the outline sits outside the border, so the row does not shift.
        // `outline-solid` because the base button style sets the outline style to none.
        isCurrent
          ? "border-outline-brand outline-1 outline-outline-brand outline-solid"
          : "border-outline-tertiary opacity-60 hover:opacity-100"
      )}
      onClick={onSelect}
      style={{ aspectRatio: `${width} / ${height}` }}
      type="button"
    >
      {src && (
        <CloudinaryImage
          alt=""
          className="h-auto w-full"
          height={height}
          sizes={SCREEN_SIZES.thumb}
          src={src}
          width={width}
        />
      )}
    </button>
  );
};

const Screen = ({ screen, size }: { screen: GalleryScreen; size: SizeKey }) => (
  <figure>
    <ScreenFrame screen={screen} size={size} />
    {screen.caption && (
      <figcaption className="mt-2 text-fg-tertiary text-sm">
        {screen.caption}
      </figcaption>
    )}
  </figure>
);

/** The clickable screen that opens the lightbox. */
const ScreenFrame = ({
  screen,
  size,
  hidden = false,
}: {
  screen: GalleryScreen;
  size: SizeKey;
  hidden?: boolean;
}) => {
  const { width, height } = SCREEN_SIZE[screen.device];
  const src = useThemedSrc(screen.src);

  return (
    <PhotoView
      height={height}
      // The lightbox reads a changed source only through a remount: screens that update together overwrite each other.
      key={src}
      src={src && getCldImageUrl({ src, width, height })}
      width={width}
    >
      <button
        aria-label={`Open full size: ${screen.alt}`}
        className={cn(
          "block w-full cursor-zoom-in overflow-hidden border border-outline-tertiary bg-bg-secondary transition-opacity hover:opacity-90",
          screen.device === "mobile" ? "rounded-xl" : "rounded-lg"
        )}
        hidden={hidden}
        // Holds the screen's shape until a themed source is known after mount.
        style={{ aspectRatio: `${width} / ${height}` }}
        type="button"
      >
        {src && (
          <CloudinaryImage
            alt={screen.alt}
            className="h-auto w-full"
            height={height}
            sizes={SCREEN_SIZES[size]}
            src={src}
            width={width}
          />
        )}
      </button>
    </PhotoView>
  );
};

export { ProjectGallery };
