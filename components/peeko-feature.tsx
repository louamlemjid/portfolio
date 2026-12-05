"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Mic, Play } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { Reveal } from "./reveal";
import { VideoModal } from "./video-modal";

const PEEKO_DEMO = "/peeko_voice_activation.mp4";

const stack = ["ESP32", "MobileNetV2", "FFT spectrograms", "On-device inference", "Offline"];

/** Little robot listening for its wake word, drawn in SVG. */
function PeekoBot() {
  const reduce = useReducedMotion();
  const amber = "hsl(38 92% 55%)";
  const green = "hsl(152 69% 45%)";
  const line = "hsl(240 5% 30%)";
  const bars = [10, 22, 34, 18, 40, 26, 14, 30, 20, 12];

  return (
    <svg viewBox="0 0 320 220" className="h-full w-full" role="img" aria-label="Peeko robot listening for its wake word">
      {/* incoming voice waveform */}
      {bars.map((h, i) => (
        <rect key={i} x={14 + i * 9} y={110 - h / 2} width={5} height={h} rx={2.5} fill={amber} opacity={0.85}>
          {!reduce && (
            <animate attributeName="height" values={`${h};${h * 0.3};${h}`} dur="0.9s" begin={`${i * 0.08}s`} repeatCount="indefinite" />
          )}
          {!reduce && (
            <animate attributeName="y" values={`${110 - h / 2};${110 - h * 0.15};${110 - h / 2}`} dur="0.9s" begin={`${i * 0.08}s`} repeatCount="indefinite" />
          )}
        </rect>
      ))}
      <text x={60} y={160} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={10} fill="hsl(240 5% 60%)">
        &quot;hey peeko&quot;
      </text>

      {/* robot */}
      <g>
        {!reduce && (
          <animateTransform attributeName="transform" type="translate" values="0 0; 0 -5; 0 0" dur="2.4s" repeatCount="indefinite" />
        )}
        <line x1={225} y1={38} x2={225} y2={56} stroke={line} strokeWidth={3} />
        <circle cx={225} cy={34} r={6} fill={green}>
          {!reduce && <animate attributeName="opacity" values="1;0.3;1" dur="1.2s" repeatCount="indefinite" />}
        </circle>
        <rect x={170} y={56} width={110} height={82} rx={24} fill="hsl(240 8% 10%)" stroke={amber} strokeWidth={2.5} />
        <rect x={184} y={72} width={82} height={46} rx={14} fill="hsl(240 10% 4%)" />
        {/* eyes blink */}
        {[205, 245].map((cx) => (
          <ellipse key={cx} cx={cx} cy={95} rx={7} ry={9} fill={amber}>
            {!reduce && <animate attributeName="ry" values="9;9;1;9" keyTimes="0;0.9;0.95;1" dur="3.5s" repeatCount="indefinite" />}
          </ellipse>
        ))}
        <path d="M 213 108 Q 225 115 237 108" fill="none" stroke={amber} strokeWidth={2.5} strokeLinecap="round" />
        <rect x={190} y={142} width={70} height={36} rx={12} fill="hsl(240 8% 10%)" stroke={line} strokeWidth={2} />
        <text x={225} y={165} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={9} fill={green}>ESP32</text>
        <rect x={198} y={180} width={14} height={18} rx={5} fill={line} />
        <rect x={238} y={180} width={14} height={18} rx={5} fill={line} />
      </g>

      {/* arrow wave -> bot */}
      <path d="M 112 110 L 158 110" stroke={amber} strokeWidth={2} strokeDasharray="4 4" />
      <path d="M 152 104 L 160 110 L 152 116" fill="none" stroke={amber} strokeWidth={2} />
      <text x={135} y={100} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={8} fill="hsl(240 5% 60%)">FFT</text>
    </svg>
  );
}

export function PeekoFeature() {
  const [open, setOpen] = useState(false);

  return (
    <>
    <Reveal>
      <article className="grid overflow-hidden rounded-2xl border border-border bg-card lg:grid-cols-2">
        <div className="relative bg-grid bg-secondary/60 p-6">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
          <div className="relative flex h-64 items-center gap-4 md:h-72">
            <div className="hidden h-full flex-1 sm:block">
              <PeekoBot />
            </div>
            {/* click-to-play voice activation demo (portrait phone recording) */}
            <button
              onClick={() => setOpen(true)}
              aria-label="Play Peeko voice activation demo"
              className="group relative mx-auto h-full aspect-[9/16] shrink-0 overflow-hidden rounded-2xl border border-border bg-black shadow-xl shadow-black/50 sm:mx-0"
            >
              <video
                src={`${PEEKO_DEMO}#t=1`}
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
              <span className="absolute bottom-2 left-1/2 -translate-x-1/2 whitespace-nowrap rounded bg-black/60 px-2 py-0.5 font-mono text-[10px] text-white/90">
                ▶ voice demo
              </span>
            </button>
          </div>
        </div>
        <div className="p-6 md:p-8">
          <p className="section-label flex items-center gap-2">
            <Mic className="h-3.5 w-3.5" /> Featured · Edge AI · Robotics
          </p>
          <h3 className="mt-2 text-2xl font-bold">Peeko, a robot companion</h3>
          <p className="mt-1 text-sm text-muted-foreground">Edge wake-word detection on ESP32</p>
          <p className="mt-4 text-sm text-foreground/85">
            A small companion robot that listens for its name and wakes up, with no cloud and no internet. I fine-tuned
            MobileNetV2 on 1-second voice recordings turned into FFT spectrograms, then squeezed it onto an ESP32 that
            runs inference fully on-device and offline.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {stack.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
          </div>
          <Link
            href="https://peeko-nine.vercel.app"
            target="_blank"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:brightness-110"
          >
            <ExternalLink className="h-4 w-4" /> Meet Peeko
          </Link>
        </div>
      </article>
    </Reveal>
    <VideoModal open={open} onClose={() => setOpen(false)} src={PEEKO_DEMO}
      title="Peeko · wake-word voice activation" ratio={720 / 1280} />
    </>
  );
}
