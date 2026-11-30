import Link from "next/link";
import { container } from "@/components/section";
import { profile } from "@/content/home";

const nav = [
  { href: "/#work", label: "Work" },
  { href: "/#experience", label: "Experience" },
  { href: "/#projects", label: "Projects" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-border/70 bg-background/85 backdrop-blur">
      <div className={`${container} flex h-16 items-center justify-between`}>
        <Link href="/" className="text-lg font-semibold tracking-tight">
          {profile.name}
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-8 text-base">
          <ul className="flex gap-8 text-muted max-sm:hidden">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="transition-colors hover:text-foreground">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <Link
            href="/#contact"
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-accent"
          >
            Contact
          </Link>
        </nav>
      </div>
    </header>
  );
}
