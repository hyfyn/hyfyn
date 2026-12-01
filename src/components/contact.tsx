import { container } from "@/components/section";
import { links } from "@/content/home";

export function Contact() {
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
