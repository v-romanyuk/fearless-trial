# Fearless Dev Trial

## Setup Instructions

Prerequisite: Node LTS installed.

```
npm install
npm run dev
```

## Exploration of Prismic and Design System

After analysis of the tech requirements document and asking first batch of questions at Upwork, I focused my attention on the exploration of Prismic `case_study` type and query it in Postman to see type schema. I quickly found the response type and then asked Claude Code to find the most rich content item for me, so I can build against it - page that has a lot of different `slices` so I could showcase a lot of things on that page. I found that slug `cms-fhir-implementation` was a great fit for me, it even had the slice type `quote_block`.

I received information at Upwork that during test task I should be creative and work without design references so I used 2 things for inspiration:

1. Technical Task HTML - it was built using all design tokens, dark theme, typography so I thought it make sense to use inspiration from it.
2. I visited http://fearless.tech/ to check existing live pages, solutions and industries and how it plays around right now. 

After gaining these inspirations and recalling previous experience, I started to play around with design in my head and wireframes to get an understanding of what I wanted. I need to admit — I am not a designer, but still as a Frontend Engineer I have to show my creativity. It was the most challenging part of the project — creating designs based on data schema only. Then I started the setup of Nuxt, Prismic client, design tokens, SliceZone component, and 3 slices: `approach`, `outcomes`, `quote_block`.

## Technical Decisions & Highlights

- **Issue with design token** - Orange eyebrow on light section background has contrast ratio 3.16 which is below the recommended minimum of 4.5:1 for normal text. This violates WCAG 2.1 AA standards for readability but I kept it for your review as it is how described in design reqs.
- **Text colors on dark/light sections** — The brief defines 9 color tokens with usage hints but does not explicitly define body text colors. I used `white` for primary text on dark sections and `--color-purple-wash` for secondary/muted text. For light sections, `--color-purple-deep` for primary and `--color-purple-dark` for muted — these are the darkest tokens available and provide strong contrast on `--color-off-white`.
- **SliceZone and manual types** — Since we only have read access to the Prismic repository, I was not using Slice Machine. Slice types are manually typed in `app/types/prismic.d.ts` based on real API response.
- **Error boundary** — Invalid UIDs trigger `createError({ statusCode: 404 })` which Nuxt routes to a custom `error.vue` with a clear message and a path back to the listing page.
- **Services list page** — I built a services list page, since it was not convenient to present results just for one page — what if another page is broken? That's why I created a `/case-studies/` list page with simple grid items where you can select the case study you would like.
- **API Exploration and Design creation** — API exploration and design creation took the most time for me and increased total execution time from 4h (I added 1h personal buffer) to 6h. There were no huge surprises from a tech standpoint, but I really wanted the page to look great and fit into your design system well. About Prismic — I specifically didn't want to bother you with every field from the API, so I tried to guess what fields should represent on the page and asked only 1 general question about must-have fields.
- **Prismic Flags** - While exploring the Prismic content model, I noticed several things worth flagging:
  - **`card_title` && `card_icon` always empty** — Every approach card has a `card_title` field, but it's an empty string across all 24 documents. I conditionally render it with `v-if` so it doesn't affect the UI.
  - **Duplicate stat structure** — There's both a `hero_stats` array (always empty/null values) and separate `stat_value`/`stat_label` string fields. Only the flat string fields are populated. I use the flat fields.
  - **Content varies significantly** — Not all case studies have the same slices. Some have `approach` + `outcomes`, others `approach` + `quote_block`, some have all three. 8 out of 24 have no `stat_value`.

## Accessibility

- **Issue with design token** - Orange eyebrow on light section background has contrast ratio 3.16 which is below the recommended minimum of 4.5:1 for normal text. This violates WCAG 2.1 AA standards for readability but I kept it for your review as it is how described in design reqs.
- **Skip link** — I added a "Skip to main content" link as the first focusable element, hidden until focused.
- **Focus-visible styles** — All interactive elements show a 2px `--color-orange` outline on keyboard focus.
- **Semantic HTML** — Sections use `<section>` with `aria-label`, stats use `role="list"`/`role="listitem"`, quotes use `<blockquote>` with `<cite>`.
- **Screen reader support** — Stat values are `aria-hidden="true"` with a `sr-only` span providing full context ("46,749 — Businesses formed"). Decorative elements are `aria-hidden`.
- **Verification** — `axe-core` run via Playwright MCP to catch automated accessibility violations, plus manual validation of interactive elements like keyboard navigation, focus order, and skip to main content.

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
3. Using `axe-core` package via Playwright MCP to automatically validate accessibility issues with WCAG ratio for each element on the page.
4. Writing boilerplate code, tests, layout preparation.
5. Validation if the final result matches the requirements and design system.

## What I'd Improve With More Time

- **Responsive polish** — Tablet-specific layouts for the hero stats bar and outcomes grid.
- **Animations** — Animations for cards and stats on scroll.
- **Image optimization** — Blur-up placeholder loading for hero images.
- **Prismic previews** — Prismic preview is very powerful feature that allow seeing content changes in real-time.
- **Generated types** — Replace manual `prismic.d.ts` with auto-generated types to catch schema drift.
- **Testing** — Component tests with Vitest and E2E tests with Playwright covering slice rendering and accessibility.

Happy Reviewing!
