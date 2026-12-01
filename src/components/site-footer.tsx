import { container } from "@/components/section";
import { links, profile } from "@/content/home";

export function SiteFooter() {
  return (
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
  );
}
