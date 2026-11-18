<script lang="ts">
	import type { HeroPreview } from '$lib/hero-preview.svelte';
	let { preview }: { preview: HeroPreview } = $props();
	function changeDesign(event: Event) {
		preview.designIndex = Number((event.currentTarget as HTMLSelectElement).value);
		preview.replay();
	}
</script>

<div class="preview-controls" aria-label="Hero preview">
	<label>
		<span>Design</span>
		<select value={preview.designIndex} onchange={changeDesign} aria-label="Hero design" title={preview.designs[preview.designIndex].description}>
			{#each preview.designs as design, index}
				<option value={index}>{design.label}</option>
			{/each}
		</select>
	</label>
	<button type="button" onclick={() => preview.replay()}>Replay</button>
	<label>
		<span>Image <kbd>.</kbd></span>
		<select bind:value={preview.imageIndex} aria-label="Hero image">
			{#each preview.images as image, index}
				<option value={index}>{image.label}</option>
			{/each}
		</select>
	</label>
	<label>
		<span>Heading <kbd>,</kbd></span>
		<select bind:value={preview.fontIndex} aria-label="Heading font">
			{#each preview.fonts as font, index}
				<option value={index}>{font.label}</option>
			{/each}
		</select>
	</label>
	<label class="shortcut-toggle"><input type="checkbox" bind:checked={preview.shortcutsEnabled} /> <span>Shortcuts</span></label>
	<span class="sr-only" aria-live="polite" aria-atomic="true">{preview.designs[preview.designIndex].label}; {preview.images[preview.imageIndex].label}; {preview.fonts[preview.fontIndex].label}</span>
</div>

<style>
	.preview-controls { display: flex; flex-wrap: wrap; justify-content: flex-end; gap: 12px 24px; max-width: 1280px; width: calc(100% - 2 * clamp(24px, 5.4vw, 80px)); margin: 0 auto; padding: 0 0 20px; font: 400 12px/1.4 var(--editorial-sans); }
	label { display: flex; align-items: center; gap: 9px; min-width: 0; max-width: 100%; }
	label > span { white-space: nowrap; }
	kbd { display: inline-flex; justify-content: center; min-width: 17px; margin-left: 3px; border: 1px solid var(--editorial-line); border-radius: 3px; font: inherit; color: var(--editorial-olive); }
	select { min-width: 0; min-height: 32px; max-width: 190px; border: 1px solid var(--editorial-line); border-radius: 3px; padding: 4px 24px 4px 8px; background: var(--editorial-paper); color: var(--editorial-ink); font: inherit; }
	button { min-height: 32px; border: 1px solid var(--editorial-line); border-radius: 3px; padding: 4px 12px; background: var(--editorial-paper); color: var(--editorial-ink); font: inherit; cursor: pointer; }
	.shortcut-toggle { min-height: 32px; cursor: pointer; }
	.shortcut-toggle input { accent-color: var(--editorial-olive); }
	select:focus-visible, button:focus-visible, input:focus-visible { outline: 2px solid var(--editorial-olive); outline-offset: 3px; }
	.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0; }
	@media (pointer: coarse) { label { min-height: 44px; } select, button { min-height: 44px; } .shortcut-toggle { min-height: 44px; } }
	@media (max-width: 52rem) { select { font-size: 16px; } }
	@media (max-width: 34rem) { .preview-controls { justify-content: flex-start; gap: 10px 16px; } select { max-width: 170px; } }
</style>
