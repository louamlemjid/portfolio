"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Pause, Play } from "lucide-react";

/**
 * A looping, scrubbable "video" of how I work:
 * problem -> data + model -> web app with upload -> model on Kubernetes serves every request -> solved.
 */

const STEP_MS = 2800;
const CX = [110, 330, 550, 770, 990]; // stage centres
const CY = 140;
const HALF_W = 85;

const STAGES = [
  { title: "Problem", sub: "slow · manual · costly" },
  { title: "Data → Model", sub: "clean · train · evaluate" },
  { title: "Web App", sub: "users upload their data" },
  { title: "Kubernetes", sub: "model serves every request" },
  { title: "Solved", sub: "results in minutes" },
];

const CAPTIONS = [
  "It starts with a real problem: a 3-hour manual analysis slowing experts down.",
  "I collect and clean the data, then train an AI model that learns to solve it.",
  "I build the web app around it, so users simply upload their own data.",
  "Every incoming request is queued and handled by the model, containerized and scaled on Kubernetes.",
  "The answer comes back in minutes, not hours. Problem solved, in production.",
];

const C = {
  idle: "hsl(240 5% 24%)",
  idleFill: "hsl(240 8% 8%)",
  amber: "hsl(38 92% 55%)",
  amberSoft: "hsl(38 92% 55% / 0.12)",
  green: "hsl(152 69% 45%)",
  greenSoft: "hsl(152 69% 45% / 0.12)",
  text: "hsl(0 0% 96%)",
  muted: "hsl(240 5% 55%)",
};

const ease = { transition: "stroke .5s, fill .5s, opacity .5s" };

export function PipelineAnimation() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0); // 0..4 = stage, 5 = hold on full pipeline
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (reduce) setPlaying(false);
  }, [reduce]);

  useEffect(() => {
    if (!playing) return;
    const t = setTimeout(() => setStep((s) => (s >= 5 ? 0 : s + 1)), STEP_MS);
    return () => clearTimeout(t);
  }, [step, playing]);

  const stage = Math.min(step, 4);
  const isActive = (i: number) => stage === i;
  const isReached = (i: number) => step >= i;
  const solved = step >= 4;

  const stroke = (i: number) =>
    i === 4 && solved ? C.green : isActive(i) ? C.amber : isReached(i) ? "hsl(38 92% 55% / 0.45)" : C.idle;
  const fill = (i: number) =>
    i === 4 && solved ? C.greenSoft : isActive(i) ? C.amberSoft : C.idleFill;

  return (
    <div className="relative rounded-2xl border border-border bg-card/80 backdrop-blur shadow-2xl shadow-black/40 overflow-hidden">
      {/* window chrome */}
      <div className="flex items-center gap-2 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-[11px] text-muted-foreground">
          louam@build:~$ ./ship --problem-to-production
        </span>
        <span className="ml-auto flex items-center gap-1.5 font-mono text-[11px] text-success">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-success opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-success" />
          </span>
          live
        </span>
      </div>

      <svg viewBox="0 0 1100 290" className="w-full h-auto" role="img"
        aria-label="Animated pipeline: problem, data and model training, web app with upload, model served on Kubernetes, problem solved">
        <defs>
          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="b" />
            <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>

        {/* connectors + flowing packets */}
        {CX.slice(0, 4).map((x, i) => {
          const x1 = x + HALF_W, x2 = CX[i + 1] - HALF_W;
          const flowing = step > i;
          const color = i === 3 && solved ? C.green : C.amber;
          return (
            <g key={`c${i}`}>
              <line x1={x1} y1={CY} x2={x2} y2={CY} stroke={flowing ? color : C.idle}
                strokeWidth={2} strokeDasharray="4 5" style={ease} />
              <path d={`M ${x2 - 7} ${CY - 6} L ${x2} ${CY} L ${x2 - 7} ${CY + 6}`} fill="none"
                stroke={flowing ? color : C.idle} strokeWidth={2} style={ease} />
              {flowing && !reduce &&
                [0, 0.33, 0.66].map((d) => (
                  <circle key={d} r={3.5} fill={color} filter="url(#glow)">
                    <animateMotion dur="1s" begin={`${d}s`} repeatCount="indefinite"
                      path={`M ${x1} ${CY} L ${x2 - 6} ${CY}`} />
                  </circle>
                ))}
            </g>
          );
        })}

        {/* stage frames */}
        {CX.map((x, i) => (
          <g key={`s${i}`}>
            <rect x={x - HALF_W} y={55} width={HALF_W * 2} height={170} rx={14}
              fill={fill(i)} stroke={stroke(i)} strokeWidth={isActive(i) ? 2 : 1.5} style={ease}
              filter={isActive(i) ? "url(#glow)" : undefined} />
            <text x={x - HALF_W + 12} y={74} fontFamily="JetBrains Mono, monospace" fontSize={10}
              fill={isReached(i) ? stroke(i) : C.muted} style={ease}>
              {String(i + 1).padStart(2, "0")}
            </text>
            <text x={x} y={252} textAnchor="middle" fontFamily="Inter, sans-serif" fontWeight={700}
              fontSize={16} fill={isReached(i) ? C.text : C.muted} style={ease}>
              {STAGES[i].title}
            </text>
            <text x={x} y={272} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={10.5}
              fill={C.muted}>
              {STAGES[i].sub}
            </text>
          </g>
        ))}

        {/* 1 — Problem: pile of paperwork + a clock that keeps ticking */}
        <g opacity={isReached(0) ? 1 : 0.45} style={ease}>
          {[0, 1, 2].map((k) => (
            <rect key={k} x={CX[0] - 55 + k * 7} y={92 + k * 7} width={58} height={74} rx={4}
              fill={C.idleFill} stroke={stroke(0)} strokeWidth={1.3} style={ease} />
          ))}
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={CX[0] - 33} x2={CX[0] - 1 - (k % 2) * 10} y1={122 + k * 10} y2={122 + k * 10}
              stroke={C.muted} strokeWidth={2} strokeLinecap="round" />
          ))}
          <circle cx={CX[0] + 32} cy={172} r={24} fill={C.idleFill} stroke={stroke(0)} strokeWidth={2} style={ease} />
          <line x1={CX[0] + 32} y1={172} x2={CX[0] + 32} y2={157} stroke={C.text} strokeWidth={2} strokeLinecap="round">
            {isActive(0) && !reduce && (
              <animateTransform attributeName="transform" type="rotate"
                from={`0 ${CX[0] + 32} 172`} to={`360 ${CX[0] + 32} 172`} dur="1.2s" repeatCount="indefinite" />
            )}
          </line>
          <circle cx={CX[0] + 32} cy={172} r={2.5} fill={C.text} />
          <text x={CX[0] + 32} y={210} textAnchor="middle" fontFamily="JetBrains Mono, monospace"
            fontSize={11} fontWeight={700} fill={stroke(0)} style={ease}>3h+</text>
        </g>

        {/* 2 — Data -> neural network, loss curve drops */}
        {(() => {
          const x = CX[1];
          const layers = [
            { x: x - 10, ys: [105, 135, 165] },
            { x: x + 22, ys: [95, 120, 150, 175] },
            { x: x + 54, ys: [120, 150] },
          ];
          const on = isReached(1);
          return (
            <g opacity={on ? 1 : 0.45} style={ease}>
              {/* data points */}
              {Array.from({ length: 12 }).map((_, k) => (
                <rect key={k} x={x - 62 + (k % 3) * 12} y={100 + Math.floor(k / 3) * 18} width={7} height={7} rx={1.5}
                  fill={k % 4 === 0 ? stroke(1) : C.muted} style={ease}>
                  {isActive(1) && !reduce && (
                    <animate attributeName="opacity" values="1;0.3;1" dur="1.4s" begin={`${(k % 6) * 0.15}s`} repeatCount="indefinite" />
                  )}
                </rect>
              ))}
              {/* weights */}
              {layers.slice(0, 2).map((L, li) =>
                L.ys.flatMap((y1) =>
                  layers[li + 1].ys.map((y2) => (
                    <line key={`${li}-${y1}-${y2}`} x1={L.x} y1={y1} x2={layers[li + 1].x} y2={y2}
                      stroke={stroke(1)} strokeOpacity={0.35} strokeWidth={1} style={ease} />
                  ))
                )
              )}
              {layers.flatMap((L, li) =>
                L.ys.map((y, k) => (
                  <circle key={`n${li}${k}`} cx={L.x} cy={y} r={6} fill={C.idleFill} stroke={stroke(1)} strokeWidth={2} style={ease}>
                    {isActive(1) && !reduce && (
                      <animate attributeName="r" values="6;8;6" dur="0.9s" begin={`${li * 0.3 + k * 0.08}s`} repeatCount="indefinite" />
                    )}
                  </circle>
                ))
              )}
              {/* loss curve */}
              <line x1={x - 62} y1={210} x2={x + 62} y2={210} stroke={C.idle} strokeWidth={1} />
              <motion.path
                d={`M ${x - 62} 186 C ${x - 35} 206, ${x - 10} 207, ${x + 62} 208`}
                fill="none" stroke={stroke(1)} strokeWidth={2} strokeLinecap="round"
                initial={false}
                animate={{ pathLength: on ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 1.4, ease: "easeOut" }}
              />
              <text x={x + 62} y={200} textAnchor="end" fontFamily="JetBrains Mono, monospace" fontSize={9} fill={C.muted}>loss</text>
            </g>
          );
        })()}

        {/* 3 — Web app with upload */}
        {(() => {
          const x = CX[2];
          const on = isReached(2);
          return (
            <g opacity={on ? 1 : 0.45} style={ease}>
              <rect x={x - 64} y={88} width={128} height={118} rx={8} fill={C.idleFill} stroke={stroke(2)} strokeWidth={1.5} style={ease} />
              <line x1={x - 64} y1={104} x2={x + 64} y2={104} stroke={stroke(2)} strokeWidth={1} style={ease} />
              {[0, 1, 2].map((k) => <circle key={k} cx={x - 54 + k * 8} cy={96} r={2.4} fill={C.muted} />)}
              <rect x={x - 30} y={93} width={84} height={6} rx={3} fill={C.idle} />
              <rect x={x - 48} y={114} width={96} height={56} rx={6} fill="none" stroke={stroke(2)}
                strokeDasharray="4 4" strokeWidth={1.5} style={ease} />
              <g>
                {isActive(2) && !reduce && (
                  <animateTransform attributeName="transform" type="translate" values="0 6; 0 -4; 0 6" dur="1.1s" repeatCount="indefinite" />
                )}
                <path d={`M ${x} 152 L ${x} 128 M ${x - 9} 137 L ${x} 128 L ${x + 9} 137`} fill="none"
                  stroke={stroke(2)} strokeWidth={2.5} strokeLinecap="round" strokeLinejoin="round" style={ease} />
              </g>
              <text x={x} y={164} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={8.5} fill={C.muted}>drop data.zip</text>
              <rect x={x - 48} y={182} width={96} height={8} rx={4} fill={C.idle} />
              <motion.rect x={x - 48} y={182} height={8} rx={4} fill={stroke(2)}
                initial={false}
                animate={{ width: on ? 96 : 0 }}
                transition={{ duration: reduce ? 0 : 1.6, ease: "easeInOut" }} />
            </g>
          );
        })()}

        {/* 4 — Kubernetes: helm wheel, queue, replicated model pods */}
        {(() => {
          const x = CX[3];
          const on = isReached(3);
          const pods = [x - 58, x - 18, x + 22];
          return (
            <g opacity={on ? 1 : 0.45} style={ease}>
              <g>
                {(isActive(3) || (on && step === 5)) && !reduce && (
                  <animateTransform attributeName="transform" type="rotate"
                    from={`0 ${x} 92`} to={`360 ${x} 92`} dur="4s" repeatCount="indefinite" />
                )}
                <circle cx={x} cy={92} r={13} fill="none" stroke={stroke(3)} strokeWidth={2.2} style={ease} />
                {Array.from({ length: 7 }).map((_, k) => {
                  const a = (k / 7) * Math.PI * 2 - Math.PI / 2;
                  return (
                    <line key={k} x1={x + Math.cos(a) * 4} y1={92 + Math.sin(a) * 4}
                      x2={x + Math.cos(a) * 18} y2={92 + Math.sin(a) * 18}
                      stroke={stroke(3)} strokeWidth={2.2} strokeLinecap="round" style={ease} />
                  );
                })}
                <circle cx={x} cy={92} r={3.5} fill={stroke(3)} style={ease} />
              </g>
              {pods.map((px, k) => (
                <g key={k}>
                  <rect x={px} y={120} width={36} height={50} rx={6} fill={C.idleFill} stroke={stroke(3)} strokeWidth={1.5} style={ease}>
                    {on && !reduce && (
                      <animate attributeName="fill" values={`${C.idleFill};${C.amberSoft};${C.idleFill}`}
                        dur="1.2s" begin={`${k * 0.4}s`} repeatCount="indefinite" />
                    )}
                  </rect>
                  {/* tiny model glyph */}
                  <circle cx={px + 11} cy={138} r={3} fill={stroke(3)} style={ease} />
                  <circle cx={px + 25} cy={133} r={3} fill={stroke(3)} style={ease} />
                  <circle cx={px + 25} cy={145} r={3} fill={stroke(3)} style={ease} />
                  <line x1={px + 11} y1={138} x2={px + 25} y2={133} stroke={stroke(3)} strokeWidth={1} style={ease} />
                  <line x1={px + 11} y1={138} x2={px + 25} y2={145} stroke={stroke(3)} strokeWidth={1} style={ease} />
                  <text x={px + 18} y={163} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={7.5} fill={C.muted}>pod</text>
                </g>
              ))}
              {/* request queue */}
              <rect x={x - 58} y={182} width={116} height={20} rx={5} fill="none" stroke={C.idle} strokeWidth={1} />
              <text x={x} y={195.5} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={8.5} fill={C.muted}>
                queue · async inference
              </text>
              {on && !reduce &&
                pods.map((px, k) => (
                  <circle key={`r${k}`} r={3} fill={C.amber} filter="url(#glow)">
                    <animateMotion dur="1.2s" begin={`${k * 0.4}s`} repeatCount="indefinite"
                      path={`M ${x - HALF_W + 4} ${CY} L ${x - 66} 192 L ${px + 18} 192 L ${px + 18} 170`} />
                  </circle>
                ))}
            </g>
          );
        })()}

        {/* 5 — Solved */}
        {(() => {
          const x = CX[4];
          return (
            <g opacity={solved ? 1 : 0.45} style={ease}>
              <circle cx={x} cy={128} r={40} fill={solved ? C.greenSoft : "none"} stroke={stroke(4)} strokeWidth={2.5}
                filter={solved ? "url(#glow)" : undefined} style={ease} />
              <motion.path d={`M ${x - 17} 129 L ${x - 5} 141 L ${x + 19} 115`} fill="none" stroke={stroke(4)}
                strokeWidth={5} strokeLinecap="round" strokeLinejoin="round"
                initial={false}
                animate={{ pathLength: solved ? 1 : 0 }}
                transition={{ duration: reduce ? 0 : 0.6, ease: "easeOut", delay: solved ? 0.2 : 0 }} />
              <text x={x} y={196} textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize={15}
                fontWeight={700} fill={solved ? C.green : C.muted} style={ease}>&lt; 5 min</text>
            </g>
          );
        })()}
      </svg>

      {/* player controls: play/pause, scrubber, caption */}
      <div className="border-t border-border px-4 py-3">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? "Pause animation" : "Play animation"}
            className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition hover:scale-105"
          >
            {playing ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 translate-x-[1px]" />}
          </button>
          <div className="flex flex-1 gap-1.5">
            {STAGES.map((s, i) => (
              <button key={s.title} onClick={() => setStep(i)} aria-label={`Jump to ${s.title}`}
                className="group relative h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                <motion.span
                  key={`${i}-${step}-${playing}`}
                  className={`absolute inset-y-0 left-0 rounded-full ${i === 4 && solved ? "bg-success" : "bg-primary"}`}
                  initial={{ width: i < stage || step === 5 ? "100%" : "0%" }}
                  animate={{ width: i < stage || step === 5 ? "100%" : i === stage ? "100%" : "0%" }}
                  transition={{ duration: i === stage && playing && step !== 5 ? STEP_MS / 1000 : 0, ease: "linear" }}
                />
              </button>
            ))}
          </div>
          <span className="font-mono text-[11px] text-muted-foreground tabular-nums">
            0{stage + 1}/05
          </span>
        </div>
        <div className="relative mt-3 h-12 sm:h-7">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={stage}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.3 }}
              className="text-sm text-muted-foreground"
            >
              <span className={`font-mono mr-2 ${stage === 4 ? "text-success" : "text-primary"}`}>
                {STAGES[stage].title.toLowerCase()} →
              </span>
              {CAPTIONS[stage]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
