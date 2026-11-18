# Hero preview review

## Resolved finding

**P2 — Allow users to disable the global character shortcuts.** `src/routes/+layout.svelte:22–28` handles period/comma anywhere on the homepage outside the guarded controls and dialogs. `src/lib/hero-preview-logic.js:3–6` excludes editing and modifier combinations, but there is no user setting to turn the single-character shortcuts off, remap them to include a modifier, or restrict them to a focused component. Speech-input users can therefore change the hero/font while issuing ordinary dictated commands. Add a visible “Keyboard shortcuts” checkbox in the temporary header controls, default enabled if desired, persist it with the preview choices, and gate `handlePreviewKey` on that preference. This preserves the requested period/comma behavior while providing the disable mechanism expected for character-key shortcut accessibility.

**Resolved on scoped re-review:** the header now includes a native labeled Shortcuts checkbox bound to `preview.shortcutsEnabled`; the key handler returns when it is disabled. The boolean is serialized, type-checked when restored, and tracked by the persistence effect. No actionable findings remain in this review. Resolution is confirmed from source; no browser verification was performed.

## Review scope

Static review of preview state, numeric select bindings, SSR ownership and local-storage restore/persist ordering, key guards, image decode/race cleanup, lifecycle listeners, font application, mobile/reduced-motion styles, and the updated progressive enhancement implementation. Re-read `scroll-hero.svelte` after its `animated` gate and short-viewport changes. No other actionable issue confirmed. No browser tools or tests run; actual scroll geometry, keyboard interaction, and assistive-technology behavior remain browser verification gaps under the user's restriction.
