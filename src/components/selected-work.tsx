import Link from "next/link";
import { Section, TagList } from "@/components/section";
import { selectedWork } from "@/content/home";

export function SelectedWork() {
  return (
    <Section id="work" eyebrow="Selected work" title="Shipped work and the impact behind it">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {selectedWork.map((item) => (
          <li
            key={item.title}
            className={`relative flex flex-col rounded-2xl bg-surface p-7 ring-1 ring-border ${
              item.slug ? "transition hover:-translate-y-0.5 hover:ring-accent/40" : ""
            }`}
          >
            <p className="text-sm font-medium text-accent">{item.company}</p>
            <h3 className="mt-2 text-xl font-semibold tracking-tight">
              {item.slug ? (
                // The ::after overlay makes the whole card clickable.
                <Link href={`/work/${item.slug}`} className="after:absolute after:inset-0">
                  {item.title}
                </Link>
              ) : (
                item.title
              )}
            </h3>
            <p className="mt-1 text-sm text-muted">{item.role}</p>
            <p className="mt-4 mb-6 flex-1 text-base leading-relaxed">{item.outcome}</p>
            <TagList tags={item.tech} />
            {item.slug && (
              <p className="mt-6 text-sm font-medium text-accent">Read case study →</p>
            )}
          </li>
        ))}
      </ul>
    </Section>
  );
}
