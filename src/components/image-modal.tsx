"use client";

/* eslint-disable @next/next/no-img-element -- static export serves files from /public as-is */
import { useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

type ImageModalProps = {
  src: string;
  alt: string;
  /** Accessible name for the button that opens the modal. */
  label: string;
  className?: string;
  /** The thumbnail shown in the page. */
  children: React.ReactNode;
};

/** A thumbnail that opens the full image in a modal dialog when clicked. */
export function ImageModal({ src, alt, label, className, children }: ImageModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  return (
    <>
      <button
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label={label}
        aria-haspopup="dialog"
        className={cn(
          "block w-full cursor-zoom-in transition-opacity hover:opacity-85 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none",
          className,
        )}
      >
        {children}
      </button>

      <dialog
        ref={dialogRef}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/75"
      >
        <figure className="relative">
          <img
            src={src}
            alt={alt}
            className="block max-h-[88vh] w-[min(1280px,92vw)] rounded-[12px] bg-white object-contain shadow-2xl"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
          >
            <X aria-hidden className="size-5" />
          </button>
        </figure>
      </dialog>
    </>
  );
}
