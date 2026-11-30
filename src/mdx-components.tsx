import type { MDXComponents } from "mdx/types";
import Image, { type ImageProps } from "next/image";

// Global styles for every MDX file (case studies in src/content/work).
const components: MDXComponents = {
  h2: ({ children }) => (
    <h2 className="mt-16 mb-5 text-2xl font-semibold tracking-tight text-foreground first:mt-0 sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-10 mb-3 text-xl font-semibold tracking-tight text-foreground">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="mt-5 leading-relaxed text-muted">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-3 pl-6 text-muted marker:text-accent">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-3 pl-6 text-muted marker:text-accent">{children}</ol>
  ),
  li: ({ children }) => <li className="pl-1 leading-relaxed">{children}</li>,
  strong: ({ children }) => <strong className="font-semibold text-foreground">{children}</strong>,
  a: ({ children, href }) => (
    <a href={href} className="text-accent underline underline-offset-4 hover:no-underline">
      {children}
    </a>
  ),
  blockquote: ({ children }) => (
    <blockquote className="mt-8 rounded-2xl bg-surface px-7 py-2 ring-1 ring-border [&_p]:text-foreground">
      {children}
    </blockquote>
  ),
  code: ({ children }) => (
    <code className="rounded bg-surface px-1.5 py-0.5 font-mono text-[0.9em] text-foreground ring-1 ring-border">
      {children}
    </code>
  ),
  img: ({ alt = "", ...props }) => (
    <Image
      width={1600}
      height={900}
      sizes="(min-width: 768px) 768px, 100vw"
      className="mt-8 h-auto w-full rounded-2xl ring-1 ring-border"
      alt={alt}
      {...(props as Omit<ImageProps, "alt">)}
    />
  ),
};

export function useMDXComponents(): MDXComponents {
  return components;
}
