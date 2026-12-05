import React from "react";
import { Link } from "react-scroll";
import { ArrowRight, PlayCircle } from "lucide-react";
import { PipelineAnimation } from "./pipeline-animation";

const stats = [
  { value: "3h → <5 min", label: "analysis time cut at Hereon" },
  { value: "6+", label: "services containerized on Kubernetes" },
  { value: "7", label: "industry roles across ML, MLOps & full stack" },
];

export function Welcome() {
  return (
    <section id="home" className="relative min-h-screen overflow-hidden bg-grid">
      {/* ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-background" />

      <div className="relative container mx-auto max-w-6xl px-4 pt-20 pb-16 md:pt-28">
        <div className="max-w-3xl animate-fade-up">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/80 px-3 py-1 font-mono text-[11px] text-muted-foreground">
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            ML Engineer · MLOps · Computer Vision · Kubernetes
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl leading-[1.05]">
            Hey, I&apos;m Louam.
            <br />
            <span className="bg-gradient-to-r from-primary via-amber-300 to-orange-500 bg-clip-text text-transparent">
              I build AI that ships.
            </span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            From raw data to a trained model, wrapped in a web app your users can actually use,
            deployed on Kubernetes and ready for production traffic. One engineer, the whole stack.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="contact" smooth duration={1500} offset={30}>
              <button className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-base font-semibold text-primary-foreground shadow-lg shadow-primary/20 transition hover:brightness-110">
                Let me solve your problem with AI <ArrowRight className="h-4 w-4" />
              </button>
            </Link>
            <Link to="experiences" smooth duration={1200} offset={-20}>
              <button className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-6 py-3 text-base font-semibold transition hover:border-primary/60">
                <PlayCircle className="h-4 w-4 text-primary" /> Watch demo
              </button>
            </Link>
          </div>
        </div>

        <div className="mt-12 animate-fade-up [animation-delay:200ms]">
          <PipelineAnimation />
        </div>

        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3 animate-fade-in [animation-delay:400ms]">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card/60 px-4 py-3">
              <div className="font-mono text-xl font-bold text-foreground">{s.value}</div>
              <div className="text-xs text-muted-foreground">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
