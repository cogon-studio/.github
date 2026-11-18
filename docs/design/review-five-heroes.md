# Five hero variants review

## Resolved findings

- **P2: Saved design restoration can scroll the page unexpectedly.** `src/lib/components/scroll-hero.svelte:15–20` invokes `resetScene` when either the design index or replay version changes after its first snapshot. Restoring a saved nondefault design can change that index during hydration, then `resetScene` at lines 60–65 calls `window.scrollTo({ top: 0 })` if the visitor is already below the hero (for example, a deep link to products). Restrict scrolling/reset replay to changes in `replayVersion`; the Design onchange already increments that version explicitly. Restored state should update geometry without changing the visitor's scroll position.
- **P2: Fully transparent hero CTAs still intercept pointer clicks.** In `src/lib/components/scroll-hero.svelte:109–121`, the copy retains z-index 2 and pointer hit-testing while its geometry can set opacity to zero; the expanded image is beneath it at z-index 1. All five variants eventually reach zero copy opacity, leaving invisible mailto/product links clickable over the photograph. Disable copy pointer events when its computed opacity is zero, while preserving the existing focus-within visibility recovery for keyboard users.

Both findings are **resolved in the scoped source re-review**. Only replay-version changes invoke `resetScene`; design restoration schedules a geometry refresh without scrolling. Computed motion styles now disable pointer events at zero copy opacity, with `:focus-within` restoring visibility and pointer interaction. The panorama copy also has an ivory backing for contrast over its overlapping image. No actionable findings remain from this review. These are source confirmations, not browser verification.

## Scope and limits

Reviewed final component, geometry helper, preview state, controls, and layout integration from source only. Defaults are Coastal dunes and Gloock; the new storage key prevents older preview choices overriding them. Design selection changes only design/replay state, preserving image/font selection. Five start geometries and movement formulas are distinct. Native controls retain numeric indices and labels; listener/frame cleanup and image decode race guards remain present. Mobile renders a single-column static hero, and reduced-motion/non-JavaScript paths avoid enabling sticky animation. Keyboard focus reveals faded/moved copy.

No browser tools or tests were run. Source review cannot establish visual quality, exact overlap at every viewport/font, actual sticky geometry, or assistive-technology behavior. Those remain verification gaps under the user's browser restriction, not browser passes.
