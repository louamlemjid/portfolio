"use client";

import Link from "next/link";
import { FileText, Play } from "lucide-react";
import { Reveal } from "./reveal";

export const HEREON_DEMO = encodeURI("/Screen Recording 2026-11-03 142814 - fast.mp4");

const bullets = [
  "Built a digital twin of materials scientists' manual microstructure analysis: an ML model deployed on a Kubernetes OpenShift cluster behind an asynchronous Redis-backed flow and a web UI exposed to users.",
  "Cut an image analysis that took materials scientists 3+ hours to under 5 minutes. The tool is used at the institute and was presented to Hereon's Scientific Director.",
  "Containerized 6+ inference and web services with Docker on OpenShift, with Redis-backed async inference and MLflow tracking.",
  "Replaced a manual multi-step release with a sub-10-minute GitLab CI pipeline for the web app built with Mahish Guru.",
];

const stack = ["PyTorch", "Kubernetes", "OpenShift", "Docker", "Redis", "MLflow", "GitLab CI/CD", "Web UI"];

export function FeaturedExperience({ onPlay }: { onPlay: () => void }) {
  return (
    <Reveal>
      <article className="relative overflow-hidden rounded-2xl border border-primary/30 bg-card">
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
        <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
          {/* click-to-play video preview */}
          <button
            onClick={onPlay}
            aria-label="Play Hereon demo video"
            className="group relative block aspect-video w-full overflow-hidden bg-black lg:aspect-auto lg:h-full"
          >
            <video
              src={`${HEREON_DEMO}#t=2`}
              muted
              playsInline
              preload="metadata"
              className="h-full w-full object-cover opacity-70 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute inset-0 grid place-items-center">
              <span className="relative grid h-16 w-16 place-items-center rounded-full bg-primary text-primary-foreground shadow-xl shadow-primary/30 transition group-hover:scale-110">
                <span className="absolute inset-0 animate-ping rounded-full bg-primary/40" />
                <Play className="relative h-7 w-7 translate-x-0.5" fill="currentColor" />
              </span>
            </div>
            <div className="absolute bottom-3 left-4 flex items-center gap-2 font-mono text-xs text-white/90">
              <span className="rounded bg-black/60 px-2 py-0.5">▶ Watch demo</span>
              <span className="rounded bg-success/90 px-2 py-0.5 text-black font-semibold">in production</span>
            </div>
          </button>

          <div className="relative p-6 md:p-8">
            <p className="section-label">Latest · Jun 2026 – Nov 2026 · Germany</p>
            <h3 className="mt-2 text-2xl font-bold">
              Master&apos;s Thesis &amp; MLOps Intern
              <span className="block text-primary">Helmholtz-Zentrum Hereon</span>
            </h3>
            <p className="mt-1 text-sm italic text-muted-foreground">
              Digital twin for materials scientists: models from raw data to production
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-border bg-secondary px-3 py-2">
                <div className="font-mono text-lg font-bold">
                  3h+ <span className="text-muted-foreground">→</span> <span className="text-success">&lt;5 min</span>
                </div>
                <div className="text-[11px] text-muted-foreground">per image analysis</div>
              </div>
              <div className="rounded-lg border border-border bg-secondary px-3 py-2">
                <div className="font-mono text-lg font-bold">&lt;10 min</div>
                <div className="text-[11px] text-muted-foreground">CI/CD release</div>
              </div>
            </div>

            <ul className="mt-5 space-y-2">
              {bullets.map((b) => (
                <li key={b} className="flex gap-2 text-sm text-foreground/85">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {stack.map((t) => (
                <span key={t} className={`chip ${t === "Kubernetes" || t === "OpenShift" ? "border-primary/50 text-primary" : ""}`}>
                  {t}
                </span>
              ))}
            </div>

            <Link
              href="https://arxiv.org/abs/2610.08165"
              target="_blank"
              className="mt-5 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-primary"
            >
              <FileText className="h-4 w-4" /> Preprint: arXiv:2610.08165
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
