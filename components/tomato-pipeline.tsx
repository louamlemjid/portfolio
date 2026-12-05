"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

/**
 * Robocare story as a short looping "video":
 * field photo -> bbox detection -> labeling -> annotate "savera_tomate" -> fine-tune YOLO with the new class.
 */

const STEP_MS = 3200;
const IMG = "/tomate_savera_web.jpg";
const W = 490;
const H = 850;
const CLASS = "savera_tomate";

// seedling boxes in image units (x, y, w, h), placed by hand on the real photo
const BOXES: [number, number, number, number][] = [
  [383, 608, 50, 47],
  [377, 393, 36, 47],
  [20, 802, 42, 34],
  [88, 538, 30, 34],
  [153, 206, 34, 26],
  [432, 92, 26, 34],
  [180, 86, 24, 24],
  [118, 364, 24, 26],
  [443, 12, 24, 26],
];

const FULL = `0 0 ${W} ${H}`;
const ZOOM = `300 360 190 330`; // close-up on the two right-hand seedlings

const STEPS = [
  { title: "Image", caption: "I photographed the fields myself and built an original dataset of 1,000+ images." },
  { title: "Detect", caption: "Scan each photo and find every candidate object with a bounding box." },
  { title: "Label", caption: "Review each box in the labeling tool and pick the right class." },
  { title: "Annotate", caption: `Tag every seedling as "${CLASS}" and export YOLO-format labels.` },
  { title: "Fine-tune", caption: "Fine-tune YOLO by transfer learning with the new class: 0.80+ mAP@0.5 on a held-out split." },
];

const amber = "hsl(38 92% 55%)";
const green = "hsl(152 69% 45%)";

const yoloLine = ([x, y, w, h]: [number, number, number, number]) =>
  `0 ${((x + w / 2) / W).toFixed(3)} ${((y + h / 2) / H).toFixed(3)} ${(w / W).toFixed(3)} ${(h / H).toFixed(3)}`;

export function TomatoPipeline() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const playing = inView && !paused && !reduce;

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s + 1) % STEPS.length), STEP_MS);
    return () => clearTimeout(t);
  }, [step, playing]);

  const zoomed = step === 2 || step === 3;
  const boxColor = step >= 3 ? green : amber;

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-border bg-background/60">
      <div className="flex flex-col sm:flex-row">
        {/* the photo + overlays */}
        <div className="relative mx-auto w-[62%] shrink-0 sm:mx-0 sm:w-[46%]" style={{ aspectRatio: `${W} / ${H}` }}>
          <motion.svg
            className="absolute inset-0 h-full w-full"
            initial={false}
            animate={{ viewBox: zoomed ? ZOOM : FULL }}
            transition={{ duration: reduce ? 0 : 1, ease: [0.4, 0, 0.2, 1] }}
            preserveAspectRatio="xMidYMid slice"
            role="img"
            aria-label="Field photo of Savera tomato seedlings with detection boxes"
          >
            <image href={IMG} x={0} y={0} width={W} height={H} />
            {step === 0 && <rect x={0} y={0} width={W} height={H} fill="black" opacity={0.15} />}

            {/* scan line during detection */}
            {step === 1 && !reduce && (
              <motion.rect
                x={0} width={W} height={6} fill={amber} opacity={0.7}
                initial={{ y: 0 }} animate={{ y: H }}
                transition={{ duration: 1.8, ease: "linear" }}
              />
            )}

            {/* bounding boxes */}
            {step >= 1 &&
              BOXES.map(([x, y, w, h], i) => (
                <motion.g
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: step === 1 && !reduce ? (y / H) * 1.8 : 0, duration: 0.25 }}
                >
                  <rect
                    x={x - 3} y={y - 3} width={w + 6} height={h + 6}
                    fill={step === 4 ? "hsl(152 69% 45% / 0.18)" : "none"}
                    stroke={boxColor}
                    strokeWidth={2}
                    vectorEffect="non-scaling-stroke"
                    strokeDasharray={step === 1 ? "5 3" : undefined}
                    style={{ transition: "stroke .5s, fill .5s" }}
                  />
                </motion.g>
              ))}

            {/* label tool cursor drawing the first box */}
            {step === 2 && !reduce && (
              <motion.g initial={{ x: -60, y: -60, opacity: 0 }} animate={{ x: 0, y: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
                <path d="M 436 658 l 0 16 l 4.5 -4 l 3 7 l 3 -1.5 l -3 -6.5 l 6 0 z" fill="white" stroke="black" strokeWidth={0.8} />
              </motion.g>
            )}

            {/* class tags in close-up */}
            {(step === 3 || step === 4) &&
              BOXES.slice(0, step === 3 ? 2 : 9).map(([x, y], i) => {
                const fs = step === 3 ? 10 : 15;
                const tw = CLASS.length * fs * 0.62 + 6;
                const th = fs * 1.4;
                const tx = Math.min(x - 3, W - tw);
                const ty = y - 3 - th < 0 ? y + BOXES[i][3] + 3 : y - 3 - th; // flip below if no room above
                return (
                  <motion.g key={`t${step}${i}`} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.12 + 0.2 }}>
                    <rect x={tx} y={ty} width={tw} height={th} fill={green} />
                    <text x={tx + 3} y={ty + th - fs * 0.38} fontFamily="JetBrains Mono, monospace" fontSize={fs}
                      fontWeight={700} fill="black">{CLASS}</text>
                  </motion.g>
                );
              })}
          </motion.svg>

          <span className="absolute left-2 top-2 rounded bg-black/65 px-1.5 py-0.5 font-mono text-[10px] text-white/90">
            {zoomed ? "zoom 2.6×" : "IMG_0427.jpg"}
          </span>
        </div>

        {/* side panel: what is happening at this step */}
        <div className="relative min-h-[16rem] flex-1 border-t border-border p-4 font-mono text-[11px] sm:border-l sm:border-t-0">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={step} initial={{ opacity: 0, x: 8 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -8 }}
              transition={{ duration: 0.25 }}>
              <Panel step={step} reduce={!!reduce} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* player controls */}
      <div className="border-t border-border px-3 py-2.5">
        <div className="flex items-center gap-2.5">
          <button onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play animation" : "Pause animation"}
            className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition hover:scale-105">
            {paused || reduce ? <Play className="h-3.5 w-3.5 translate-x-[1px]" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <div className="flex flex-1 gap-1">
            {STEPS.map((s, i) => (
              <button key={s.title} onClick={() => setStep(i)} aria-label={`Jump to ${s.title}`}
                className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <motion.span
                  key={`${i}-${step}-${playing}`}
                  className={`absolute inset-y-0 left-0 rounded-full ${i === 4 && step === 4 ? "bg-success" : "bg-primary"}`}
                  initial={{ width: i < step ? "100%" : "0%" }}
                  animate={{ width: i <= step ? "100%" : "0%" }}
                  transition={{ duration: i === step && playing ? STEP_MS / 1000 : 0, ease: "linear" }}
                />
              </button>
            ))}
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">{STEPS[step].title.toLowerCase()}</span>
        </div>
        <p className="mt-2 min-h-[2.5rem] text-xs text-muted-foreground">{STEPS[step].caption}</p>
      </div>
    </div>
  );
}

function Panel({ step, reduce }: { step: number; reduce: boolean }) {
  const dim = "text-muted-foreground";

  if (step === 0)
    return (
      <div className="space-y-1.5">
        <p className="text-primary">~/robocare/dataset/raw</p>
        {["IMG_0425.jpg", "IMG_0426.jpg", "IMG_0427.jpg", "IMG_0428.jpg", "…"].map((f) => (
          <p key={f} className={f === "IMG_0427.jpg" ? "text-foreground" : dim}>
            {f === "…" ? "  …" : `  ${f}`}
            {f === "IMG_0427.jpg" && <span className="ml-2 text-primary">← open</span>}
          </p>
        ))}
        <p className="pt-3 text-2xl font-bold text-foreground">1,000+</p>
        <p className={dim}>original field photos, shot and collected by me</p>
      </div>
    );

  if (step === 1)
    return (
      <div className="space-y-1">
        <p className="text-primary">$ detect --candidates IMG_0427.jpg</p>
        {BOXES.map(([x, y, w, h], i) => (
          <motion.p key={i} className={dim} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : (y / H) * 1.8 }}>
            box_{i + 1} <span className="text-foreground">({x},{y})</span> {w}×{h}
          </motion.p>
        ))}
        <p className="pt-1 text-foreground">{BOXES.length} objects found</p>
      </div>
    );

  if (step === 2)
    return (
      <div>
        <p className="text-primary">label tool · box_1</p>
        <div className="mt-3 overflow-hidden rounded-md border border-border">
          <p className="border-b border-border bg-secondary px-2 py-1.5 text-muted-foreground">select class ▾</p>
          {["soil", "drip_line", "weed"].map((c) => (
            <p key={c} className={`px-2 py-1.5 ${dim}`}>{c}</p>
          ))}
          <motion.p className="flex items-center justify-between px-2 py-1.5"
            initial={{ backgroundColor: "rgba(0,0,0,0)" }}
            animate={{ backgroundColor: "hsla(38, 92%, 55%, 0.18)" }}
            transition={{ delay: reduce ? 0 : 1, duration: 0.3 }}>
            <span className="text-primary">+ {CLASS}</span>
            <span className="rounded bg-primary px-1 text-[9px] text-primary-foreground">NEW</span>
          </motion.p>
        </div>
        <p className={`mt-3 ${dim}`}>a class the base model has never seen</p>
      </div>
    );

  if (step === 3)
    return (
      <div className="space-y-1">
        <p className="text-primary">labels/IMG_0427.txt</p>
        <p className={dim}># class cx cy w h (normalized)</p>
        {BOXES.map((b, i) => (
          <motion.p key={i} className="text-foreground" initial={{ opacity: 0, x: -4 }} animate={{ opacity: 1, x: 0 }}
            transition={{ delay: reduce ? 0 : i * 0.12 }}>
            {yoloLine(b)}
          </motion.p>
        ))}
        <p className="pt-1 text-success">0 = {CLASS}</p>
      </div>
    );

  // step 4: fine-tuning
  const curve = "M 0 70 C 20 66, 35 40, 60 28 S 110 14, 200 11";
  return (
    <div>
      <p className="text-primary">$ yolo train data={CLASS}.yaml</p>
      <p className={dim}>  transfer learning from pretrained weights</p>
      <p className="text-success">  + class {CLASS}</p>
      <div className="mt-3 rounded-md border border-border p-2">
        <div className="mb-1 flex justify-between">
          <span className={dim}>mAP@0.5 (held-out)</span>
          <motion.span className="font-bold text-success" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: reduce ? 0 : 1.6 }}>0.80+</motion.span>
        </div>
        <svg viewBox="0 0 200 80" className="h-20 w-full" preserveAspectRatio="none">
          <line x1={0} y1={16} x2={200} y2={16} stroke="hsl(240 5% 30%)" strokeDasharray="3 3" strokeWidth={1} vectorEffect="non-scaling-stroke" />
          <motion.path d={curve} fill="none" stroke={green} strokeWidth={2} vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: reduce ? 0 : 1.8, ease: "easeOut" }} />
        </svg>
        <div className={`flex justify-between ${dim}`}><span>epoch 0</span><span>final</span></div>
      </div>
    </div>
  );
}
