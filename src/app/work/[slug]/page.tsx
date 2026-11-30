import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TagList, container } from "@/components/section";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { caseStudies } from "@/content/home";

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);
  if (!study) return {};
  return {
    title: `${study.title} · ${study.company}`,
    description: study.outcome,
  };
}

export default async function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const study = caseStudies[index];
  const next = caseStudies[(index + 1) % caseStudies.length];
  const { default: Body } = await import(`@/content/work/${slug}.mdx`);

  return (
    <>
      <SiteHeader />
      <main className="flex-1 text-lg">
        <header className="border-b border-border/70 bg-[radial-gradient(ellipse_70%_60%_at_15%_0%,var(--accent-soft),transparent)]">
          <div className={`${container} py-16 sm:py-24`}>
            <Link
              href="/#work"
              className="text-base text-muted transition-colors hover:text-foreground"
            >
              ← All work
            </Link>
            <p className="mt-10 font-mono text-sm font-medium uppercase tracking-widest text-accent">
              {study.company}
            </p>
            <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
              {study.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-muted text-pretty">
              {study.outcome}
            </p>
            <dl className="mt-12 grid gap-6 rounded-2xl bg-surface p-7 ring-1 ring-border sm:grid-cols-[auto_auto_1fr] sm:gap-12">
              <div>
                <dt className="text-sm text-muted">Role</dt>
                <dd className="mt-1 font-medium">{study.role}</dd>
              </div>
              {study.period && (
                <div>
                  <dt className="text-sm text-muted">When</dt>
                  <dd className="mt-1 font-medium">{study.period}</dd>
                </div>
              )}
              <div>
                <dt className="mb-2 text-sm text-muted">Stack</dt>
                <dd>
                  <TagList tags={study.tech} />
                </dd>
              </div>
            </dl>
          </div>
        </header>

        <article className={`${container} py-16 sm:py-20`}>
          <div className="max-w-3xl">
            <Body />
          </div>
        </article>

        {next.slug !== slug && (
          <nav aria-label="Next case study" className={`${container} pb-24`}>
            <Link
              href={`/work/${next.slug}`}
              className="group block rounded-2xl bg-surface p-8 ring-1 ring-border transition hover:ring-accent/40"
            >
              <p className="text-sm text-muted">Next case study</p>
              <p className="mt-2 text-2xl font-semibold tracking-tight">
                {next.title}{" "}
                <span className="inline-block text-accent transition-transform group-hover:translate-x-1">
                  →
                </span>
              </p>
              <p className="mt-1 text-base text-muted">{next.company}</p>
            </Link>
          </nav>
        )}
      </main>
      <SiteFooter />
    </>
  );
}
