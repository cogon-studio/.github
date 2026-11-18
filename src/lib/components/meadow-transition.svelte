<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';

	let anchor: HTMLDivElement;
	onMount(() => {
		const section = anchor.closest('section')!;
		const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
		let frame = 0;
		function update() {
			frame = 0;
			// Measure the stationary section, never the moving artwork.
			const top = section.getBoundingClientRect().top;
			const progress = Math.max(0, Math.min(1, (window.innerHeight - top) / (window.innerHeight * .8)));
			anchor.style.setProperty('--edge-rise', `${motion.matches ? 0 : progress * 40}px`);
		}
		function schedule() { if (!frame) frame = requestAnimationFrame(update); }
		window.addEventListener('scroll', schedule, { passive: true });
		window.addEventListener('resize', schedule, { passive: true });
		motion.addEventListener('change', schedule);
		schedule();
		return () => {
			cancelAnimationFrame(frame);
			window.removeEventListener('scroll', schedule);
			window.removeEventListener('resize', schedule);
			motion.removeEventListener('change', schedule);
		};
	});
</script>

<div class="meadow-anchor" bind:this={anchor} aria-hidden="true">
	<div class="meadow-edge">
		<img src={`${base}/images/hero/parallax/06-meadow-edge.png`} alt="" width="2172" height="724" />
	</div>
</div>

<style>
	.meadow-anchor { position: absolute; top: 0; inset-inline: 0; pointer-events: none; }
	.meadow-edge { position: absolute; width: 100%; height: clamp(220px, 28vw, 420px); transform: translate3d(0, calc(-65% - var(--edge-rise, 0px)), 0); background: linear-gradient(to bottom, transparent 35%, var(--editorial-paper) 82%); }
	img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: center bottom; mask-image: linear-gradient(to bottom, #000 72%, transparent 100%); }
	@media (prefers-reduced-motion: reduce) {
		.meadow-edge { transform: translate3d(0, -65%, 0); }
	}
</style>
