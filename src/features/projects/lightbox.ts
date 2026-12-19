/**
 * Shared props for the project lightboxes. react-photo-view sizes a photo to the full window and has no padding,
 * so the photo shrinks from its center: it keeps a gap on every side and stays below the 44px top bar.
 * Only the photo itself: its parents carry the library's slide and zoom transforms, which a scale would change.
 * Short windows (a phone on its side) need more, because the bar takes a larger part of the height.
 */
export const LIGHTBOX_PROPS = {
  className:
    // Tailwind reads "_" as a space, so the class name's own underscores are escaped.
    // String.raw keeps the source text and the runtime class the same, so Tailwind's scan matches.
    String.raw`[&_.PhotoView\_\_Photo]:[scale:0.85] [@media(max-height:500px)]:[&_.PhotoView\_\_Photo]:[scale:0.7]`,
  maskOpacity: 0.9,
  speed: () => 300,
} as const;
