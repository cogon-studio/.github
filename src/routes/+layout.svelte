<script lang="ts">
	import './layout.css';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { ModeWatcher, toggleMode, mode } from 'mode-watcher';
	import { onMount, setContext } from 'svelte';
	import { createHeroPreview } from '$lib/hero-preview.svelte';
	import { Button } from '$lib/components/ui/button/index.js';
	import { brandGuidelines } from '$lib/brand/guidelines.js';
	import { MoonIcon, SunIcon } from 'phosphor-svelte';
	import favicon from '$lib/assets/favicon.svg';

	let { children } = $props();
	let hasScrolled = $state(false);
	const isEditorial = $derived(page.route.id === '/');
	const preview = createHeroPreview();
	setContext('hero-preview', preview);

	function updateHeader() {
		hasScrolled = window.scrollY > 8;
	}

	onMount(() => {
		window.__cogonReleaseSplash?.();
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content={mode.current === 'dark' ? (isEditorial ? '#14251f' : '#0f160c') : (isEditorial ? '#f5f1df' : '#ffffff')} />
	<meta property="og:type" content="website" />
</svelte:head>

<ModeWatcher defaultMode="system" disableHeadScriptInjection disableTransitions={false} />
<svelte:window onscroll={updateHeader} />

<a
	href="#main"
	class="bg-primary text-primary-foreground fixed top-3 left-3 z-100 -translate-y-[180%] rounded-full px-3 py-2 font-medium transition-transform focus:translate-y-0"
>
	Skip to content
</a>

<div class:editorial-home={isEditorial} style:--editorial-serif={isEditorial ? `${preview.fonts[preview.fontIndex].family}, Georgia, serif` : undefined}>
<div class={`chrome ${hasScrolled ? 'is-scrolled' : ''}`}>
	<header>
		<div class="chrome-bar">
			<a href="{base}/" class="wordmark" aria-label="cogon.studio home">
				<img
					src="{base}/brand/cogon-studio-mark-transparent.png"
					alt=""
					width="36"
					height="36"
				/>
				{#if isEditorial}<span class="editorial-wordmark">cogon.studio</span>{:else}<span><strong>cogon</strong><small>studio</small></span>{/if}
			</a>

			<nav class="primary-nav" aria-label="Primary">
				<a href="{base}/#proud">Proud of</a>
				<a href="{base}/#products">Built</a>
				<a href="{base}/#contact">Contact</a>
			</nav>

			<div class="chrome-actions">
				<Button
					variant="ghost"
					size="icon"
					class="rounded-full"
					onclick={toggleMode}
					aria-label={mode.current === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
				>
					{#if mode.current === 'dark'}
						<SunIcon class="size-5" aria-hidden="true" />
					{:else}
						<MoonIcon class="size-5" aria-hidden="true" />
					{/if}
				</Button>
				{#if !isEditorial}
				<Button href="mailto:hello@cogon.studio?subject=Project%20inquiry" class="touch">
					Get in touch
				</Button>
				{/if}
			</div>
		</div>
	</header>
</div>

<main id="main">
	{@render children()}
</main>

<footer class="site-footer">
	<div class="footer-grid">
		<div>
			<p class="footer-mark">{#if isEditorial}<img src="{base}/brand/cogon-studio-mark-transparent.png" alt="" width="42" height="48" />{/if}cogon.studio</p>
			<p>In-house software development.</p>
		</div>
		<nav aria-label="Studio">
			<h2>Studio</h2>
			<a href="{base}/#proud">Proud of</a>
			<a href="{base}/#products">Built</a>
			<a href="{base}/#contact">Contact</a>
		</nav>
		<nav aria-label="Brand"><h2>Brand</h2><a href="{base}/brand-identity">/brand-identity</a></nav>
		<nav aria-label="Connect"><h2>GitHub</h2>
			<a href={brandGuidelines.contact.github} target="_blank" rel="noopener noreferrer">GitHub</a>
			<a href="mailto:{brandGuidelines.contact.email}">{brandGuidelines.contact.email}</a>
		</nav>
	</div>
	<p class="footer-legal">© {new Date().getFullYear()} cogon.studio</p>
</footer>
</div>

<style>
	.chrome {
		position: sticky;
		top: 0;
		z-index: 50;
	}

	header {
		background: color-mix(in srgb, var(--background) 92%, transparent);
		backdrop-filter: blur(16px);
		border-bottom: 1px solid transparent;
	}

	.is-scrolled header {
		border-bottom-color: var(--border);
	}

	.chrome-bar {
		display: flex;
		width: min(94%, 88rem);
		min-height: 4.5rem;
		margin-inline: auto;
		align-items: center;
		justify-content: space-between;
		gap: 1rem;
	}

	.wordmark {
		display: inline-flex;
		align-items: center;
		gap: 0.7rem;
		color: var(--foreground);
		text-decoration: none;
	}

	.wordmark img {
		width: 2.25rem;
		height: 2.25rem;
		border-radius: 0.7rem;
		background: var(--cogon-lime);
		object-fit: contain;
		padding: 0.15rem;
	}

	.wordmark strong,
	.wordmark small {
		display: block;
		font-family: var(--font-display);
		line-height: 1;
	}

	.wordmark strong {
		font-size: 1.05rem;
		font-weight: 800;
		letter-spacing: -0.04em;
	}

	.wordmark small {
		margin-top: 0.12rem;
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.01em;
	}

	.primary-nav {
		display: flex;
		gap: 1.5rem;
	}

	.primary-nav a {
		color: var(--foreground);
		font-size: 0.95rem;
		font-weight: 650;
		text-decoration: none;
	}

	.primary-nav a:hover {
		text-decoration: underline;
		text-underline-offset: 0.25em;
	}

	.chrome-actions {
		display: flex;
		align-items: center;
		gap: 0.35rem;
	}

	.chrome-actions :global(.touch) {
		height: 2.5rem;
		border-radius: 999px;
		background: var(--cogon-inverse);
		color: var(--cogon-on-inverse);
		padding-inline: 1rem;
		font-weight: 700;
	}

	:global(.dark) .chrome-actions :global(.touch) {
		background: var(--cogon-lime);
		color: var(--cogon-lime-ink);
	}

	.site-footer {
		background: var(--cogon-inverse);
		color: var(--cogon-on-inverse);
		padding: 4rem 0 2rem;
	}

	.footer-grid {
		display: grid;
		width: min(94%, 88rem);
		margin-inline: auto;
		gap: 2rem;
		grid-template-columns: 1.4fr 1fr;
	}

	.footer-mark {
		margin: 0 0 0.6rem;
		font-family: var(--font-display);
		font-size: 1.6rem;
		font-weight: 800;
		letter-spacing: -0.04em;
	}

	.site-footer h2 {
		margin: 0 0 0.8rem;
		font-size: 0.75rem;
		font-family: var(--font-mono);
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--cogon-lime);
	}

	.site-footer nav {
		display: flex;
		flex-direction: column;
		gap: 0.45rem;
	}

	.site-footer a {
		color: inherit;
		text-decoration: none;
	}

	.site-footer a:hover {
		color: var(--cogon-lime);
	}

	.footer-legal {
		width: min(94%, 88rem);
		margin: 2.5rem auto 0;
		padding-top: 1.25rem;
		border-top: 1px solid rgb(242 245 240 / 16%);
		color: rgb(242 245 240 / 72%);
		font-size: 0.8rem;
	}

	@media (max-width: 52rem) {
		.chrome-bar { flex-wrap: wrap; padding-block: 1rem; }
		.primary-nav { gap: 1rem; }
		.chrome-actions { margin-left: auto; }

		.footer-grid {
			grid-template-columns: 1fr;
		}
	}

	.editorial-home { position: relative; background: var(--editorial-paper); color: var(--editorial-ink); font-family: var(--editorial-sans); }
	.editorial-home .chrome { position: absolute; top: 0; inset-inline: 0; }
	.editorial-home header { background: transparent; border: 0; backdrop-filter: none; }
	.editorial-home .chrome-bar { width: auto; max-width: 1280px; margin-inline: auto; min-height: 120px; padding-inline: 0; }
	.editorial-home .chrome-bar, .editorial-home .footer-grid, .editorial-home .footer-legal { width: calc(100% - 2 * clamp(24px, 5.4vw, 80px)); }
	.editorial-home .wordmark { color: var(--editorial-ink); gap: 16px; }
	.editorial-home .wordmark img { width: 56px; height: 64px; background: transparent; padding: 0; border-radius: 0; }
	.editorial-wordmark { font: 400 38px/1 var(--editorial-serif); letter-spacing: -0.045em; }
	.editorial-home .primary-nav { gap: 56px; }
	.editorial-home .primary-nav { margin-left: auto; }
	.editorial-home .primary-nav a { color: var(--editorial-muted); text-shadow: none; font-size: 16px; font-weight: 400; }
	.editorial-home .chrome-actions { margin-left: 16px; }
	.editorial-home .chrome-actions :global(button) { width: 44px; height: 44px; color: var(--editorial-ink); cursor: pointer; }
	.editorial-home .chrome-actions :global(button:hover) { background: color-mix(in srgb, var(--editorial-ink) 10%, transparent); }
	.editorial-home .chrome a:focus-visible { outline: 2px solid var(--editorial-ink); outline-offset: 6px; }
	.editorial-home .site-footer { background: var(--editorial-sage); color: var(--editorial-muted); padding: clamp(40px, 5vw, 72px) 0; }
	.editorial-home .footer-grid { max-width: 1280px; grid-template-columns: 1.4fr .6fr .75fr 1fr; border-top: 0; padding-top: 0; gap: 40px; }
	.editorial-home .footer-mark { color: var(--editorial-ink); display: flex; align-items: center; gap: 12px; font: 400 34px/1 var(--editorial-serif); letter-spacing: -0.04em; }
	.editorial-home .footer-mark img { object-fit: contain; width: 42px; height: 48px; }
	.editorial-home .footer-grid > div > p:last-child { font-size: 13px; }
	.editorial-home .site-footer h2 { color: var(--editorial-earth); font: 500 11px/1.4 var(--editorial-sans); letter-spacing: .18em; }
	.editorial-home .site-footer nav { font-size: 14px; gap: 5px; }
	.editorial-home .site-footer a:hover { color: var(--editorial-olive); text-decoration: underline; text-underline-offset: 3px; }
	.editorial-home .footer-legal { max-width: 1280px; border: 0; color: var(--editorial-ink); font-size: 12px; margin-top: 28px; padding: 0; }
	@media (max-width: 52rem) {
		.editorial-home .chrome-bar { min-height: 88px; gap: 16px; flex-wrap: nowrap; }
		.editorial-wordmark { display: none; }
		.editorial-home .primary-nav { margin-left: auto; }
		.editorial-home .primary-nav { gap: 24px; }
		.editorial-home .chrome-actions { margin-left: 0; }
		.editorial-home .footer-grid { grid-template-columns: 1fr 1fr; gap: 30px; }
	}
	@media (max-width: 34rem) {
		.editorial-home .chrome-bar { padding-block: 22px; gap: 10px; }
		.editorial-home .wordmark img { width: 36px; height: 42px; }
		.editorial-wordmark { font-size: 30px; }
		.editorial-home .primary-nav { width: auto; justify-content: flex-end; gap: clamp(12px, 4vw, 24px); }
		.editorial-home .primary-nav a { padding-block: 8px; font-size: 14px; }
		.editorial-home .footer-grid { grid-template-columns: 1fr 1fr; column-gap: 20px; }
		.editorial-home .footer-grid > div, .editorial-home nav[aria-label='Connect'] { grid-column: 1 / -1; }
	}
	@media (max-width: 22.5rem) {
		.editorial-home .primary-nav { gap: 10px; }
		.editorial-home .primary-nav a { font-size: 12px; }
		.editorial-home .chrome-bar { gap: 8px; }
	}
</style>
