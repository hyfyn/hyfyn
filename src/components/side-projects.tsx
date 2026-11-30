import { LinkIcon } from "@/components/link-icon";
import { Section, TagList } from "@/components/section";
import { sideProjects } from "@/content/home";

export function SideProjects() {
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
