# White overlay and wide hero review

No actionable source-confirmed issue found in the scoped update.

- The semantic branch renders one `h1` with `home-title`; the visual duplicate uses a `div`, has no repeated ID, and sits inside `aria-hidden="true"` plus `inert`. It cannot introduce a second accessible headline or interactive focus target.
- Both copies share the same content snippet, headline class, position variables, width, and containing-block dimensions. The white mask covers the stage and clips to the same percentage rectangle used by the photograph. The plain white copy is therefore aligned with the ink copy at the image edge; blending is removed.
- Headline content is explicitly two lines, “We build our” and “own software.”, with `white-space: nowrap` preventing incidental additional line wraps. Brand text is `cogon.studio`, and tracking is increased to `.005em`.
- All five endpoints use left zero and width 100 percent. The page root and stage are full width, with no inherited content max-width on the hero; lower sections retain their centered content width. The photo remains vertically separated from persistent support and CTA content.
- Desktop static fallback retains title-left/photo-right grid placement. The white duplicate is hidden until enhancement. Mobile stays stacked with a landscape photo, visible semantic title, and native CTA links. Reduced-motion and short-viewport behavior continue to avoid enabling animation. Replay and restoration behavior remain unchanged.

This is a read-only source review. No browser tools or repeated tests were run. Actual glyph alignment at the clipping edge, white contrast over the supplied photographs, all selectable-font widths, mobile wrapping, and the full-width animation endpoint remain visual verification gaps under the user's browser restriction.
