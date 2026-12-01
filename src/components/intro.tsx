import Image from "next/image";
import { container } from "@/components/section";
import { highlights, links, profile } from "@/content/home";

export function Intro() {
  return (
    <section className="border-b border-border/70 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,var(--accent-soft),transparent)]">
      <div className={`${container} grid gap-12 py-16 sm:py-24 lg:grid-cols-[1.5fr_1fr] lg:items-center`}>
        <div>
          <div className="flex items-center gap-4">
            <Image
              src={profile.avatar}
              alt={`Portrait of ${profile.name}`}
              width={64}
              height={64}
              priority
              className="rounded-full ring-4 ring-surface"
            />
            <p className="text-base text-muted">
              <span className="font-medium text-foreground">Hi, I&apos;m Matt.</span>
              <br />
              {profile.title} · {profile.location}
            </p>
          </div>
          <h1 className="mt-8 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
            I build products and the <span className="text-accent">agents</span>{" "}
            that ship them faster.
          </h1>
          <p className="mt-6 max-w-xl text-xl leading-relaxed text-muted text-pretty">
            {profile.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-base">
            <a
              href="#work"
              className="rounded-full bg-accent px-6 py-3 font-medium text-background transition-opacity hover:opacity-90"
            >
              See my work
            </a>
            <a
              href={links.linkedin}
              className="rounded-full bg-surface px-6 py-3 font-medium ring-1 ring-border transition hover:ring-foreground"
            >
              LinkedIn
            </a>
          </div>
        </div>
        <dl className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl bg-surface p-6 ring-1 ring-border"
            >
              <dt className="text-base text-muted">{item.label}</dt>
              <dd className="mt-1 text-3xl font-semibold tracking-tight">{item.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
