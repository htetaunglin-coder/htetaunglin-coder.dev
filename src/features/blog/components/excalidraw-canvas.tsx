"use client";

import "@excalidraw/excalidraw/index.css";
import { Excalidraw, getCommonBounds } from "@excalidraw/excalidraw";
import type {
  ExcalidrawImperativeAPI,
  ExcalidrawInitialDataState,
  NormalizedZoomValue,
} from "@excalidraw/excalidraw/types";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

// Without this, Excalidraw requests its fonts from a third-party CDN.
Object.assign(window, { EXCALIDRAW_ASSET_PATH: "/excalidraw/" });

export type BoardView = {
  fit: () => void;
  zoomBy: (factor: number) => void;
};

type ExcalidrawCanvasProps = {
  sceneUrl: string;
  onReady: (view: BoardView) => void;
};

export function ExcalidrawCanvas({ sceneUrl, onReady }: ExcalidrawCanvasProps) {
  const { resolvedTheme } = useTheme();
  const [scene, setScene] = useState<ExcalidrawInitialDataState | null>(null);
  const [hasFailed, setHasFailed] = useState(false);
  const [api, setApi] = useState<ExcalidrawImperativeAPI | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    loadScene(sceneUrl, controller.signal)
      .then(setScene)
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }
        console.error("Excalidraw board failed to load", error);
        setHasFailed(true);
      });

    return () => controller.abort();
  }, [sceneUrl]);

  useEffect(() => {
    if (!api) {
      return;
    }

    const unsubscribe = api.onChange((_elements, { isLoading }) => {
      if (isLoading) {
        return;
      }

      unsubscribe();
      fitBoard(api);
      onReady({
        fit: () => fitBoard(api),
        zoomBy: (factor) => zoomBoard(api, factor),
      });
    });

    return unsubscribe;
  }, [api, onReady]);

  if (hasFailed) {
    return (
      <p className="flex h-full items-center justify-center px-6 text-center text-fg-tertiary text-sm">
        This board did not load. Refresh the page to try again.
      </p>
    );
  }

  if (!scene) {
    return null;
  }

  return (
    <div className="[&_.App-bottom-bar]:hidden! [&_[class*=layer-ui]]:hidden! h-full">
      <Excalidraw
        excalidrawAPI={setApi}
        initialData={scene}
        theme={resolvedTheme === "dark" ? "dark" : "light"}
        viewModeEnabled
      />
    </div>
  );
}

const FIT_PADDING = 24;
const MIN_ZOOM = 0.1;
const MAX_ZOOM = 4;

// `scrollToContent` rounds the zoom down to a 10% step, which opens a wide
// board at half the size that fits.
function fitBoard(api: ExcalidrawImperativeAPI) {
  const { width, height } = api.getAppState();
  const [minX, minY, maxX, maxY] = getCommonBounds(api.getSceneElements());
  const boardWidth = maxX - minX;
  const boardHeight = maxY - minY;
  const zoom = Math.min(
    (width - FIT_PADDING * 2) / boardWidth,
    (height - FIT_PADDING * 2) / boardHeight,
    1
  );

  api.updateScene({
    appState: {
      zoom: { value: zoom as NormalizedZoomValue },
      scrollX: width / zoom / 2 - (minX + boardWidth / 2),
      scrollY: height / zoom / 2 - (minY + boardHeight / 2),
    },
  });
}

function zoomBoard(api: ExcalidrawImperativeAPI, factor: number) {
  const { width, height, scrollX, scrollY, zoom } = api.getAppState();
  const nextZoom = Math.min(Math.max(zoom.value * factor, MIN_ZOOM), MAX_ZOOM);

  api.updateScene({
    appState: {
      zoom: { value: nextZoom as NormalizedZoomValue },
      scrollX: scrollX + width / 2 / nextZoom - width / 2 / zoom.value,
      scrollY: scrollY + height / 2 / nextZoom - height / 2 / zoom.value,
    },
  });
}

async function loadScene(
  url: string,
  signal: AbortSignal
): Promise<ExcalidrawInitialDataState> {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Board request returned ${response.status}`);
  }

  const scene: ExcalidrawInitialDataState = await response.json();

  return {
    ...scene,
    appState: { ...scene.appState, viewBackgroundColor: "transparent" },
  };
}
