"use client";

/* eslint-disable @next/next/no-img-element -- static export serves files from /public as-is */
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type BookPage =
  | { kind: "image"; src: string; alt: string }
  | { kind: "content"; content: React.ReactNode; label: string };

type BookPreviewProps = {
  /** Read two at a time: pages[0] is the inside cover on the left, pages[1] faces it on the right. */
  pages: BookPage[];
  /** One short caption per spread, shown under the book and in the contents strip. */
  spreadCaptions: string[];
  /** Width / height of a single page. */
  pageAspect: number;
};

type Turn = { dir: "next" | "prev"; to: number };

const PAPER = "#fbf8f1";
const PAPER_EDGE = "#e6dfcf";

/** Stacked paper edges along a page's outer side, thicker when more pages sit on that side. */
function edgeShadow(pagesOnSide: number, side: -1 | 1) {
  const layers = Math.min(4, Math.ceil(pagesOnSide / 2));
  return Array.from(
    { length: layers },
    (_, i) => `${side * (i + 1) * 2}px ${i + 1}px 0 ${i % 2 ? PAPER : PAPER_EDGE}`,
  ).join(", ");
}

function PageFace({
  page,
  side,
  number,
  onEnlarge,
}: {
  page?: BookPage;
  side: "left" | "right";
  number: number;
  onEnlarge?: () => void;
}) {
  return (
    <div className="@container relative size-full overflow-hidden" style={{ backgroundColor: PAPER }}>
      {page?.kind === "image" && (
        <img src={page.src} alt={page.alt} className="absolute inset-0 size-full object-cover" draggable={false} />
      )}
      {page?.kind === "content" && page.content}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            side === "left"
              ? "linear-gradient(to left, rgba(60,40,20,0.22), rgba(60,40,20,0.06) 4%, transparent 12%)"
              : "linear-gradient(to right, rgba(60,40,20,0.22), rgba(60,40,20,0.06) 4%, transparent 12%)",
        }}
      />
      {page && (
        <span
          aria-hidden
          className={cn(
            "absolute bottom-[2.5cqw] font-mono text-[1.8cqw] text-black/35",
            side === "left" ? "left-[3cqw]" : "right-[3cqw]",
          )}
        >
          {number}
        </span>
      )}
      {page?.kind === "image" && onEnlarge && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEnlarge();
          }}
          aria-label={`Enlarge page ${number}`}
          className={cn(
            "absolute top-3 flex size-8 cursor-zoom-in items-center justify-center rounded-full bg-white/90 text-ink opacity-70 shadow-[0_1px_4px_rgba(0,0,0,0.2)] transition-opacity hover:opacity-100 focus-visible:opacity-100",
            side === "left" ? "left-3" : "right-3",
          )}
        >
          <Maximize2 aria-hidden className="size-4" />
        </button>
      )}
    </div>
  );
}

export function BookPreview({ pages, spreadCaptions, pageAspect }: BookPreviewProps) {
  const spreadCount = Math.ceil(pages.length / 2);
  const [spread, setSpread] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [enlarged, setEnlarged] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const go = useCallback(
    (to: number) => {
      if (turn || to === spread || to < 0 || to >= spreadCount) return;
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const adjacent = Math.abs(to - spread) === 1;
      if (reduceMotion || !adjacent) setSpread(to);
      else setTurn({ dir: to > spread ? "next" : "prev", to });
    },
    [spread, spreadCount, turn],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (enlarged !== null || e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement)
        return;
      if (e.key === "ArrowRight") go(spread + 1);
      if (e.key === "ArrowLeft") go(spread - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, spread, enlarged]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (enlarged !== null && !dialog.open) dialog.showModal();
    if (enlarged === null && dialog.open) dialog.close();
  }, [enlarged]);

  const left = (s: number) => pages[s * 2];
  const right = (s: number) => pages[s * 2 + 1];

  // While a page turns, the pages underneath already show what the turn reveals.
  const underLeft = turn?.dir === "prev" ? turn.to : spread;
  const underRight = turn?.dir === "next" ? turn.to : spread;
  const pagesLeftOfSpread = spread * 2;
  const pagesRightOfSpread = Math.max(0, pages.length - spread * 2 - 2);

  const firstPage = spread * 2 + 1;
  const lastPage = Math.min(spread * 2 + 2, pages.length);
  const enlargedPage = enlarged !== null ? pages[enlarged] : undefined;

  return (
    <div className="flex flex-col gap-8">
      {/* Phones: swipe through single pages. */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 md:hidden">
        {pages.map((page, i) => (
          <figure key={i} className="w-[85%] shrink-0 snap-center">
            <div
              className="overflow-hidden rounded-[3px] shadow-[0_6px_20px_rgba(60,40,20,0.18)]"
              style={{ aspectRatio: pageAspect }}
            >
              <PageFace page={page} side={i % 2 ? "right" : "left"} number={i + 1} />
            </div>
            <figcaption className="mt-2 font-mono text-xs text-black/50">Page {i + 1}</figcaption>
          </figure>
        ))}
      </div>

      {/* Tablets and up: an open book. */}
      <div className="hidden flex-col gap-6 md:flex">
        <div
          role="region"
          aria-roledescription="book"
          aria-label="Security 101 slide deck preview"
          className="relative mx-auto w-full max-w-[1120px] rounded-[10px] bg-wood p-3 shadow-[0_24px_48px_-12px_rgba(40,25,10,0.45),0_8px_16px_rgba(40,25,10,0.18)] [perspective:2600px]"
        >
          <div className="relative grid grid-cols-2" style={{ aspectRatio: pageAspect * 2 }}>
            {/* Clicking a page turns it; the Previous/Next buttons and arrow keys do the same for keyboards. */}
            <div
              onClick={() => go(spread - 1)}
              className={cn("group/page relative", spread > 0 && "cursor-pointer")}
              style={{ boxShadow: left(underLeft) ? edgeShadow(pagesLeftOfSpread, -1) : undefined }}
            >
              <PageFace
                page={left(underLeft)}
                side="left"
                number={underLeft * 2 + 1}
                onEnlarge={() => setEnlarged(underLeft * 2)}
              />
            </div>
            <div
              onClick={() => go(spread + 1)}
              className={cn("group/page relative", spread < spreadCount - 1 && "cursor-pointer")}
              style={{ boxShadow: right(underRight) ? edgeShadow(pagesRightOfSpread, 1) : undefined }}
            >
              <PageFace
                page={right(underRight)}
                side="right"
                number={underRight * 2 + 2}
                onEnlarge={() => setEnlarged(underRight * 2 + 1)}
              />
              {spread < spreadCount - 1 && !turn && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute right-0 bottom-0 size-10 origin-bottom-right scale-0 bg-[linear-gradient(315deg,transparent_50%,#e9e2d2_50%,#fbf8f1_75%)] shadow-[-2px_-2px_6px_rgba(0,0,0,0.12)] transition-transform duration-300 group-hover/page:scale-100"
                />
              )}
            </div>

            {turn && (
              <div
                aria-hidden
                className={cn(
                  "pointer-events-none absolute top-0 z-10 h-full w-1/2 [transform-style:preserve-3d]",
                  turn.dir === "next"
                    ? "left-1/2 origin-left animate-[book-flip-next_800ms_cubic-bezier(0.45,0.05,0.35,1)_forwards]"
                    : "left-0 origin-right animate-[book-flip-prev_800ms_cubic-bezier(0.45,0.05,0.35,1)_forwards]",
                )}
                onAnimationEnd={(e) => {
                  if (e.target !== e.currentTarget) return;
                  setSpread(turn.to);
                  setTurn(null);
                }}
              >
                <div className="absolute inset-0 [backface-visibility:hidden]">
                  {turn.dir === "next" ? (
                    <PageFace page={right(spread)} side="right" number={spread * 2 + 2} />
                  ) : (
                    <PageFace page={left(spread)} side="left" number={spread * 2 + 1} />
                  )}
                  <div className="absolute inset-0 animate-[book-shade_800ms_ease-in-out] bg-black/25 opacity-0" />
                </div>
                <div className="absolute inset-0 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                  {turn.dir === "next" ? (
                    <PageFace page={left(turn.to)} side="left" number={turn.to * 2 + 1} />
                  ) : (
                    <PageFace page={right(turn.to)} side="right" number={turn.to * 2 + 2} />
                  )}
                  <div className="absolute inset-0 animate-[book-shade_800ms_ease-in-out] bg-black/25 opacity-0" />
                </div>
              </div>
            )}

            <div
              aria-hidden
              className="pointer-events-none absolute inset-y-0 left-1/2 z-20 w-px -translate-x-1/2 bg-black/20"
            />
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-[1120px] items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => go(spread - 1)}
            disabled={spread === 0}
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-sans text-sm font-medium text-olive transition-colors hover:bg-pale disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ArrowLeft aria-hidden className="size-4" />
            Previous
          </button>
          <p aria-live="polite" className="text-center font-sans text-sm text-black/60">
            <span className="font-mono text-xs tracking-[0.08em] text-olive uppercase">
              {firstPage === lastPage ? `Page ${firstPage}` : `Pages ${firstPage}–${lastPage}`} of {pages.length}
            </span>
            <span className="mx-2 text-black/25">·</span>
            {spreadCaptions[spread]}
          </p>
          <button
            type="button"
            onClick={() => go(spread + 1)}
            disabled={spread === spreadCount - 1}
            className="flex items-center gap-2 rounded-xl px-3 py-2 font-sans text-sm font-medium text-olive transition-colors hover:bg-pale disabled:opacity-30 disabled:hover:bg-transparent"
          >
            Next
            <ArrowRight aria-hidden className="size-4" />
          </button>
        </div>

        <nav aria-label="Contents" className="mx-auto w-full max-w-[1120px]">
          <ol className="grid gap-3" style={{ gridTemplateColumns: `repeat(${spreadCount}, minmax(0, 1fr))` }}>
            {Array.from({ length: spreadCount }, (_, s) => (
              <li key={s}>
                <button
                  type="button"
                  onClick={() => go(s)}
                  aria-current={s === spread ? "page" : undefined}
                  aria-label={`Go to ${spreadCaptions[s]}`}
                  className={cn(
                    "flex w-full flex-col gap-1.5 rounded-[4px] p-1.5 text-left transition-colors",
                    s === spread ? "bg-pale ring-1 ring-olive" : "hover:bg-pale/60",
                  )}
                >
                  <span className="grid grid-cols-2 overflow-hidden rounded-[2px] shadow-[0_1px_3px_rgba(0,0,0,0.15)]">
                    {[left(s), right(s)].map((page, i) => (
                      <span key={i} className="block bg-[#fbf8f1]" style={{ aspectRatio: pageAspect }}>
                        {page?.kind === "image" && (
                          <img src={page.src} alt="" className="size-full object-cover" />
                        )}
                      </span>
                    ))}
                  </span>
                  <span className="line-clamp-2 font-sans text-[11px] leading-4 text-black/60">{spreadCaptions[s]}</span>
                </button>
              </li>
            ))}
          </ol>
        </nav>
      </div>

      <dialog
        ref={dialogRef}
        onClose={() => setEnlarged(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setEnlarged(null);
        }}
        className="m-auto max-h-none max-w-none bg-transparent p-0 backdrop:bg-black/75"
      >
        {enlargedPage?.kind === "image" && (
          <figure className="relative">
            <img
              src={enlargedPage.src}
              alt={enlargedPage.alt}
              className="block max-h-[88vh] w-[min(1280px,92vw)] rounded-[4px] object-contain shadow-2xl"
            />
            <button
              type="button"
              onClick={() => setEnlarged(null)}
              aria-label="Close"
              className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-black/60 text-white hover:bg-black/80"
            >
              <X aria-hidden className="size-5" />
            </button>
          </figure>
        )}
      </dialog>
    </div>
  );
}
