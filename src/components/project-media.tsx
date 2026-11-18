import { ImageIcon } from "lucide-react";
import type { Project } from "@/content/site";
import { cn } from "@/lib/utils";

export const toneClass: Record<Project["tone"], string> = {
  pale: "bg-pale",
  stone: "bg-stone",
  gray: "bg-gray-02",
};

type ProjectMediaProps = {
  image?: string;
  tone: Project["tone"];
  /** Sets the panel's shape, e.g. "aspect-[3/2]". */
  className?: string;
  /** Width classes for the framed image; narrower suits wide panels. */
  imageWidth?: string;
  /** Top offset classes for the framed image; a larger offset crops more off the bottom. */
  imageTop?: string;
  /** Shown in the empty panel until an image is added; leave out to keep the panel blank. */
  placeholderLabel?: string;
};

/** A colored panel with a screenshot centered near the top, cropped by the panel's bottom edge. */
export function ProjectMedia({
  image,
  tone,
  className,
  imageWidth = "w-[86%]",
  imageTop = "top-[7%]",
  placeholderLabel,
}: ProjectMediaProps) {
  return (
    <div className={cn("relative overflow-hidden rounded-[4px]", toneClass[tone], className)}>
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element -- static export serves files from /public as-is
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH}${image}`}
          alt=""
          className={cn(
            "absolute left-1/2 -translate-x-1/2 rounded-[8px] shadow-[0_4px_16px_rgba(0,0,0,0.12)] transition-transform duration-500 group-hover:-translate-y-1",
            imageTop,
            imageWidth,
          )}
        />
      ) : placeholderLabel ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-black/30">
          <ImageIcon aria-hidden className="size-8" strokeWidth={1.5} />
          <span className="font-mono text-xs tracking-[-0.02em]">{placeholderLabel}</span>
        </div>
      ) : null}
    </div>
  );
}
