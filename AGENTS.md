<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# MoBQue development guidelines

## Business content

- Refer to [docs/BUSINESS_DETAILS.md](docs/BUSINESS_DETAILS.md) for business information supplied for the website. Use it as the factual source when drafting content without assuming page structures or additional claims.

## Design consistency

- Consult [DESIGN_SYSTEM.md](DESIGN_SYSTEM.md) before changing UI components, layouts, or visual styles; it is the approved visual-identity source of truth.
- Centralise design tokens, colours, typography, and reusable styling values. Prefer semantic tokens over repeatedly hardcoded values.
- Preserve the Fire & Focus aesthetic and do not introduce conflicting styles.
- Respect the document's evidence labels: distinguish confirmed properties from measured and inferred values. Figma measurements are not automatically fixed CSS requirements.

## Architecture and code quality

- Follow current Next.js App Router and TypeScript guidance. Use Server Components by default; add Client Components only when necessary.
- Build reusable, composable components; reuse existing ones where appropriate and keep the folder structure logical.
- Separate content, presentation, and application logic where practical. Apply DRY, SOLID, and separation of concerns without premature abstractions, overengineering, or unnecessary dependencies.
- Use descriptive names and appropriate TypeScript types.

## Styling and responsiveness

- Use Tailwind CSS with centralised theme variables and semantic design tokens.
- Ensure responsive mobile, tablet, and desktop behaviour. Make responsive decisions independently where the design specification does not define them, while retaining the approved identity.
- Section labels are descriptive only; do not reintroduce numerical prefixes or slash separators (for example, use `Catering services`, not `01 / Catering services`).

## Motion

- Reuse `src/components/ui/Reveal.tsx` for restrained one-shot scroll reveals instead of creating page-specific animation systems.
- Keep motion to subtle fade-and-rise transitions with centralised timing and distance tokens in `src/app/globals.css`; use light stagger delays only for related groups.
- Preserve content visibility without JavaScript, respect `prefers-reduced-motion`, and avoid parallax, scroll hijacking, bouncing, excessive scaling or repeated motion.

## Accessibility

- Use semantic HTML, appropriate heading levels, accessible labels, meaningful alternative text, and sufficient colour contrast.
- Support keyboard navigation and visible focus states using accessible interaction patterns.

## SEO and performance

- Prioritise technical SEO, performance, and Core Web Vitals.
- Write headings that make sense when read on their own. Name the page topic in the H1, the section in each H2 and specific items in H3s. Prefer natural, specific wording over generic labels or repeated keywords.
- Use optional eyebrows for personality, context or a short story. Keep useful detail in the heading when it helps readers. Review the heading outline without eyebrows and check line breaks at narrow widths.
- Preserve the approved homepage hero and its H1 “Great food. Reliable service.” unless explicitly asked to change them.
- Prefer static generation or server rendering when appropriate; follow Next.js metadata guidance and use Next.js image and font optimisation where suitable.
- Minimise unnecessary client-side JavaScript.

## Validation and scope

- Run relevant linting, type-checking, and build checks after implementation; fix issues introduced by the change. Do not claim checks passed unless they were run.
- Communicate significant assumptions, technical decisions, and unresolved issues.
- The visual identity is approved, but content, page structures, component requirements, and functionality remain undecided. Do not assume or implement unconfirmed requirements; proceed incrementally under user direction.

## Components and page workflow

- Review `src/components/ui/` and `src/components/sections/` before building a page or section. Reuse or extend the primitives there; add a new component only for a real repeated pattern. Their props contain presentation choices, not business content.
- Read `DESIGN_SYSTEM.md` before changing these components. Keep visual heading style separate from semantic heading level; provide meaningful image alt text and visible link text.
- For each new indexable page, define approved visible content first. Use `createPageMetadata` from `src/lib/seo/metadata.ts` for its unique title, description, canonical and social tags. Add its path to `siteConfig.indexablePaths` in `src/lib/seo/config.ts` only when the page and production `SITE_URL` are confirmed.
- The root layout emits `websiteNode` once when indexing is enabled. For an approved page, compose `webPageNode` and, if visible breadcrumbs exist, `breadcrumbNode` from `src/lib/seo/structured-data.ts`; render one page graph through `JsonLd` in `src/components/seo/JsonLd.tsx`. Use the same breadcrumb data for `Breadcrumbs` and its schema. Never invent business, service, review or location data.
- Check page indexing, sitemap and robots output together. Keep canonical and schema URLs aligned, images optimised, headings logical, links crawlable, and page content server rendered where possible. No SEO step is optional for an indexable page.

## Fire & Focus visual review

- Consult `DESIGN_SYSTEM.md` and the supplied `docs/design-references/02 — Fire & Focus.png` reference when creating or modifying visual layouts. The image is a visual reference for composition and aesthetic, not a source of mandatory page content or structure.
- Visual consistency includes composition, proportions, content widths, spacing, typography scale, image size and crop, density, alignment, surfaces, rules and footer/navigation rhythm, as well as colours and fonts.
- Correct visual problems at the shared component level. Avoid solving a reusable component problem with repeated page-specific overrides.
- New components should look native to the Fire & Focus identity: editorial, image-led, flat, square-edged and restrained. Use neutral placeholders when photography is unavailable; do not invent decorative branded graphics.
- Deeesign is an engineering reference only. Its visual language, spacing conventions, proportions, branding and styling must not influence MoBQue.
- Check significant visual changes against both design references and at desktop, tablet and mobile widths when tooling is available. Record missing assets or inspection limitations rather than claiming visual validation.
