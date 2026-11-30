import Image from "next/image";
import { Section, TagList, container } from "@/components/section";
import { SiteHeader } from "@/components/site-header";
import {
  experience,
  highlights,
  links,
  profile,
  selectedWork,
  sideProjects,
  stack,
} from "@/content/home";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 text-lg">
        <Intro />
        <SelectedWork />
        <Experience />
        <SideProjects />
        <Contact />
      </main>
      <footer className="border-t border-border">
        <div className={`${container} flex flex-wrap justify-between gap-4 py-8 text-sm text-muted`}>
          <p>
            © {new Date().getFullYear()} {profile.name} · HyFyn
          </p>
          <p>
            <a href={links.github} className="hover:text-foreground">
              GitHub
            </a>
            {" · "}
            <a href={links.linkedin} className="hover:text-foreground">
              LinkedIn
            </a>
          </p>
        </div>
      </footer>
    </>
  );
}

function Intro() {
  return (
    <section className="border-b border-border/70 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,var(--accent-soft),transparent)]">
      <div className={`${container} grid gap-14 py-20 sm:py-28 lg:grid-cols-[1.5fr_1fr] lg:items-center`}>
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
              {profile.title}
              <br />
              {profile.location}
            </p>
          </div>
          <h1 className="mt-10 text-5xl font-semibold tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Hi, I&apos;m Matt. I build products people{" "}
            <span className="text-accent">rely on.</span>
          </h1>
          <div className="mt-8 max-w-2xl space-y-4 text-xl leading-relaxed text-muted text-pretty">
            <p>{profile.intro}</p>
            <p>{profile.approach}</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3 text-base">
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
            <a
              href={links.github}
              className="rounded-full bg-surface px-6 py-3 font-medium ring-1 ring-border transition hover:ring-foreground"
            >
              GitHub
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

function SelectedWork() {
  return (
    <Section id="work" eyebrow="Selected work" title="Shipped work and the impact behind it">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {selectedWork.map((item) => (
          <li
            key={item.title}
            className="flex flex-col rounded-2xl bg-surface p-7 ring-1 ring-border transition hover:-translate-y-0.5 hover:ring-accent/40"
          >
            <p className="text-sm font-medium text-accent">{item.company}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">{item.title}</h3>
            <p className="mt-1 text-sm text-muted">{item.role}</p>
            <p className="mt-4 mb-6 flex-1 text-base leading-relaxed">{item.outcome}</p>
            <TagList tags={item.tech} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Experience() {
  return (
    <div className="border-y border-border/70 bg-surface">
      <Section id="experience" eyebrow="Experience" title="Over a decade building for the web">
        <div className="grid gap-16 lg:grid-cols-[2fr_1fr]">
          <ol className="divide-y divide-border">
            {experience.map((job) => (
              <li key={job.company} className="grid gap-2 py-7 first:pt-0 sm:grid-cols-[14rem_1fr] sm:gap-8">
                <div>
                  <h3 className="text-xl font-semibold">
                    {job.url ? (
                      <a href={job.url} className="transition-colors hover:text-accent">
                        {job.company}
                      </a>
                    ) : (
                      job.company
                    )}
                  </h3>
                  {(job.period || job.current) && (
                    <p className="mt-1 text-base text-muted">
                      {job.current && !job.period ? (
                        <span className="inline-flex items-center gap-2">
                          <span className="size-2 rounded-full bg-emerald-500" />
                          Current
                        </span>
                      ) : (
                        job.period
                      )}
                    </p>
                  )}
                </div>
                <div>
                  <p className="font-medium">{job.role}</p>
                  <p className="mt-1 leading-relaxed text-muted">{job.summary}</p>
                </div>
              </li>
            ))}
          </ol>
          <aside className="h-fit rounded-2xl bg-background p-7 ring-1 ring-border lg:sticky lg:top-24">
            <h3 className="text-lg font-semibold">What I like to work with</h3>
            <div className="mt-5">
              <TagList tags={stack} />
            </div>
          </aside>
        </div>
      </Section>
    </div>
  );
}

function SideProjects() {
  return (
    <Section id="projects" eyebrow="Side projects" title="Things I build on my own time">
      <ul className="grid gap-6 md:grid-cols-2">
        {sideProjects.map((project) => (
          <li
            key={project.name}
            className="flex flex-col rounded-2xl bg-surface p-8 ring-1 ring-border"
          >
            <h3 className="text-2xl font-semibold tracking-tight">
              {project.url ? (
                <a
                  href={project.url}
                  className="inline-flex items-center gap-2 transition-colors hover:text-accent"
                >
                  {project.name}
                  <LinkIcon />
                </a>
              ) : (
                project.name
              )}
            </h3>
            <p className="mt-3 mb-6 flex-1 leading-relaxed text-muted">{project.summary}</p>
            <TagList tags={project.tech} />
          </li>
        ))}
      </ul>
    </Section>
  );
}

function LinkIcon() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-5 text-muted"
    >
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
    </svg>
  );
}

function Contact() {
  return (
    <section id="contact" className="scroll-mt-20 pb-24">
      <div className={container}>
        <div className="rounded-3xl bg-accent-soft px-8 py-14 text-center ring-1 ring-accent/15 sm:px-16 sm:py-20">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Want to talk shop or work together?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-muted">
            The best way to reach me is on LinkedIn.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-base">
            <a
              href={links.linkedin}
              className="rounded-full bg-accent px-6 py-3 font-medium text-background transition-opacity hover:opacity-90"
            >
              Message me on LinkedIn
            </a>
            <a
              href={links.github}
              className="rounded-full bg-surface px-6 py-3 font-medium ring-1 ring-border transition hover:ring-foreground"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
