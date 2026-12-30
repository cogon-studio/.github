<script lang="ts">
	import { base } from '$app/paths';
	import OwlPreview from '$lib/components/owl-preview.svelte';

	const source = 'https://github.com/cogon-studio/owlhelper';
	const tap = 'https://github.com/thanhhoa214/homebrew-owlhelper';
	const download = `${tap}/releases/download/v1.0.2/OwlHelper-1.0.2.dmg`;
	const title = 'OwlHelper for Mac | cogon.studio';
	const description = 'OwlHelper is a free, open-source macOS menu bar app that dims bright PDFs, slides and web pages in Dark Mode. It processes each display locally.';
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<link rel="canonical" href="https://cogon.studio/owlhelper/" />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content="https://cogon.studio/owlhelper/" />
</svelte:head>

<article>
	<header>
		<div>
			<p class="label"><img src="{base}/owlhelper/owl.svg" alt="" width="30" height="28" /> OwlHelper for Mac</p>
			<h1>Dim the page.<br />Keep the rest.</h1>
			<p class="intro">A white PDF can light up your whole desk. OwlHelper finds large bright areas in Dark Mode and softens them while leaving the rest of your screen alone.</p>
			<div class="links">
				<a class="download" href={download}>Download 1.0.2 for Mac</a>
				<a href="#install">Install with Homebrew</a>
			</div>
			<p class="meta">Free and <a href={source}>open source</a> under the <a href={`${source}/blob/main/LICENSE`}>MIT license</a>.<br />macOS 14+ · Apple silicon and Intel</p>
		</div>
		<OwlPreview interactive />
	</header>

	<section aria-labelledby="modes">
		<h2 id="modes">Two ways to turn down the glare</h2>
		<div>
			<p><strong>Dim</strong> softens the white background of a document, slide or web page. Use the strength slider in the menu bar to find a comfortable level.</p>
			<p><strong>Invert</strong> turns a white page dark and black text light. It also reverses colors in photos, charts and video inside the detected area. Choose Dim when color matters.</p>
			<p>OwlHelper checks each display separately. Auto refresh speeds up to 30 Hz on the display you scroll, then drops to 1 Hz. Unchanged frames skip drawing.</p>
			<p>Switch apps and OwlHelper checks the new window right away. When you switch back, it can reuse the last matching layout while drawing fresh pixels.</p>
		</div>
	</section>

	<section id="install">
		<h2>Install OwlHelper</h2>
		<div>
			<p>Open the <a href={download}>signed and notarized DMG</a> and drag OwlHelper into Applications. If you use <a href={tap}>Homebrew</a>, run this command instead.</p>
			<pre><code>brew install --cask thanhhoa214/owlhelper/owlhelper</code></pre>
			<p>Open OwlHelper, switch your Mac to Dark Mode and click the owl in the menu bar. Allow Screen Recording in System Settings under Privacy &amp; Security. Quit and reopen the app if prompted.</p>
			<a href={`${tap}/releases`}>Release notes and checksums ↗</a>
		</div>
	</section>

	<section>
		<h2>Why screen access?</h2>
		<div>
			<p>OwlHelper needs to see the pixels on your displays to find bright areas. It processes frames in memory on your Mac. It never saves or uploads them.</p>
			<p>OwlHelper is open source. You can inspect <a href={`${source}/blob/main/Sources/main.swift`}>how screen capture works</a>, review the <a href={`${source}/blob/main/Sources/Mask.msl`}>pixel filter</a> or <a href={`${source}#build-from-source`}>build the app yourself</a>.</p>
			<p>The switch at the top of the menu stops capture. You can also revoke access in System Settings.</p>
			<div class="links">
				<a href={source}>View source on GitHub ↗</a>
				<a href={`${source}/issues`}>Report an issue ↗</a>
			</div>
		</div>
	</section>
</article>

<style>
	article { width: min(92%, 78rem); margin: 0 auto; padding-bottom: 4rem; }
	header, section { display: grid; gap: 5%; align-items: center; padding: clamp(3rem, 7vw, 6rem) 0; }
	header { grid-template-columns: 1fr 1fr; }
	.label, .links { display: flex; gap: 1rem; align-items: center; flex-wrap: wrap; }
	.label, .meta, pre { font: 500 0.875rem/1.6 var(--font-mono); }
	.label { text-transform: uppercase; letter-spacing: 0.09em; color: var(--cogon-ink); }
	.label img { background: var(--cogon-lime); width: 3rem; padding: 0.5rem; border-radius: 0.85rem; }
	h1, h2 { font-weight: 800; letter-spacing: -0.05em; text-wrap: balance; }
	h1 { font-size: clamp(2.4rem, 5.4vw, 4.7rem); line-height: 1; text-transform: uppercase; margin: 1.4rem 0; }
	h2 { font-size: clamp(2rem, 3.5vw, 3.25rem); line-height: 1.07; }
	.intro { max-width: 45ch; font-size: clamp(1.1rem, 1.5vw, 1.3rem); margin-bottom: 2rem; }
	.meta { margin-top: 1rem; color: var(--cogon-muted); font-size: 0.8rem; }
	a { font-weight: 750; text-decoration: underline; text-underline-offset: 0.24em; }
	a:hover { text-decoration-thickness: 2px; }
	.download { padding: 1rem 1.45rem; border-radius: 2rem; text-decoration: none; background: var(--cogon-lime); color: var(--cogon-lime-ink); }
	.download:hover { filter: brightness(0.94); }
	section { grid-template-columns: 2fr 3fr; align-items: start; border-top: 1px solid var(--cogon-line); padding: 3rem 0; scroll-margin-top: 5rem; }
	section > div { min-width: 0; }
	section p { font-size: 1.08rem; line-height: 1.7; margin: 0 0 1.25rem; }
	pre { padding: 1.2rem; color: var(--cogon-lime); background: var(--cogon-inverse); border-radius: 1rem; white-space: pre-wrap; overflow-wrap: anywhere; margin-bottom: 1.25rem; }
	@media (max-width: 54rem) {
		header, section { grid-template-columns: minmax(0, 1fr); gap: 1.75rem; }
		h1 { font-size: clamp(2.25rem, 9.6vw, 4.5rem); }
	}
</style>
