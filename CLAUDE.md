# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Overview

Personal portfolio for Matt Sobieray (HyFyn), being rebuilt from scratch on the `rebuild` branch. The old Next 12 / Emotion site lives on `main` for reference only; nothing from its styling or structure carries over. `README.MD` is the GitHub profile bio, not developer docs, but it is the source of truth for work-history copy.

Goal: a simple, professional, fast site positioning Matt as a senior engineer — impact-first case studies, not screenshot galleries.

## Commands

```bash
npm run dev     # dev server on localhost:3000
npm run build   # static export to out/ (also type-checks)
npm run lint    # eslint (flat config)
```

## Architecture

- Next.js 16 App Router, React 19, TypeScript, Tailwind v4 (via `@tailwindcss/postcss` in `postcss.config.mjs`; the `@tailwindcss/turbopack` loader the scaffold shipped did not pick up CSS edits in dev). Imports use the `@/*` alias for `src/*`.
- **Fully static**: `output: "export"` in `next.config.ts`. No API routes, request-time APIs (`cookies`, `headers`, uncached `searchParams`), or default `next/image` optimization. Dynamic routes need `generateStaticParams`. `cacheComponents`/`partialPrefetching` are incompatible with export mode and must stay off.
- Default to Server Components; add `"use client"` only for genuinely interactive pieces so pages ship minimal JS.
- Design tokens are CSS variables in `src/app/globals.css` (one layered dark theme; no light mode), exposed to Tailwind via `@theme inline` as `background`, `surface`, `foreground`, `muted`, `border`, `accent`, `accent-soft`. Use these classes rather than raw palette colors.
- Page width comes from the shared `container` class string in `src/components/section.tsx`; home page copy lives in `src/content/home.ts`.
- **Case studies** (`/work/[slug]`): an entry in `selectedWork` (`src/content/home.ts`) with a `slug` supplies the header (title, company, role, period, summary, stack) and makes its home card link; the body is `src/content/work/<slug>.mdx`, dynamically imported by `src/app/work/[slug]/page.tsx` (`generateStaticParams` + `dynamicParams = false`). Start from `src/content/work/_template.mdx`. MDX element styling is global in `src/mdx-components.tsx` (required by `@next/mdx`).
- Analytics: PostHog is initialized in `src/instrumentation-client.ts`, only in production builds with `NEXT_PUBLIC_POSTHOG_KEY` set (see `.env.example`). Events go to `/ingest`, which `vercel.json` rewrites to PostHog (US) so ad blockers don't drop them; the proxy only exists on Vercel, not in `next dev` or a local `out/` server. Application links use `?ref=<company>`, which is registered as the `application` super property, captured as `application_visit`, then stripped from the URL.
- Case study copy is public: no customer names, ticket ids, internal service names, or unpublished numbers.
- Static assets in `public/` (existing project/blog images under `public/images/`, referenced as `/images/...`).
