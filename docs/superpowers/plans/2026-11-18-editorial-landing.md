# Editorial Landing Implementation Plan

Goal: implement approved option 1 in existing SvelteKit website, keeping all information.
Architecture: existing routes and shared chrome; scoped editorial styling and existing native product dialog.
Spec: docs/design/editorial-landing.md

## Global constraints
- Preserve product features, tags, detail text, outbound links, SEO and existing brand route.
- Match selected visual target, use real raster assets, responsive layout and keyboard controls.
- pnpm only; no deployment or push; browser restriction remains in force.

## Tasks
- [x] Asset agent: create three standalone product images in sibling staging folder.
- [x] Page agent: rewrite +page.svelte only with editorial hero, principles, product rows and contact; preserve details dialog and metadata.
- [x] Chrome agent: +layout.svelte, layout.css, app.html and initial-load tests only; responsive editorial header/footer, fonts/tokens and nonblocking homepage arrival.
- [x] Integrator: install fonts, copy optimized assets, run tests/check/build and local preview.
- [x] Independent reviews: content/interaction, design/responsiveness and overall code quality. Fix substantiated issues and verify.

## Review focus
- Small widths and long text retain navigation without overflow.
- Details dialog closes with Escape/Close, traps focus and returns it.
- All product facts and routes survive; illustration remains labeled conceptual.
- Default/dark/system theme and no-JS do not hide homepage.
- Images resolve with intrinsic dimensions and sensible transfer size.
