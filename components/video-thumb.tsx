"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { VideoModal } from "./video-modal";

/** Click-to-play video preview that opens the full video in a popup. */
export function VideoThumb({
  src,
  title,
  ratio,
  label = "▶ watch demo",
  posterTime = 1,
}: {
  src: string;
  title: string;
  /** width / height of the video */
  ratio: number;
  label?: string;
  posterTime?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={`Play video: ${title}`}
        className="group relative block w-full overflow-hidden rounded-xl border border-border bg-black"
        style={{ aspectRatio: ratio }}
      >
        <video
          src={`${src}#t=${posterTime}`}
          muted
          playsInline
          preload="metadata"
          className="h-full w-full object-cover opacity-75 transition duration-500 group-hover:scale-105 group-hover:opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        <div className="absolute inset-0 grid place-items-center">
          <span className="relative grid h-12 w-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 transition group-hover:scale-110">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
            <Play className="relative h-5 w-5 translate-x-0.5" fill="currentColor" />
          </span>
        </div>
        <span className="absolute bottom-2 left-3 rounded bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white/90">
          {label}
        </span>
      </button>
      <VideoModal open={open} onClose={() => setOpen(false)} src={src} title={title} ratio={ratio} />
    </>
  );
}
