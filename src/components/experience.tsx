import { Section, TagList } from "@/components/section";
import { experience, stack } from "@/content/home";

export function Experience() {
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
