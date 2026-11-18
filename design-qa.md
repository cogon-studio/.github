# Editorial landing design QA

final result: blocked

The implementation and static reviews are complete. Browser-rendered visual verification is blocked by the user's instruction that browser access is unavailable unless explicitly authorized and must not be requested. No browser was used.

## Evidence
- Approved source: docs/design/approved-reference.webp (724 × 2172 image pixels).
- Local implementation: http://127.0.0.1:4173/ — HTTP 200 verified.
- Implementation screenshot, browser viewport, density normalization, full-view and focused comparison: unavailable.
- Intended desktop composition: 1440px CSS width; mobile rules include 320–768px widths. These have not been visually verified.
- pnpm check: 0 errors, 0 warnings.
- pnpm test: 10 passing initial-load tests.
- pnpm test:build: successful production build and 2 passing prerendered-output tests.
- Production HTML checks: fragment targets and images resolve. Brand page and JSON endpoint preserved.

## Required visual surfaces — source review only
- Typography: Instrument Serif normal/italic, Inter body; fluid hero scale and intentional three-line title. Exact font metrics and wrapping unverified.
- Layout: asymmetric hero, principles, alternating product rows and compact footer. Tablet headline discontinuity corrected; rendered spacing and overflow unverified.
- Colors: ivory #f8f7f2, ink #242520, olive #465419, fine neutral separators. Homepage remains light in CSS; browser first-paint appearance unverified.
- Images: three generated interface-study photographs inspected, converted to WebP (about 440 KiB total), intrinsic dimensions set. In-page crops unverified.
- Content: independent comparison confirmed product facts, tags, detailed descriptions, links, contact and SEO are retained.

## Review history
1. Static design review identified a headline size discontinuity at 768px; one continuous clamp now applies. Reviewer confirmed source fix.
2. Integration inspection found SSR relative-base detection rendered old chrome. Route detection now uses page.route.id. Fresh production HTML and independent reviewer confirm editorial homepage chrome and retained brand theme controls; regression tests added.

Reports: docs/design/review-content.md, review-design.md, review-code.md.

## Remaining verification
Browser visual comparison at desktop/mobile, keyboard modal open/close/focus restoration, navigation and console check. No rendered visual pass or browser interaction pass is claimed.

## Hero scroll and temporary controls update
- Right image expands from a tall 40%-wide crop to full content width on desktop scroll. Copy recedes; focused links remain visible. Motion is event-driven with requestAnimationFrame and cleanup.
- Four image studies, ten locally loaded serif headings, Manrope body. Header selectors with period/comma shortcuts, optional shortcut disable, safe typing/dialog guards, and local persistence.
- Mobile, short viewport, reduced-motion and no-JS use static layout.
- Source review: docs/design/review-hero-preview.md, no unresolved findings.
- Latest verification: check0/0, tests15/15, production build and output tests2/2. Fonts, four image options and ten heading options verified in build.
- Browser-rendered scroll smoothness, font wrapping, focus and crop comparison remain unverified. final result remains blocked for visual QA.

## Five design/transition comparison
- Selected defaults Gloock / Coastal dunes confirmed in actual production HTML.
- Expand, Rising frame, Editorial curtain, Centered window, Quiet panorama have distinct initial frames and motion profiles. Header Design selector and Replay support direct comparison; previous image/font shortcuts preserved.
- Source review resolved initial preference restoration causing unexpected scroll and invisible CTA pointer targets; Panorama copy contrast protected by ivory backing. See docs/design/review-five-heroes.md.
- Latest validation: svelte-check0errors0warnings, tests18/18 and production output3/3, build succeeds, preview HTTP200.
- Rendered comparison and browser scroll/focus behavior remain unverified under user browser restriction. final result remains blocked for visual QA.

## Coordinated text/photo merge correction
The prior fade-out/fullscreen-image pattern was rejected. Current implementation retains live visible headline throughout and moves both headline and framed photo into overlapping compositions; contrast blending is used at the image edge. Support and CTAs occupy a separate paper region. All five variants were replaced; selected Gloock/dunes and controls remain.

Source review fixed initial desktop stacked fallback; static desktop now split. Source report docs/design/review-merge-heroes.md has no unresolved findings. Geometry tests cover visibility at all sampled progress, finite bounded frames, persistent margins/support region and movement/overlap of both elements. Latest check0/0, tests18/18, build+SSR3/3, previewHTTP200. Exact blend appearance, contrast across specific photo pixels, scroll feel and startup geometry have not been browser-tested. final result remains blocked for browser visual QA.

## White type and full-width endpoint refinement
Hero now uses “We build our” / “own software.” with cogon.studio brand line and more open tracking; lower-page display headings also loosened. Blending removed entirely. White overlapping lettering comes from shared snippet with a photo-aligned clip mask, hidden from assistive technology, preserving a single semantic h1. Hero can span fullviewport; all five endpoints have left0/width100 while keeping headline visible and contained in photo.
Source review docs/design/review-white-wide-hero.md found no actionable issues. Current check0/0, tests18/18, production build/output4/4 and previewHTTP200. Actual font fit, white-on-photo contrast, mask alignment and fullviewport scroll appearance remain visually unverified under browser restriction. final result remains blocked for browser visual QA.

## Black hero text clarification
Hero title, brand signature, eyebrow and support text now remain black at every scroll position. White visual duplicate/mask removed. Single semantic headline and motion geometry retained. Browser visual QA remains unverified under restriction.

## Final hero selection
Drift together / Gloock / Coastal dunes selected. Temporary design/image/font controls and global preview shortcuts removed from layout; previous exploratory localStorage choices no longer override initial state. Main navigation remains. Browser visual verification remains excluded.
