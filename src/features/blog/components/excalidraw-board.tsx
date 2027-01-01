"use client";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@radix-ui/react-dialog";
import { type LucideIcon, Maximize2, Minus, Plus, Scan, X } from "lucide-react";
import { useInView } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import {
  type ReactNode,
  type Ref,
  useRef,
  useState,
  type WheelEvent,
} from "react";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { useMediaQuery } from "@/hooks/use-media-query";
import { cn } from "@/lib/utils";
import type { BoardView } from "./excalidraw-canvas";

type ExcalidrawBoardProps = {
  basePath: string;
  title: string;
  alt: string;
  previewWidth: number;
  previewHeight: number;
  /** Set it on a board with photos: inverting the light preview turns them into negatives. */
  hasDarkPreview?: boolean;
  children: ReactNode;
};

export function ExcalidrawBoard({
  basePath,
  title,
  alt,
  previewWidth,
  previewHeight,
  hasDarkPreview = false,
  children,
}: ExcalidrawBoardProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const fullScreenRef = useRef<HTMLButtonElement>(null);
  const isNearViewport = useInView(frameRef, {
    once: true,
    margin: "480px 0px",
  });
  // A live canvas takes the touch drags that scroll the page, so touch screens
  // keep the image and open the board full screen.
  const hasMouse = useMediaQuery("(hover: hover) and (pointer: fine)", {
    initializeWithValue: false,
  });
  const [isOpen, setIsOpen] = useState(false);
  const [inlineView, setInlineView] = useState<BoardView | null>(null);
  const [dialogView, setDialogView] = useState<BoardView | null>(null);
  const previews = hasDarkPreview
    ? [
        {
          src: `${basePath}.png`,
          className: "mix-blend-darken dark:hidden",
        },
        {
          src: `${basePath}-dark.png`,
          className: "hidden mix-blend-lighten dark:block",
        },
      ]
    : [
        {
          src: `${basePath}.png`,
          className:
            "mix-blend-darken dark:mix-blend-lighten dark:hue-rotate-180 dark:invert-[.93]",
        },
      ];

  function handleOpenChange(nextOpen: boolean) {
    setIsOpen(nextOpen);
    setDialogView(null);
  }

  return (
    <Dialog onOpenChange={handleOpenChange} open={isOpen}>
      <figure className="not-prose my-8">
        <div
          className="relative isolate overflow-hidden rounded-md border border-outline-secondary bg-bg-default"
          ref={frameRef}
        >
          {previews.map((preview) => (
            <Image
              alt={alt}
              className={cn(
                "h-auto w-full duration-300 motion-reduce:transition-none",
                preview.className,
                inlineView && "opacity-0"
              )}
              height={previewHeight}
              key={preview.src}
              sizes="(min-width: 768px) 720px, 100vw"
              src={preview.src}
              width={previewWidth}
            />
          ))}
          {hasMouse && isNearViewport ? (
            <div
              className={cn(
                "absolute inset-0 duration-300 motion-reduce:transition-none",
                !inlineView && "opacity-0"
              )}
              onDoubleClickCapture={() => handleOpenChange(true)}
              onWheelCapture={keepPageScroll}
            >
              <ExcalidrawCanvas
                onReady={setInlineView}
                sceneUrl={`${basePath}.json`}
              />
            </div>
          ) : (
            <button
              aria-hidden="true"
              className="absolute inset-0 cursor-zoom-in"
              onClick={() => handleOpenChange(true)}
              tabIndex={-1}
              type="button"
            />
          )}
        </div>
        <figcaption className="flex items-center justify-between gap-3 pt-2 text-fg-tertiary text-xs">
          {title}
          <div className="flex shrink-0 items-center">
            {hasMouse && <BoardControls title={title} view={inlineView} />}
            <BoardButton
              Icon={Maximize2}
              label="Full screen"
              onClick={() => handleOpenChange(true)}
              ref={fullScreenRef}
              title={title}
            />
          </div>
        </figcaption>
        <details className="mt-1 text-fg-secondary text-sm">
          <summary className="w-fit cursor-pointer rounded-sm py-1.5 text-fg-tertiary text-xs outline-none duration-300 hover:text-fg-default focus-visible:ring-2 focus-visible:ring-outline-brand">
            Read this board as text
          </summary>
          <div className="mt-2 border-outline-secondary border-l-2 pl-4 leading-relaxed [&_li]:my-1 [&_ol]:list-decimal [&_ol]:pl-5 [&_p]:my-2 [&_ul]:list-disc [&_ul]:pl-5">
            {children}
            <p>
              <a
                className="underline underline-offset-4"
                href={`${basePath}.png`}
              >
                Open the image
              </a>
              {" or "}
              <a
                className="underline underline-offset-4"
                download={`${basePath.split("/").at(-1)}.excalidraw`}
                href={`${basePath}.json`}
              >
                download the Excalidraw file
              </a>
            </p>
          </div>
        </details>
      </figure>

      <DialogPortal>
        <DialogOverlay className="data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-[calc(var(--above-grainy-overlay-z-index)_+_10)] bg-black/50 data-[state=closed]:animate-out data-[state=open]:animate-in" />
        <DialogContent
          className="data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-[calc(var(--above-grainy-overlay-z-index)_+_10)] flex flex-col overflow-hidden bg-bg-default shadow-lg outline-none duration-300 data-[state=closed]:animate-out data-[state=open]:animate-in motion-reduce:animate-none sm:inset-6 sm:rounded-lg sm:border sm:border-outline-secondary"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            fullScreenRef.current?.focus();
          }}
        >
          <div className="flex items-center gap-3 border-outline-secondary border-b py-2 pr-2 pl-4">
            <DialogTitle className="truncate font-medium text-fg-default text-sm">
              {title}
            </DialogTitle>
            <DialogDescription className="ml-auto hidden shrink-0 text-fg-tertiary text-xs md:block">
              Drag to move, pinch or Ctrl/⌘ + scroll to zoom
            </DialogDescription>
            <div className="ml-auto flex shrink-0 items-center md:ml-0">
              <BoardControls title={title} view={dialogView} />
              <DialogClose asChild>
                <Button
                  aria-label="Close the board"
                  className="text-fg-tertiary hover:text-fg-default"
                  iconOnly
                  size="sm"
                  variant="ghost"
                >
                  <X aria-hidden="true" className="size-4" />
                </Button>
              </DialogClose>
            </div>
          </div>
          <div className="min-h-0 flex-1">
            <ExcalidrawCanvas
              onReady={setDialogView}
              sceneUrl={`${basePath}.json`}
            />
          </div>
        </DialogContent>
      </DialogPortal>
    </Dialog>
  );
}

type BoardControlsProps = { title: string; view: BoardView | null };

const ZOOM_STEP = 1.4;

function BoardControls({ title, view }: BoardControlsProps) {
  const controls = [
    {
      label: "Zoom out",
      Icon: Minus,
      onClick: () => view?.zoomBy(1 / ZOOM_STEP),
    },
    { label: "Zoom in", Icon: Plus, onClick: () => view?.zoomBy(ZOOM_STEP) },
    { label: "Fit board", Icon: Scan, onClick: () => view?.fit() },
  ];

  return controls.map((control) => (
    <BoardButton
      disabled={!view}
      key={control.label}
      title={title}
      {...control}
    />
  ));
}

type BoardButtonProps = {
  Icon: LucideIcon;
  label: string;
  title: string;
  onClick: () => void;
  disabled?: boolean;
  ref?: Ref<HTMLButtonElement>;
};

function BoardButton({
  Icon,
  label,
  title,
  onClick,
  disabled,
  ref,
}: BoardButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          aria-label={`${label}: ${title}`}
          className="text-fg-tertiary hover:text-fg-default"
          disabled={disabled}
          iconOnly
          onClick={onClick}
          ref={ref}
          size="sm"
          variant="ghost"
        >
          <Icon aria-hidden="true" className="size-4" />
        </Button>
      </TooltipTrigger>
      <TooltipContent className="z-[calc(var(--above-grainy-overlay-z-index)_+_20)]">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

// Excalidraw pans on every wheel event, which would stop the page from
// scrolling past a board.
function keepPageScroll(event: WheelEvent) {
  if (!(event.ctrlKey || event.metaKey)) {
    event.stopPropagation();
  }
}

const ExcalidrawCanvas = dynamic(
  () => import("./excalidraw-canvas").then((mod) => mod.ExcalidrawCanvas),
  { ssr: false, loading: CanvasLoading }
);

function CanvasLoading() {
  return (
    <p className="flex h-full items-center justify-center text-fg-tertiary text-sm">
      Opening the board…
    </p>
  );
}
