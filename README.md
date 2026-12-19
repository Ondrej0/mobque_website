# MoBQue Website

The MoBQue website, built with Next.js. The approved Fire & Focus identity is in place as a component and SEO foundation; final page content and structure remain undecided.

## Stack

- Next.js 16 with the App Router
- React 19 and TypeScript
- Tailwind CSS 4
- ESLint 9 with `eslint-config-next`

## Prerequisites

- Node.js compatible with the installed Next.js version
- npm (a `package-lock.json` is included)

## Install and run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Quality and production commands

```bash
# Lint
npm run lint

# Type-check (no dedicated package script is currently defined)
npx tsc --noEmit

# Focused SEO helper tests
npm run test:seo

# Create a production build
npm run build

# Serve a production build
npm run start
```

## Project structure

```text
src/app/             App Router routes, root layout, homepage, and global styles
src/components/layout/  Shared site header and footer
src/components/ui/   Reusable UI primitives
src/components/sections/  Composable section patterns
src/components/seo/  Safe JSON-LD rendering
src/lib/seo/         Site configuration, URLs, metadata, schema builders
public/              Static assets
docs/design-references/  Supplied visual reference material
tests/               Focused SEO helper tests
DESIGN_SYSTEM.md     Approved Fire & Focus visual design reference
AGENTS.md            Development and coding guidelines
next.config.ts       Next.js configuration
eslint.config.mjs    ESLint configuration
tsconfig.json        TypeScript configuration
```

## Environment variables

Vercel production builds use `VERCEL_PROJECT_PRODUCTION_URL` automatically, including the project's stable `vercel.app` address. Set `SITE_URL` to override it or configure another host (for example, `https://example.com`, with no path). Vercel previews stay blocked. Add approved pages to `siteConfig.indexablePaths` in `src/lib/seo/config.ts`.

Without a confirmed origin and approved paths, pages stay `noindex`, the sitemap is empty, and robots disallows crawling. Do not add business address, service area, contact details, ratings, or service schema until verified.

The homepage currently uses provisional editorial copy and neutral photography placeholders. Replace those values with confirmed business content and photography before enabling indexing.

## Adding a page

Build its approved visible content with the primitives in `src/components/ui/` and section patterns in `src/components/sections/`. `ActionLink` is for navigation, `EditorialImage` requires alt text, and `SectionHeading` lets the semantic heading level differ from the visual style.

Put the title and description in a shared page content object. Call `createPageMetadata` from `src/lib/seo/metadata.ts` in the page's metadata export. When the route is approved for indexing, register its path in `src/lib/seo/config.ts`; this drives canonical URLs, sitemap entries and robots behaviour together. Use `webPageNode` and, if visible breadcrumbs exist, `breadcrumbNode` through `schemaGraph` and `JsonLd`. Match schema to visible content and reuse the same breadcrumb array in `Breadcrumbs`. The root layout emits a single `WebSite` node when indexing is enabled.

## Project references

- [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) is the central reference for the approved visual design system.
- [docs/design-references/02 — Fire & Focus.png](docs/design-references/02%20%E2%80%94%20Fire%20%26%20Focus.png) is the supplied visual reference for composition and aesthetic review.
- [AGENTS.md](AGENTS.md) defines development and coding conventions for this project.
