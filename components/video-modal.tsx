"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";

export function VideoModal({
  open,
  onClose,
  src,
  title,
  ratio = 16 / 9,
}: {
  open: boolean;
  onClose: () => void;
  src: string;
  title: string;
  /** width / height of the video */
  ratio?: number;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!mounted) return null;

  // portal to <body> so `position: fixed` is never trapped by an animated (transformed) parent
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 grid place-items-center bg-black/80 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <motion.div
            className={`w-full overflow-hidden rounded-2xl border border-border bg-card shadow-2xl`}
            initial={{ scale: 0.94, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.94, y: 20 }}
            transition={{ type: "spring", damping: 24, stiffness: 260 }}
            style={{ maxWidth: `min(64rem, calc((85vh - 3rem) * ${ratio}))` }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-border px-4 py-2.5">
              <span className="h-2 w-2 rounded-full bg-success" />
              <span className="font-mono text-xs text-muted-foreground">{title}</span>
              <button onClick={onClose} aria-label="Close video"
                className="ml-auto rounded-md p-1.5 text-muted-foreground transition hover:bg-accent hover:text-foreground">
                <X className="h-4 w-4" />
              </button>
            </div>
            <video src={src} controls autoPlay playsInline className="w-full bg-black" style={{ aspectRatio: ratio }} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
