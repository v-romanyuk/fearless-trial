# Fearles Dev Trial

## Setup instructions

This project uses default Nuxt3 started kit + eslint and typescript based on my architecture standard. Prerequisition for run is to have installed Node LTS on your machine.

To start the project, open the folder and run:

```
npm install
npm run dev
```

For your convinience, working version also deployed to Vercel and available via link: [softonix.org](https://softonix.org)

## Exploration of Prismic and Design System

After analysis of the tech requirements document and asking first batch of questions at Upwork, I focused my attention on the exploration of Prismic `case_study` type and query it in Postman to see type schema. The query chain I used:

1. **GET** `https://fearless-dev.cdn.prismic.io/api/v2` — API root. Returns the current `ref` (content version) in `refs[0].ref` and the search endpoint in `forms.everything.action`. Requires `Accept: application/json` header.
2. **GET** `https://fearless-dev.cdn.prismic.io/api/v2/documents/search?ref={REF}&q=[[at(document.type,"case_study")]]` — lists all case study documents. Uses standard Prismic REST API v2 predicate syntax where `at()` means "equals".
3. **GET** `...?ref={REF}&q=[[at(my.case_study.uid,"cms-fhir-implementation")]]` — fetches a single document by UID.

I quickly found the response type and then asked Claude Code to find for me the most rich content item, so I can build against it - page that has a lot of different `slices` so I can showcase a lot of things on that page. I found that slug `cms-fhir-implementation` was a great fit for me, it even had slice type: `quote_block`.

I received information at Upwork that during test task I should be creative and work without design references so I used 2 things for inspiration:

1. Technical Task HTML - it was build using all design tokens, dark theme, typography so I thought it make sense to use inspiration from it.
2. I visited http://fearless.tech/ to check existing live pages, solutions and industries and how it play around right now. 

After gaining these inspirations and recalled previous experience - I started to play around with design in my head and Wireframes to get understanding of what I want. Need to admit - I am not designer but still as Frontend Engineer I have to show my creativity but still it was the most challening part of the project, create designs based on data schema only. Then started setup of Nuxt, Prismic client, Design tokens, SliceZone compoenent and 3 Slices: `approach`, `outcomes`, `quote_block`.

## CMS Schema Observations

While exploring the Prismic content model, I noticed several things worth flagging:

- **`card_title` always empty** — Every approach card has a `card_title` field but it's an empty string across all 24 documents. The field exists in the schema but is never populated. I conditionally render it with `v-if` so it doesn't affect the UI.
- **`card_icon` always null** — Same pattern. Every approach card has a `card_icon` field that is always null.
- **Duplicate stat structure** — There's both a `hero_stats` array (always empty/null values) and separate `stat_value`/`stat_label` string fields. Only the flat string fields are populated. I use the flat fields.
- **Empty metadata fields** — `agency`, `contract_info`, `naics_codes`, `trust_level`, `contract_vehicles`, `timeline`, `parent_agency`, `team_size` — the schema defines them but no content is populated across any document. I excluded them from the UI.
- **`capabilities`, `divisions`, `partners`** — Arrays that exist in the schema but contain only null values. Not rendered.
- **Content varies significantly** — Not all case studies have the same slices. Some have `approach` + `outcomes`, others `approach` + `quote_block`, some have all three. 8 out of 24 have no `stat_value`. The `SliceZone` pattern handles this gracefully by rendering whatever slices the API returns.
- **Pagination on list endpoint** — The API defaults to `pageSize: 20` but there are 24 case studies. Using Prismic's `getAllByType()` method handles pagination automatically so no documents are missed.

## Technical Decisions & Highlights

1. **WCAG contrast ratios** — The requirement states `WCAG 2.1 AA` which means minimum 4.5:1 for regular text and 3:1 for large text. I verified all text/background combinations meet these thresholds.
2. **`rem` for font sizes** — All font sizes use `rem` instead of `px` to respect user browser font size preferences. This ensures text scales properly when users increase their default font size (WCAG 1.4.4 Resize Text). Spacing remains in `px` since WCAG does not strictly require scalable spacing.
3. **Text colors on dark/light sections** — The brief defines 9 color tokens with usage hints but does not explicitly define body text colors. I used `white` for primary text on dark sections and `--color-purple-wash` (described as "Subtle tint") for secondary/muted text. For light sections, `--color-purple-deep` for primary text and `--color-purple-dark` for muted text — these are the darkest tokens available and provide strong contrast on `--color-off-white`.
4. **No Slice Machine** — Since we only have read access to the Prismic repository (not write access to manage the content model), Slice Machine was not used. Slice types are manually typed in `app/types/prismic.d.ts` based on actual API responses. Slice components live as flat files in `app/slices/` with a barrel export in `index.ts` using Prismic's `defineSliceZoneComponents()`.
5. **Subtitle typography** — The brief does not define a subtitle specimen. The only guidance is `--color-purple-wash` ("Subtle tint") which implies the color for secondary/muted text. Font size, weight, and line-height are not specified — I used body copy values (0.9375rem / 400 / 1.9) as the base and increased the hero subtitle to 1.125rem for visual hierarchy.
6. **Container pattern** — The brief defines one container: `max-width: 1100px; padding: 80px 40px`. I implemented it with a `--container-padding` local variable that adapts at breakpoints, keeping the container logic self-contained rather than relying on global responsive token overrides.
7. **Case study listing page** — The brief only asks for a detail page, but I added a `/case-study/` listing page for convenience — makes it easy to navigate between case studies and verify that multiple documents render correctly, not just one.
8. **API exploration** — I queried the Prismic REST API directly via the `forms.everything` endpoint documented in the API root response. I picked `cms-fhir-implementation` as the primary document to build against because it has the richest content — all three slice types (`approach`, `outcomes`, `quote_block`) are present.
9. **Page-scoped component auto-imports** — Instead of placing page components in a global `app/components/` directory, I configured Nuxt's auto-import to scan `app/pages/**/components/` directories. This means components like `CaseStudyHero.vue` and `CaseStudyBody.vue` live alongside their page (`app/pages/case-study/components/`) and are auto-imported without manual imports. This keeps page-specific components co-located with the page that uses them while still being auto-resolved in templates. The config is in `.config/auto-imports/components.ts` and applied via `nuxt.config.ts` `components` option.

## AI Usage

I have used AI Assistant tool Claude Code in the next format:

1. PR Review & E2E Tests Using Playwright MCP to validate my work in next areas:
    - Logic errors that would cause bugs
    - Type mismatches (arrays vs objects, wrong data types)
    - Missing error handling in critical paths
    - Obvious security vulnerabilities
    - Breaking changes that affect other code
    - Performance issues that are clearly problematic
2. Exploration of API and schema search / management.
3. Using `axe-core` package via Playwright MCP to automatically validate accessability issues with `WCAG` ratio for each element on the page.
4. Writing boilerplate code, tests, layout preparation.
5. Validation if the final result matches the requirements and design system.

Happy Reviewing!
