"use client";

import { Brain, Container, Database, LayoutTemplate, Rocket } from "lucide-react";
import { Reveal } from "./reveal";
import { SectionHeader } from "./section-header";

const offer = [
  {
    icon: Database,
    title: "Your data, made useful",
    text: "Images, text, audio or tables: I clean, label and prepare it, even when it starts as a messy folder.",
  },
  {
    icon: Brain,
    title: "A model that solves it",
    text: "Computer vision, NLP, LLM + RAG or classic ML, trained and evaluated against your real problem.",
  },
  {
    icon: LayoutTemplate,
    title: "An app people use",
    text: "A web interface where your team uploads data and gets answers, no notebook required.",
  },
  {
    icon: Container,
    title: "Hosted, production ready",
    text: "Dockerized, deployed on Kubernetes / OpenShift, with CI/CD, async queues and monitoring.",
  },
];

const skills: { group: string; items: string[] }[] = [
  {
    group: "Machine Learning",
    items: ["Python", "PyTorch", "scikit-learn", "pandas", "NumPy", "Computer Vision", "YOLO", "U-Net", "NLP", "LLM & RAG", "Reinforcement Learning"],
  },
  {
    group: "Production & MLOps",
    items: ["Kubernetes", "OpenShift", "Docker", "MLflow", "GitLab CI/CD", "GitHub Actions", "Redis", "REST APIs", "Linux", "Monitoring"],
  },
  {
    group: "Software & Apps",
    items: ["TypeScript", "Next.js", "React", "React Native", "Node.js", "NestJS", "Electron", "Tailwind"],
  },
  {
    group: "Data & Edge",
    items: ["SQL", "PostgreSQL", "MongoDB", "Firebase", "ChromaDB", "ESP32", "C++", "MuJoCo"],
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 border-t border-border">
      <div className="container mx-auto max-w-6xl px-4">
        <SectionHeader label="// about" title="I build the whole thing" />

        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="space-y-5 text-lg text-muted-foreground">
            <Reveal>
              <p className="text-2xl font-semibold leading-snug text-foreground">
                I can build you an AI model that solves your problem, and host it for you on the cloud,{" "}
                <span className="text-primary">production ready</span>.
              </p>
            </Reveal>
            <Reveal>
              <p>
                I&apos;m a Machine Learning Engineer finishing my Master&apos;s in Data Science &amp; Computer Vision
                (ENSI, Dec 2026). I don&apos;t stop at a notebook: I own models end to end, from raw data to a service
                running on Kubernetes that real users depend on.
              </p>
            </Reveal>
            <Reveal>
              <p>
                At <span className="text-foreground">Helmholtz-Zentrum Hereon</span> I turned a 3+ hour manual
                microstructure analysis into a tool that answers in under 5 minutes, deployed on OpenShift and now used
                at the institute. Before that I shipped IoT platforms, desktop apps, e-commerce stores and computer-vision
                models, so I know how to build software that scales <em>around</em> the AI.
              </p>
            </Reveal>
            <Reveal>
              <p className="text-base">
                Beyond code: family business, device maintenance and work abroad taught me to listen to customers and
                respect hardware limits. Arabic (native) · English C1 · French C1 · German A2.
              </p>
            </Reveal>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {offer.map(({ icon: Icon, title, text }, i) => (
              <Reveal key={title}>
                <div className="h-full rounded-xl border border-border bg-card p-5 transition hover:border-primary/50">
                  <div className="mb-3 flex items-center justify-between">
                    <Icon className="h-5 w-5 text-primary" />
                    <span className="font-mono text-[10px] text-muted-foreground">0{i + 1}</span>
                  </div>
                  <h3 className="font-semibold">{title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="mt-16">
          <Reveal>
            <h3 className="mb-6 flex items-center gap-2 font-semibold">
              <Rocket className="h-4 w-4 text-primary" /> Toolbox
            </h3>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2">
            {skills.map((s) => (
              <Reveal key={s.group}>
                <div className="rounded-xl border border-border bg-card/60 p-5">
                  <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted-foreground">{s.group}</p>
                  <div className="flex flex-wrap gap-2">
                    {s.items.map((it) => (
                      <span
                        key={it}
                        className={`chip ${it === "Kubernetes" || it === "OpenShift" ? "border-primary/50 text-primary" : ""}`}
                      >
                        {it}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
