# Fearless Dev Trial

## Setup Instructions

This project uses a Nuxt 3 starter kit with ESLint and TypeScript based on my architecture standard. Prerequisite: Node LTS installed.

```
npm install
npm run dev
```

A working version is also deployed to Vercel: [softonix.org](https://softonix.org)

## Exploration of Prismic and Design System

After analyzing the tech requirements, I explored the Prismic `case_study` type by querying it in Postman to understand the schema. The query chain I used:

1. **GET** `https://fearless-dev.cdn.prismic.io/api/v2` — API root. Returns the current `ref` (content version) in `refs[0].ref` and the search endpoint in `forms.everything.action`.
2. **GET** `...documents/search?ref={REF}&q=[[at(document.type,"case_study")]]` — lists all case study documents using Prismic REST API v2 predicate syntax.
3. **GET** `...?ref={REF}&q=[[at(my.case_study.uid,"cms-fhir-implementation")]]` — fetches a single document by UID.

I explored the content model across all 24 documents. Rather than picking a single case study, I built a dynamic `[uid].vue` route that renders any case study from the repository. This lets me verify that the implementation handles all content variations — documents with different slice combinations, missing fields, and varying content density. I also added a `/case-studies/` listing page that fetches all documents, making it easy to navigate between them and confirm each one renders correctly.

For design direction, I received information that I should be creative and work without design references. I drew inspiration from two sources:

1. The technical task HTML itself — built with all the design tokens, dark theme, and typography specs.
2. The live http://fearless.tech/ site — to see how the brand system is applied in practice.

From there I worked through wireframes to establish the visual hierarchy, then built out the Nuxt setup, Prismic client, design tokens, SliceZone component and 3 slices: `approach`, `outcomes`, `quote_block`.

## CMS Schema Observations

While exploring the Prismic content model, I noticed several things worth flagging:

- **`card_title` always empty** — Every approach card has a `card_title` field but it's an empty string across all 24 documents. I conditionally render it with `v-if` so it doesn't affect the UI.
- **`card_icon` always null** — Same pattern. The field exists but is never populated.
- **Duplicate stat structure** — There's both a `hero_stats` array (always empty/null values) and separate `stat_value`/`stat_label` string fields. Only the flat string fields are populated. I use the flat fields.
- **Empty metadata fields** — `agency`, `contract_info`, `naics_codes`, `trust_level`, `contract_vehicles`, `timeline`, `parent_agency`, `team_size` — defined in the schema but never populated. Excluded from the UI.
- **`capabilities`, `divisions`, `partners`** — Arrays that exist in the schema but contain only null values. Not rendered.
- **Content varies significantly** — Not all case studies have the same slices. Some have `approach` + `outcomes`, others `approach` + `quote_block`, some have all three. 8 out of 24 have no `stat_value`. The `SliceZone` pattern handles this gracefully by rendering whatever slices the API returns.
- **Pagination on list endpoint** — The API defaults to `pageSize: 20` but there are 24 case studies. Using Prismic's `getAllByType()` handles pagination automatically so no documents are missed.

## Technical Decisions

1. **SSR with `useAsyncData`** — I chose `useAsyncData` over `useFetch` because Prismic client methods aren't plain URL fetches — they require the client instance to resolve refs and build queries. `useAsyncData` wraps the client call and runs it server-side, ensuring content is in the HTML on first load.
2. **Text colors on dark/light sections** — The brief defines 9 color tokens with usage hints but does not explicitly define body text colors. I used `white` for primary text on dark sections and `--color-purple-wash` for secondary/muted text. For light sections, `--color-purple-deep` for primary and `--color-purple-dark` for muted — these are the darkest tokens available and provide strong contrast on `--color-off-white`.
3. **SliceZone and manual types** — Since we only have read access to the Prismic repository, Slice Machine was not used. Slice types are manually typed in `app/types/prismic.d.ts` based on actual API responses. Slice components use Prismic's `defineSliceZoneComponents()` with a flat mapping — adding a new slice type is one line in the map plus one component file.
4. **Subtitle typography** — The brief does not define a subtitle specimen. Font size, weight, and line-height are not specified — I used body copy values as the base and increased the hero subtitle to 1.125rem for visual hierarchy.
5. **Error boundary** — Invalid UIDs trigger `createError({ statusCode: 404 })` which Nuxt routes to a custom `error.vue` with a clear message and a path back to the listing page.
6. **Page-scoped component auto-imports** — I configured Nuxt's auto-import to scan `app/pages/**/components/` directories so page-specific components like `CaseStudyHero.vue` live alongside their page and are auto-resolved in templates. The tradeoff is they're invisible outside their page context. Config is in `.config/auto-imports/components.ts`.
7. **Light approach section** — The style guide's card spec uses `rgba(255,255,255,0.03)` backgrounds designed for dark sections. Adapting cards for the light `--off-white` context required white card backgrounds and darker text colors not explicitly defined in the brief.
8. **`.config/` directory pattern** — All Nuxt configuration (ESLint rules, page settings, TypeScript config, auto-import definitions) is split into separate files under `.config/` and re-exported via a barrel `index.ts`. This keeps `nuxt.config.ts` clean and focused on high-level wiring while individual config concerns remain isolated and easy to locate. Each config file is a single responsibility — adding a new concern is a new file, not a longer `nuxt.config.ts`.

## Accessibility

- **Skip link** — A "Skip to main content" link is the first focusable element, hidden until focused. It jumps past navigation to `#main-content` on the case study page.
- **Focus-visible styles** — All interactive elements show a 2px `--color-orange` outline on keyboard focus (`:focus-visible`), with no outline on mouse click.
- **Semantic HTML** — Sections use `<section>` with `aria-label`, stats use `role="list"`/`role="listitem"`, quotes use `<blockquote>` with `<cite>`.
- **Screen reader support** — Stat values are `aria-hidden="true"` with a `sr-only` span providing full context ("46,749 — Businesses formed"). Decorative elements are `aria-hidden`.
- **WCAG 2.1 AA contrast** — All text/background combinations verified:
  - `white` on `--purple-deep`: 17.98:1
  - `--purple-wash` on `--purple-deep`: 11.87:1
  - `--purple-deep` on `--off-white`: 17.98:1
  - `--purple-dark` on `--off-white`: 12.34:1
  - `--orange` on `--purple-deep`: 5.68:1
- **`rem` font sizes** — All text sizes use `rem` to respect user font size preferences (WCAG 1.4.4 Resize Text). Spacing remains in `px` since WCAG does not strictly require scalable spacing.
- **Verification** — Contrast ratios calculated programmatically. Keyboard navigation tested manually. `axe-core` run via Playwright MCP to catch automated accessibility violations.

## What I'd Improve With More Time

- **Responsive polish** — Tablet-specific layouts for the hero stats bar and outcomes grid.
- **Animations** — Subtle entrance animations for cards and stats on scroll.
- **Image optimization** — Blur-up placeholder loading (LQIP) for hero images.
- **Prismic previews** — Integrate Prismic's preview feature for content editors.
- **Generated types** — Replace manual `prismic.d.ts` with auto-generated types to catch schema drift.
- **Testing** — Component tests with Vitest and E2E tests with Playwright covering slice rendering, 404 handling, and accessibility.
- **Dark/light section abstraction** — A section-level color scheme using CSS custom property overrides would reduce per-slice color repetition.

## AI Usage

I used Claude Code as my primary AI assistant. I chose it over inline autocomplete tools (like Copilot) because its agent mode handles multi-file reasoning, can run commands, and provides review-style feedback — which suited a greenfield build better than line-by-line suggestions.

Specifically, I used it for:

1. **API exploration** — Querying the Prismic API and analyzing the content model across all 24 documents to understand field population patterns.
2. **Boilerplate and layout** — Generating initial component structure, design token setup, and slice scaffolding.
3. **Accessibility validation** — Running `axe-core` via Playwright MCP to automatically check WCAG compliance, and calculating contrast ratios programmatically.
4. **Code review** — Checking for logic errors, type mismatches, missing error handling, and security issues.
5. **Requirements verification** — Validating that the final result matches all 7 technical requirements from the brief.