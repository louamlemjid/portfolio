"use client";

import { ExternalLink, Github, Youtube } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Reveal } from "./reveal";

interface ProjectCardProps {
  title: string;
  description: string;
  image: string;
  techStack: string[];
  github: string;
  youtube?: string;
  preview?: string;
}

const iconLink = "rounded-md p-2 text-muted-foreground transition hover:bg-accent hover:text-foreground";

export function ProjectCard({ title, description, image, techStack, github, youtube, preview }: ProjectCardProps) {
  return (
    <Reveal>
      <div className="group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-card transition duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-xl hover:shadow-black/40">
        <div className="relative h-44 overflow-hidden border-b border-border">
          <Image src={image} alt={title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-semibold">{title}</h3>
          <p className="mt-1 mb-4 line-clamp-3 text-sm text-muted-foreground">{description}</p>
          <div className="mt-auto flex flex-wrap gap-1.5">
            {techStack.map((tech) => (
              <img key={tech} src={`/${tech}`} alt={tech.split(".")[0]} title={tech.split(".")[0]}
                className="h-7 w-7 rounded-md bg-white/90 object-contain p-0.5" />
            ))}
          </div>
          <div className="mt-4 flex items-center gap-1 border-t border-border pt-3">
            {github && (
              <Link href={github} target="_blank" aria-label="GitHub" className={iconLink}>
                <Github className="h-4 w-4" />
              </Link>
            )}
            {youtube && (
              <Link href={youtube} target="_blank" aria-label="YouTube" className={iconLink}>
                <Youtube className="h-4 w-4" />
              </Link>
            )}
            {preview && (
              <Link href={preview} target="_blank"
                className="ml-auto inline-flex items-center gap-1.5 rounded-md px-2 py-1 font-mono text-xs text-primary transition hover:bg-primary/10">
                <ExternalLink className="h-3.5 w-3.5" /> live
              </Link>
            )}
          </div>
        </div>
      </div>
    </Reveal>
  );
}
