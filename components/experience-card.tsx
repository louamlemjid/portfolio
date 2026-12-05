import type { ReactNode } from "react";
import Link from "next/link";
import { ExternalLink, Github, Youtube } from "lucide-react";
import { Reveal } from "./reveal";

export interface ExperienceItem {
  company: string;
  position: string;
  location: string;
  period: string;
  projectTitle: string;
  bulletPoints: string[];
  techStack: string[];
  github?: string;
  youtube?: string;
  preview?: string;
  /** optional demo shown beside the text (video, animation…) */
  media?: ReactNode;
}

export function ExperienceCard({
  company,
  position,
  location,
  period,
  projectTitle,
  bulletPoints,
  techStack,
  github,
  youtube,
  preview,
  media,
}: ExperienceItem) {
  return (
    <li className="relative mb-6 pl-6 md:pl-10">
      <span className="absolute -left-[5px] top-6 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary ring-4 ring-primary/15" />
      <Reveal>
        <div className={`rounded-xl border border-border bg-card p-5 transition hover:border-primary/40 ${media ? "grid gap-5 lg:grid-cols-[1fr_1.15fr]" : ""}`}>
          <div>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-semibold">
              {position} <span className="text-muted-foreground font-normal">@</span>{" "}
              <span className="text-primary">{company}</span>
            </h3>
            <span className="font-mono text-xs text-muted-foreground">
              {period} · {location}
            </span>
          </div>
          <p className="mt-1 text-sm italic text-muted-foreground">{projectTitle}</p>
          <ul className="mt-3 space-y-1.5">
            {bulletPoints.map((b) => (
              <li key={b} className="flex gap-2 text-sm text-foreground/85">
                <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                {b}
              </li>
            ))}
          </ul>
          <div className="mt-4 flex flex-wrap items-center gap-2">
            {techStack.map((t) => (
              <span key={t} className="chip">{t}</span>
            ))}
            <div className="ml-auto flex gap-1">
              {github && (
                <Link href={github} target="_blank" aria-label="GitHub"
                  className="rounded-md p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground">
                  <Github className="h-4 w-4" />
                </Link>
              )}
              {youtube && (
                <Link href={youtube} target="_blank" aria-label="YouTube"
                  className="rounded-md p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground">
                  <Youtube className="h-4 w-4" />
                </Link>
              )}
              {preview && (
                <Link href={preview} target="_blank" aria-label="Live preview"
                  className="rounded-md p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground">
                  <ExternalLink className="h-4 w-4" />
                </Link>
              )}
            </div>
          </div>
          </div>
          {media && <div className="self-start">{media}</div>}
        </div>
      </Reveal>
    </li>
  );
}
