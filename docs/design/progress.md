# Implementation progress
Approved option 1; original target path in editorial-landing.md.
Fresh clone: /Users/rin/projects/cogon-studio, branch codex/editorial-landing.
Asset generation in progress. Parallel file ownership avoids conflicts. User explicitly requested parallel implementation and multiple reviews.

Implementation: page/chrome/assets integrated. Three independent reviewers completed. Content and code reviews have no actionable findings. Static design reviewer found headline sizing discontinuity at 768px; fix in progress.
Validation before final polish: pnpm check 0 errors/warnings, pnpm test 9/9, pnpm build passed. Production anchors and images resolve; /brand-identity emitted as brand-identity.html (route trailingSlash=never).
Preview running on 127.0.0.1:4173. Browser interaction/render comparison blocked by user browser restriction; no browser used.

Final fixes: continuous hero font clamp at tablet breakpoint; homepage classification now uses page.route.id rather than relative base URL. Added production-output regression tests for homepage editorial chrome and brand theme controls.

Final verification: pnpm check 0 errors/0 warnings; pnpm test 10/10; pnpm test:build production build + 2/2 output tests. Three independent reviews completed and source findings resolved. Final preview HTTP 200. Visual browser comparison not performed under user restriction.

Hero exploration implementation: added right-side image expanding across a sticky desktop scene, four locally bundled photo studies, and temporary header image/ten-serif selectors. Period advances image; comma advances heading font. Cormorant Garamond normal + Manrope default from selected typography widget. Settings and shortcut disable toggle persist locally. Static fallback for no JS/mobile/reduced motion/short viewports.
Verification: check 0 errors/warnings; tests 15/15 plus production-output tests 2/2; build passed. Verified prerendered HTML has 4 image and 10 font options; every asset URL resolves and all fonts bundle locally. Preview HTTP200. Independent interaction/source review resolved shortcut disable accessibility finding. Browser animation/visual verification remains unavailable under user restriction.

Five design comparison: defaults now Gloock + Coastal dunes; five distinct hero compositions/transitions via Design select and Replay. Geometry helper resolves all five into an unobstructed full landscape. New v2 preference stores design/image/font/shortcut state. Source review fixed restoration scroll reset and invisible pointer targets; Panorama has ivory text backing. Final check0/0, tests18/18, production build+output3/3; preview HTTP200. Browser visual/interaction review remains unverified.

User correction: replaced all fade/fullscreen reveals with coordinated headline/photo merge. Headline stays visible and moves over inward-moving framed photograph; contrast uses live difference blending on an isolated ivory stage. Support copy/CTAs remain on paper below photo. Revised variants Converge, Rising overlap, Woven edge, Centered union, Drift together. Static desktop title/photo split prevents pre-hydration tall stack; mobile remains stacked. Tests now enforce visibility, framed bounds, real movement of both elements and final overlap. Check0/0; tests18/18; production build and SSR3/3; previewHTTP200. Independent source review clear after fallback fix. Browser visual QA remains unverified.

Typography/full-width refinement: tracking+.005em for display headings, exact hero first line “We build our” and second “own software.”, cogon.studio brand line. Removed blend modes and shadows. A shared text snippet supplies one semantic h1 plus inert/aria-hidden white visual lettering clipped to the photo, retaining ink on paper and white over the photograph. Five endpoints now photo left0/width100; fullviewport hero while lower sections stay centered. Source review clear. Check0/0, tests18/18, production build+output4/4, previewHTTP200. Browser visual verification remains excluded.

Clarification: hero headline, brand line, eyebrow and supporting copy remain black (#000) throughout scrolling. Removed the decorative white duplicate and photo mask entirely; moving headline/photo geometry and full-width endpoints unchanged.

Final selection: Drift together (panorama), Gloock, Coastal dunes. Removed temporary selector row and its global keyboard handlers; exploratory local preferences are no longer restored, so prior test selections cannot override the chosen landing. Standard brand/navigation header remains.

Browser comment revisions: removed hero brand signature; support copy and actions now live directly below the headline inside the same moving group. Mobile editorial header hides wordmark text and keeps icon/navigation on one right-aligned row. Removed extra photo zoom transform; object-fit cover retains proportions, existing source resolution1536×1024 remains a large-display limit. Added reusable wide three-iPhone mockup with three screenshot slots for iOS products (real screenshots pending); desktop Podspace retains wide desktop study. Source review clear; check0/0, unit18/18, production build+output4/4. Browser visual verification not performed.
