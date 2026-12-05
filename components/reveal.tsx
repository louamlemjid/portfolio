"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * Scroll reveal that never hides content before JavaScript has loaded.
 *
 * The server renders children fully visible. After hydration, only blocks that start
 * *below* the viewport are hidden (off-screen, so no flash) and then revealed with the
 * amber wipe when scrolled into view. Blocks already on screen simply stay visible.
 */
export function Reveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });

  useIsoLayoutEffect(() => {
    if (reduce || !ref.current) return;
    if (ref.current.getBoundingClientRect().top > window.innerHeight) setArmed(true);
  }, [reduce]);

  const state = isInView ? "visible" : "hidden";

  // the outer div stays the same element in both modes so useInView keeps observing it
  return (
    <div ref={ref} style={{ position: "relative", overflow: armed ? "hidden" : undefined }}>
      {!armed ? (
        children
      ) : (
        <>
          <motion.div
            initial="hidden"
            animate={state}
            transition={{ duration: 0.5, delay: 0.25 }}
            variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: 60 } }}
          >
            {children}
          </motion.div>
          <motion.div
            className="bg-primary"
            initial="hidden"
            animate={state}
            variants={{ visible: { left: "100%" }, hidden: { left: 0 } }}
            transition={{ duration: 0.6, ease: "easeIn" }}
            style={{ position: "absolute", top: 4, bottom: 4, right: 0, left: 0, zIndex: 20, pointerEvents: "none" }}
          />
        </>
      )}
    </div>
  );
}
