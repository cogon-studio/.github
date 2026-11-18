# Cogon hills parallax layers

Stack all three PNGs at the same size and position, in this back-to-front order:

1. 01-background.png — sky and distant hills; slowest movement.
2. 02-meadow.png — transparent meadow hillside; medium movement.
3. 03-foreground.png — transparent close-up cogon; fastest movement.

All canvases are 1672 × 941 pixels. Preserve the complete canvases, including transparent space, for alignment. Use a clipped container with modest overscan to avoid exposed side or bottom edges during motion. Suggested vertical offsets over a section's scroll progress: background 0–15px, meadow 0–45px, foreground 0–90px. Adjust for your viewport and respect prefers-reduced-motion.

These are newly generated still layers matching the GIF's art direction, not extracted animated GIF frames. Scroll motion should be applied by your website.

Generated with the built-in image-generation tool. Prompt brief: painterly anime-style blue sky and distant hills, a separate green-gold cogon meadow, and a separate close-up cream-white cogon foreground, with matching wide canvases and transparent upper layers.

## Fullscreen hero

The landing hero now uses `04-clear-sky.png` in place of `01-background.png`, with `05-clouds.png` over it. Both were generated with the built-in image tool: remove clouds while preserving terrain, then create a matching transparent cloud-only overlay. The original background remains available.

Layer order: clear sky/terrain, clouds, meadow, foreground. CSS animates clouds and grass separately from their scroll-transform wrappers. The landscape zooms from 1 to 1.07 over desktop scrolling. All ambient animation stops with reduced motion, the pause control, or when the hero is offscreen. Reduced motion also disables scroll transforms.

## Second-section meadow edge

`06-meadow-edge.png` is a transparent 2172 × 724 border generated with the built-in image-generation tool. Prompt brief: sparse painterly cogon clusters at the sides, an open center, transparent upper silhouette, and roots fading into #f5f1df cream. It belongs to the second section and rises up to 40px as that section enters the viewport. CSS blends the bottom into the exact page color. Reduced motion keeps it still.

## Right-side cogon foreground

The hero now uses `07-right-cogon.png`, generated with the built-in image tool from the original foreground. Prompt: transparent painterly cogon concentrated in the right 60%, with a clear left side for the headline. A CSS mask on the foreground wrapper preserves the clear left 40% across cropping, wind motion, and scroll zoom. The full-width meadow overlay is no longer rendered.

## Dark-mode night sky

`08-night-sky.png` is a matching night version of `04-clear-sky.png`, generated with the built-in image tool. It preserves the terrain composition and painterly style with a midnight sky, sparse stars, a crescent moon, and blue-green moonlit hills. The root `.dark` class switches between the two paintings directly, including before hydration. Dark mode removes the sun-glow overlay and adjusts only the separate clouds and foreground grass to match the moonlight; no filter or tint covers the whole scene.
