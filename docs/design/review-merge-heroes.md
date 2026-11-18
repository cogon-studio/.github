# Merged hero review

## Resolved finding

**P2 — Preserve the desktop split composition before hydration and without JavaScript.** In `src/lib/components/scroll-hero.svelte`, the base `.hero-title` and `.photo-frame` are ordinary stacked blocks and the image has full width with a 3:2 ratio. The split positioning and fixed stage dimensions exist only under `.is-animated`, which is added after mount. A desktop visitor initially receives a tall heading-plus-full-width-landscape stack; hydration then replaces that composition with a viewport-height sticky stage. Besides losing the requested right-image composition without JavaScript, this changes the document's geometry substantially during startup. Define a static desktop split layout using the initial geometry before enhancement, reserve its stage dimensions, and let enhancement add the scroll/sticky behavior. Keep the mobile stack and reduced-motion nonsticky behavior.

**Resolved on scoped source re-review:** the base stage now uses a two-column grid with title left, bounded photo right (`height: min(36rem, 68svh)`), and support spanning both columns. Mobile switches to stacked blocks, while animation separately switches to the sticky positioned composition. The problematic full-width desktop photo stack is removed. No actionable findings remain. Enhancement still adds its intended scroll distance; exact startup geometry remains a browser-verification limitation.

## Source confirmations and limits

All five geometry paths move both title and photograph into overlap. Title opacity remains one and frame bounds remain below full-stage size. The headline remains live text, with difference blending enabled when supported; body copy and native CTA anchors are separate on paper. The previous invisible-link problem no longer applies because support/actions do not fade. Replay-version-only reset and non-scrolling restored-design refresh remain intact. Image/font choice is independent of design selection, and defaults remain Gloock and Coastal dunes. Reduced motion, short viewports, mobile, and no-JavaScript retain visible static content.

No browser or tests were run for this review. Exact overlap, image-edge contrast from difference blending, small-screen wrapping, sticky behavior, and startup layout movement require visual browser verification; these are not claimed as passes under the user's browser restriction.
