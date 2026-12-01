import type { ReactNode } from "react";

export const container = "mx-auto w-full max-w-6xl px-6 lg:px-10";

export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20 py-20 sm:py-24">
      <div className={container}>
        <p className="font-mono text-sm font-medium uppercase tracking-widest text-accent">
          {eyebrow}
        </p>
        <h2 className="mt-3 mb-12 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}

export function TagList({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full bg-background px-3 py-1 font-mono text-xs text-muted ring-1 ring-border"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
