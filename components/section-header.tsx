import { Reveal } from "./reveal";

export function SectionHeader({ label, title, subtitle }: { label: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-12">
      <Reveal>
        <p className="section-label mb-3">{label}</p>
      </Reveal>
      <Reveal>
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
          {title}
          <span className="text-primary">.</span>
        </h2>
      </Reveal>
      {subtitle && (
        <Reveal>
          <p className="mt-3 max-w-2xl text-muted-foreground">{subtitle}</p>
        </Reveal>
      )}
    </div>
  );
}
