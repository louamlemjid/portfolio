"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden border-t border-border py-28 bg-grid">
      <div className="pointer-events-none absolute bottom-0 left-1/2 h-[400px] w-[800px] -translate-x-1/2 translate-y-1/2 rounded-full bg-primary/10 blur-[120px]" />
      <div className="relative container mx-auto max-w-3xl px-4 text-center">
        <Reveal><p className="section-label">// contact</p></Reveal>
        <Reveal>
          <h2 className="mt-3 text-4xl font-extrabold tracking-tight md:text-5xl">
            Got a problem? <span className="text-primary">Let&apos;s ship the fix.</span>
          </h2>
        </Reveal>
        <Reveal>
          <p className="mx-auto mt-5 max-w-xl text-muted-foreground">
            Tell me what&apos;s slow, manual or expensive. I&apos;ll come back with a model, an app and a deployment plan.
            Open to ML / MLOps engineering roles from December 2026.
          </p>
        </Reveal>
        <Reveal>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="mailto:louam.lemjid@ensi-uma.tn"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
              <Mail className="h-4 w-4" /> louam.lemjid@ensi-uma.tn
            </Link>
            <Link href="https://www.linkedin.com/in/louam-lemjid-466435206/" target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-5 py-3 text-sm font-semibold transition hover:border-primary/60">
              <Linkedin className="h-4 w-4" /> LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="https://github.com/louamlemjid" target="_blank"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-secondary px-5 py-3 text-sm font-semibold transition hover:border-primary/60">
              <Github className="h-4 w-4" /> GitHub <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </Reveal>
        <p className="mt-20 font-mono text-xs text-muted-foreground">
          © {new Date().getFullYear()} Louam Lemjid · Geesthacht, Germany · built &amp; deployed by me
        </p>
      </div>
    </section>
  );
}
