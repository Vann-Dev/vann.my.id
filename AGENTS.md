## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

Use `pnpm astro ...` if the global `astro` command is not on your PATH.

## Git

Always write commit messages using the Conventional Commits format (`type(scope): summary`), for example `feat(cv): add QR scanner transition` or `fix(nav): correct section links`.

## Editing Animation And Design

When asked to edit or adjust an existing animation or design, change only the code needed for that request.

- Apply the requested change directly to the code and stop there. Do not run the dev server, open the page, or otherwise test the result unless the user explicitly asks for it.
- Do not improve, refine, or redesign what already works. Treat the current animation and design as the reference, and do not self-upgrade them.
- Do not retune related values that the request does not mention, such as timing, easing, offsets, spacing, colors, or breakpoints.

## Styling: Tailwind CSS only

All styling goes through Tailwind CSS v4 utility classes in the `.astro` markup. The Tailwind entry point is `src/styles/global.css` (`@import 'tailwindcss'` plus `@theme` tokens) and it is wired in through `@tailwindcss/vite` in `astro.config.mjs`.

- Put layout, spacing, typography, color, borders, and responsive rules in `class` attributes.
- Add design tokens to the `@theme` block in `src/styles/global.css` (for example `--color-ink`, `--font-sans`) and reuse them as utilities such as `text-ink` or `border-rule`. Recurring page-level composition can use the `shell` utility defined there.
- Use arbitrary values for one-off values from the reference design, such as `text-[clamp(2.5rem,12vw,10.75rem)]` or `aspect-[1.42]`.
- Do not add per-component `<style>` blocks and do not write hand-written CSS rules in components. `global.css` should hold only the Tailwind import, font faces, theme tokens, base resets, and shared utilities.
- Do not reference custom CSS classes in markup unless they are Tailwind utilities or the shared `shell`. Behavior hooks such as `.menu-toggle`, `.mobile-menu`, or `.menu-link` are for JavaScript queries and must not carry visual styling.
- Keep responsive behavior in Tailwind prefixes (`md:`, `max-md:`, `min-[760px]:`).
- Use container queries (`@container` and `cqw`/\`cqh\` units) when a visual must scale with its own container rather than the viewport, as the project mocks do.

## Animation: GSAP only

Animations are handled with GSAP 3, imported inside `.astro` `<script>` blocks with `import { gsap } from 'gsap'`.

- Animate with GSAP tweens and timelines. Do not use CSS `transition` or `@keyframes` for motion, including hover effects such as underlines filling in, arrows shifting, or burger lines moving.
- Prefer transform aliases (`x`, `y`, `scaleX`, `rotate`) and `autoAlpha` over layout properties or raw `transform` strings.
- Store timeline references when playback control is needed, and use `gsap.matchMedia()` for breakpoint-specific animation.
- Respect `prefers-reduced-motion`. Skip or set `duration: 0` for transforms and set final states immediately so nothing stays hidden.
- Use `box-shadow`, gradients, and static transforms in CSS for visual design. Animate only with GSAP.
- Add GSAP plugins only when the task needs them, and register them with `gsap.registerPlugin()` where they are used.
- All static text must have the magnetic cursor-proximity effect. Keep this handled through the shared `src/lib/cursorText.ts` system, and make sure new copy, components, or pages stay inside its processed roots (`#page-content` / `#mobile-menu`) or are connected to it.
- Smooth scrolling uses `ScrollSmoother` from `gsap/ScrollSmoother`, registered with `ScrollTrigger` in `src/layouts/Layout.astro`. Page markup lives inside `#smooth-wrapper > #smooth-content`.
- Viewport-pinned elements (the mobile menu, future modals) go in the Layout `overlay` slot rendered by `<slot name="overlay" />` outside `#smooth-content`. `position: fixed` elements inside the transformed content wrapper would scroll with the page.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting internationalization](https://docs.astro.build/en/guides/internationalization/)
- [GSAP documentation](https://gsap.com/docs/v3/)
- [Tailwind CSS v4 documentation](https://tailwindcss.com/docs)

<!-- posthog:setup:start -->
## PostHog

This folder sends data to PostHog project 843503 on https://us.posthog.com, set in `posthog.json`. Start PostHog tasks with these commands:

- Adding tracking for a new feature: `hog skills read instrument-product-analytics`
- Feature flags and experiments: `hog skills read instrument-feature-flags`, `hog skills read instrument-experiments`
- Debugging errors (error tracking): `hog skills read instrument-error-tracking`
- Logs, metrics, and tracing (APM): `hog skills read instrument-logs`, `hog skills read instrument-metrics`, `hog skills read instrument-tracing`
- Querying data from other tools (data warehouse): `hog skills read instrument-data-warehouse`
- Tracking how agents use an MCP server (MCP analytics): `hog skills read instrument-mcp-analytics`
- Checking metrics or answering product questions: pass the HogQL on stdin, as in `hog query run - < query.sql` (see `hog skills search query data` for how to write HogQL)
- Sending PostHog's browser requests through the app's own domain (reverse proxy): `hog skills read instrument-reverse-proxy`
- Anything else: `hog skills search <keywords>`
<!-- posthog:setup:end -->
## Copywriting

- Avoid em dashes (—) in site copy and chat replies. Use commas, colons, periods, or parentheses instead.
