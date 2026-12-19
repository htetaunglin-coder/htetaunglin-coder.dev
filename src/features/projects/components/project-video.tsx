"use client";

import { Pause, Play } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { getCldImageUrl, getCldVideoUrl } from "next-cloudinary";
import { useEffect, useRef, useState } from "react";
import { PhotoView } from "react-photo-view";
import { cn } from "@/lib/utils";
import type { ProjectVideo as ProjectVideoData } from "../data";
import { useThemedSrc } from "../hooks/use-themed-src";

/** Pixel size of the uploaded demo videos. */
const VIDEO_SIZE = { width: 1920, height: 1200 } as const;

/** A clip with its title and caption. */
const ProjectVideo = ({ video }: { video: ProjectVideoData }) => (
  <figure>
    {/* Same title and gap as a gallery group, so the two sections read alike. */}
    <h3 className="font-medium text-fg-secondary">{video.title}</h3>
    <DemoClip className="mt-4" video={video} />
    <figcaption className="mt-2 text-fg-tertiary text-sm">
      {video.caption}
    </figcaption>
  </figure>
);

/**
 * A silent product clip in the visitor's theme. It loops while on screen; a click opens it full size in the lightbox.
 * Must sit inside a `PhotoProvider`.
 */
const DemoClip = ({
  video,
  className,
}: {
  video: ProjectVideoData;
  className?: string;
}) => {
  const reduceMotion = useReducedMotion();
  const ref = useRef<HTMLVideoElement>(null);
  // A visitor's pause wins over the in-view autoplay. Reduced motion starts paused.
  const [paused, setPaused] = useState(Boolean(reduceMotion));
  // `useReducedMotion` is null on the server, so the first render can miss it.
  useEffect(() => {
    if (reduceMotion) setPaused(true);
  }, [reduceMotion]);
  const lightboxSize = useLightboxSize();
  const publicId = useThemedSrc(video.src);
  const src = publicId && getCldVideoUrl({ src: publicId, ...VIDEO_SIZE });
  const poster = publicId && posterUrl(publicId);

  // Play only while on screen, so a page of clips does not decode them all at once.
  // React leaves `muted` out of the server HTML, and Chrome blocks autoplay with sound, so set it here.
  useEffect(() => {
    const el = ref.current;
    // The source is unknown until mount, and a new theme loads a new one that starts stopped.
    if (!el || paused || !src) return;
    el.muted = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) {
          el.pause();
          return;
        }
        el.play().catch(() => {
          // The browser can still refuse; the poster stays and the visitor loses nothing.
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.pause();
    };
  }, [paused, src]);

  return (
    <div className={cn("group/clip relative", className)}>
      <PhotoView
        height={lightboxSize.height}
        // The lightbox keeps the first `render` it gets, so a new size or theme remounts it.
        key={`${lightboxSize.width}x${lightboxSize.height}-${src}`}
        render={({ attrs }) => (
          // The library's photo class, so the clip gets the same gap as the screens (see LIGHTBOX_PROPS).
          <div {...attrs} className="PhotoView__Photo">
            <video
              aria-label={video.alt}
              autoPlay
              className="size-full"
              controls
              loop
              muted
              playsInline
              poster={poster}
              src={src}
            />
          </div>
        )}
        width={lightboxSize.width}
      >
        <button
          aria-label={`Open full size: ${video.alt}`}
          className="block w-full cursor-zoom-in overflow-hidden rounded-lg border border-outline-tertiary bg-bg-secondary transition-opacity hover:opacity-90"
          type="button"
        >
          <video
            aria-hidden
            className="aspect-[16/10] w-full"
            height={VIDEO_SIZE.height}
            loop
            muted
            playsInline
            poster={poster}
            preload="metadata"
            ref={ref}
            src={src}
            tabIndex={-1}
            width={VIDEO_SIZE.width}
          />
        </button>
      </PhotoView>
      <button
        aria-label={paused ? "Play video" : "Pause video"}
        className={cn(
          // The focus ring comes from the base button style in globals.css.
          "absolute right-2 bottom-2 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-bg-media/60 text-fg-media backdrop-blur-sm transition-[opacity,box-shadow] duration-300 focus-visible:opacity-100",
          paused ? "opacity-100" : "opacity-0 group-hover/clip:opacity-100"
        )}
        onClick={() => setPaused((value) => !value)}
        type="button"
      >
        {paused ? (
          <Play className="size-3.5 fill-current" />
        ) : (
          <Pause className="size-3.5 fill-current" />
        )}
      </button>
    </div>
  );
};

/**
 * The clip's size in the lightbox: the largest 16:10 box that fits the window, as the library does for photos.
 * react-photo-view shows a custom node at exactly the width and height it is given (it fits only images),
 * and reads them once, so a new size remounts the `PhotoView` through its `key`.
 */
function useLightboxSize() {
  // The size only feeds the lightbox, never the server HTML, so reading the window on the first client render is safe.
  const [size, setSize] = useState(fitToWindow);

  useEffect(() => {
    const onResize = () => setSize(fitToWindow());
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return size;
}

function fitToWindow() {
  if (typeof window === "undefined") return VIDEO_SIZE;
  const ratio = VIDEO_SIZE.width / VIDEO_SIZE.height;
  const width = Math.min(
    VIDEO_SIZE.width,
    window.innerWidth,
    window.innerHeight * ratio
  );
  return { width: Math.round(width), height: Math.round(width / ratio) };
}

/** The clip's last frame (its finished result), cut by Cloudinary from the video itself, so a clip needs no poster file. */
function posterUrl(publicId: string) {
  return getCldImageUrl({
    src: publicId,
    assetType: "video",
    format: "jpg",
    rawTransformations: ["so_99p"],
    ...VIDEO_SIZE,
  });
}

export { ProjectVideo };
