<script lang="ts">
	import { onMount } from 'svelte';
	import { base } from '$app/paths';
	import { ArrowRightIcon, PauseIcon, PlayIcon } from 'phosphor-svelte';

	let scene: HTMLElement;
	let paused = $state(false);
	let visible = $state(true);
	let reducedMotion = $state(false);

	onMount(() => {
		const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
		function updateMotion() { reducedMotion = motion.matches; }
		motion.addEventListener('change', updateMotion);
		updateMotion();
		const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
		observer.observe(scene);
		return () => {
			observer.disconnect();
			motion.removeEventListener('change', updateMotion);
		};
	});
</script>

<section class="hero-scene" class:motion-paused={paused || !visible || reducedMotion} bind:this={scene} aria-labelledby="home-title">
	<div class="hero-stage">
		<div class="hero-copy">
		<div class="hero-title">
			<p class="eyebrow">In-house software.</p>
			<h1 id="home-title" class="headline-display">We build our<br />own software.</h1>
		<div class="hero-support">
			<p class="lede">Design, build, and run.<br />The work stays inside the studio.</p>
			<div class="hero-actions">
				<a class="cta" href="mailto:hello@cogon.studio?subject=Hello">Get in touch <ArrowRightIcon size={20} aria-hidden="true" /></a>
				<a class="text-link" href="#products">See what we built</a>
			</div>
		</div>
		</div>
		</div>
		<div class="photo-frame" role="img" aria-label="Painted rolling hills and feathery cogon grass beneath a sky that changes from daylight to a starry, moonlit night with the theme.">
			<div class="landscape" aria-hidden="true">
				<div class="landscape-art">
				<img class="landscape-layer landscape-background" src={`${base}/images/hero/parallax/04-clear-sky.png`} alt="" width="1672" height="941" fetchpriority="high" />
				<img class="landscape-layer landscape-night" src={`${base}/images/hero/parallax/08-night-sky.png`} alt="" width="1672" height="941" />
				<div class="cloud-depth"><img class="landscape-layer landscape-clouds" src={`${base}/images/hero/parallax/05-clouds.png`} alt="" width="1672" height="941" /></div>
				<div class="foreground-depth"><img class="landscape-layer landscape-foreground" src={`${base}/images/hero/parallax/07-right-cogon.png`} alt="" width="1672" height="941" /></div>
				</div>
			</div>
		</div>
		<div class="hero-bottom">
			{#if !reducedMotion}
				<button type="button" class="motion-toggle" aria-label={paused ? 'Resume motion' : 'Pause motion'} title={paused ? 'Resume motion' : 'Pause motion'} onclick={() => { paused = !paused; }}>
					{#if paused}<PlayIcon size={20} weight="fill" aria-hidden="true" />{:else}<PauseIcon size={20} weight="fill" aria-hidden="true" />{/if}
				</button>
			{/if}
		</div>
	</div>
</section>

<style>
	.hero-scene { position: relative; background: #69b6e3; }
	.hero-stage { position: relative; isolation: isolate; min-height: 100svh; overflow: hidden; }
	.hero-copy { position: relative; z-index: 2; display: flex; align-items: center; min-height: 100svh; padding: 9rem clamp(24px, 6vw, 96px) 7rem; }
	.hero-title { position: relative; z-index: 2; width: min(100%, 60rem); color: var(--editorial-ink); text-shadow: 0 1px 18px rgb(255 250 231 / 20%); }
	.eyebrow { color: var(--editorial-earth); margin: 0 0 1.5rem; font-size: .75rem; font-weight: 600; letter-spacing: .2em; text-transform: uppercase; }
	.headline-display { margin: 0; font-family: var(--editorial-serif); font-size: clamp(3.25rem, min(7.8vw, 11svh), 8.5rem); font-weight: 400; letter-spacing: -.025em; line-height: 1.02; }
	.hero-support { display: flex; flex-direction: column; align-items: start; gap: 1.75rem; padding-top: 2rem; }
	.lede { color: var(--editorial-muted); font-weight: 500; margin: 0; font-size: clamp(1rem, 1.4vw, 1.25rem); line-height: 1.55; }
	.hero-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 1rem 1.75rem; }
	.cta { display: inline-flex; align-items: center; gap: 1rem; padding: 1rem 1.4rem; background: #fffdf4; color: #283d28; font-size: .9rem; font-weight: 600; text-decoration: none; text-shadow: none; }
	.text-link { color: var(--editorial-earth); font-weight: 650; font-size: .9rem; text-underline-offset: .3em; }
	a, button { touch-action: manipulation; }
	a:focus-visible, button:focus-visible { outline: 2px solid #193d32; outline-offset: 6px; }
	.photo-frame { position: absolute; inset: 0; z-index: 0; overflow: hidden; }
	/* Localized sun glow and broad rays preserve the painting's blue and green tones. */
	.photo-frame::after { content: ''; position: absolute; inset: 0; background: radial-gradient(ellipse at 7% 0%, rgb(255 215 125 / 26%) 0%, rgb(255 219 144 / 12%) 22%, transparent 58%), radial-gradient(ellipse at 18% 43%, rgb(255 228 167 / 10%), transparent 52%), conic-gradient(from 105deg at 5% -12%, transparent 0deg 8deg, rgb(255 222 144 / 6%) 13deg 20deg, transparent 27deg 36deg, rgb(255 214 116 / 4%) 42deg 50deg, transparent 58deg 360deg); mix-blend-mode: screen; pointer-events: none; }
	.landscape { position: absolute; top: 0; left: 0; width: 100%; height: 125%; background: linear-gradient(180deg, #128ff0, #45b6f2 45%, #69b6e3); }
	/* Start the artwork at the top so hills and cogon appear in the first screen. */
	.landscape-art { position: absolute; inset: 0; }
	/* Shared canvases and overscan keep layers aligned and edges covered. */
	.landscape-layer { position: absolute; inset: -10%; display: block; width: 120%; height: 120%; max-width: none; object-fit: cover; object-position: center; pointer-events: none; }
	.cloud-depth, .foreground-depth { position: absolute; inset: 0; }
	.landscape-background { mask-image: linear-gradient(to bottom, transparent, #000 14%); }
	/* Keep daylight underneath the night layer so the dissolve never exposes a blank sky. */
	.landscape-night { opacity: 0; transition: opacity var(--theme-duration) var(--theme-ease); }
	.photo-frame::after { opacity: 1; transition: opacity var(--theme-duration) var(--theme-ease); }
	.landscape-clouds, .landscape-foreground { transition: opacity var(--theme-duration) var(--theme-ease), filter var(--theme-duration) var(--theme-ease); }
	.foreground-depth { top: auto; bottom: 20%; height: 80%; transform: scale(.85); transform-origin: right bottom; }
	.landscape-foreground { object-position: right center; transform-origin: 50% 100%; animation: grass-breeze 1.9s ease-in-out infinite alternate; }
	@keyframes grass-breeze { from { transform: skewX(-1deg) rotate(-.2deg); } to { transform: skewX(1deg) rotate(.2deg); } }
	.landscape-clouds { animation: cloud-drift 15s ease-in-out infinite alternate; }
	@keyframes cloud-drift { from { transform: translate3d(-2%, 0, 0); } to { transform: translate3d(2%, .4%, 0); } }
	.motion-paused .landscape-layer { animation-play-state: paused; }
	.hero-bottom { position: absolute; z-index: 2; top: calc(100svh - 68px); left: clamp(24px, 6vw, 96px); right: 24px; display: flex; align-items: center; justify-content: flex-end; gap: 1rem; color: var(--editorial-ink); font-size: .8rem; font-weight: 600; }
	.motion-toggle { display: grid; place-items: center; flex: 0 0 44px; width: 44px; height: 44px; border: 1px solid rgb(25 61 50 / 25%); border-radius: 50%; color: var(--editorial-ink); background: rgb(255 248 226 / 85%); cursor: pointer; }
	.motion-toggle:hover { background: #fff8e2; }
	/* Swap the painting itself for moonlit artwork, without a scene-wide tint. */
	:global(.dark) .hero-scene { background: #03132f; }
	:global(.dark) .landscape-night { opacity: 1; }
	:global(.dark) .photo-frame::after { opacity: 0; }
	:global(.dark) .landscape-clouds { opacity: .2; filter: saturate(.3) brightness(.65); }
	:global(.dark) .landscape-foreground { filter: saturate(.55) brightness(.65); }
	:global(.dark) .hero-title { text-shadow: none; }
	:global(.dark) .cta { background: var(--editorial-olive); color: var(--editorial-paper); }
	:global(.dark) .motion-toggle { border-color: var(--editorial-line); background: var(--editorial-sage); }
	:global(.dark) .motion-toggle:hover { background: #304b3b; }
	:global(.dark) a:focus-visible, :global(.dark) button:focus-visible { outline-color: var(--editorial-olive); }
	@media (max-width: 768px) {
		.hero-copy { padding-top: 8rem; padding-bottom: 8rem; }
		.headline-display { font-size: clamp(2.7rem, 10vw, 5rem); }
		.hero-support { padding-top: 1.5rem; }
	}
	@media (max-height: 650px) and (min-width: 769px) {
		.headline-display { font-size: clamp(3rem, 8vh, 4.5rem); }
		.hero-copy { padding-top: 8rem; }
	}
	@media (prefers-reduced-motion: reduce) {
		.landscape-layer { animation: none; }
		.landscape-layer, .photo-frame::after { transition: none; }
	}
</style>
