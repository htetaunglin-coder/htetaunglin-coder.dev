import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import type { ProductImage } from "../data";

/**
 * The source for the active theme. A themed source is `undefined` until mount,
 * because the server does not know the visitor's theme.
 */
export function useThemedSrc(src: ProductImage) {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (typeof src === "string") return src;
  if (!mounted) return;
  return resolvedTheme === "dark" ? src.dark : src.light;
}
