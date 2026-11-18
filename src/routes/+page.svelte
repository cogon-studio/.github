<script lang="ts">
	import ScrollHero from '$lib/components/scroll-hero.svelte';
	import LocalGitDownload from '$lib/components/local-git-download.svelte';
	import { base } from '$app/paths';
	import { ArrowRightIcon } from 'phosphor-svelte';
	import { brandGuidelines } from '$lib/brand/guidelines.js';

	const siteUrl = 'https://cogon.studio/';
	const title = 'cogon.studio — In-house software';
	const description = 'cogon.studio designs, builds, and runs its own software.';


	const products = [
		{
			name: 'Lean Photos',
			width: 1586,
			height: 992,
			platform: 'iOS',
			features: [
				'Personal media stays on the device',
				'Camera Roll is Keep or Clear',
				'Screenshots and recordings stay separate',
				'Clear can be undone until commit',
				'Commit sends items to Recently Deleted',
				'Groups, scoring, Top 3, and lean-vision'
			],
			tags: ['iOS 26 glass', 'Photos permission', 'Keep / Clear', 'On This Day', 'lean-vision'],
			image: `${base}/images/editorial/lean-photos-lineup.png`,
			alt: 'Three black-framed iPhones showing Lean Photos’ Home, Stats, and photo review screens on a pale sage background.',
			href: 'https://leanphotos.cogon.studio',
		},
		{
			name: 'Local Git',
			width: 1586,
			height: 992,
			platform: 'iOS 26',
			features: [
				'Links an On My iPhone folder',
				'Syncs a repository you can push to',
				'Commits, integrates, and pushes',
				'No force-push or rebase',
				'Conflicts wait for your choice',
				'Same sync from Apple Shortcuts'
			],
			tags: ['On My iPhone', 'GitHub', 'Shortcuts', 'Stable capture', 'Recovery'],
			image: `${base}/images/editorial/local-git-angled.png`,
			alt: 'Three angled iPhones presenting Local Git’s setup, repository sync, and recovery screens on a pale sage background.',
			href: 'https://localgit.cogon.studio',
		},
		{
			name: 'Podspace',
			width: 1490,
			height: 1054,
			platform: 'Desktop',
			features: [
				'Websites become separate windows',
				'Apps live in Spaces',
				'Profiles keep accounts apart',
				'A catalog of web apps is included',
				'Any URL can be added'
			],
			tags: ['Spaces', 'Profiles', 'Catalog', 'Custom URL', 'Multi-account'],
			image: `${base}/images/editorial/podspace.webp`,
			alt: 'Interface study of Podspace on a laptop, with Spaces, Profiles, and Catalog navigation.',
			href: 'https://podspace.cogon.studio',
		}
	] as const;

	const points = [
		{
			index: '01',
			title: 'In-house',
			detail: 'The same team designs, builds, and ships.'
		},
		{
			index: '02',
			title: 'Our products',
			detail: 'We build the studio’s own software.'
		},
		{
			index: '03',
			title: 'After launch',
			detail: 'We keep running what we ship.'
		}
	] as const;

	const jsonLd = {
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'Organization',
				'@id': `${siteUrl}#organization`,
				name: brandGuidelines.brand,
				url: siteUrl,
				email: brandGuidelines.contact.email,
				description,
				slogan: brandGuidelines.tagline
			},
			{
				'@type': 'WebSite',
				'@id': `${siteUrl}#website`,
				url: siteUrl,
				name: brandGuidelines.brand,
				publisher: { '@id': `${siteUrl}#organization` },
				description
			}
		]
	};
</script>

<svelte:head>
	<title>{title}</title>
	<meta name="description" content={description} />
	<meta name="robots" content="index,follow" />
	<link rel="canonical" href={siteUrl} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={description} />
	<meta property="og:url" content={siteUrl} />
	<meta property="og:site_name" content="cogon.studio" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={title} />
	<meta name="twitter:description" content={description} />
	{@html `<script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`}
</svelte:head>

<div class="editorial-home">
	<ScrollHero />

	<section class="pride" id="proud" aria-labelledby="proud-title">
		<div class="pride-content">
		<p class="eyebrow">What we're proud of</p>
		<h2 id="proud-title">The work stays here.</h2>
		<p class="studio-intro">One team designs, builds, and keeps the software. Nothing is handed out.</p>
		<ul class="principles">
			{#each points as item}
				<li><span class="slash" aria-hidden="true">/</span><div><h3>{item.title}.</h3><p>{item.detail}</p></div></li>
			{/each}
		</ul>

		</div>
	</section>

	<section class="products" id="products" aria-labelledby="products-title">
		<p class="eyebrow">In the studio</p>
		<h2 id="products-title">What we built.</h2>
		<ul class="product-list">
			{#each products as product, index}
				<li class:reverse={index === 1}>
					<figure>
						<img src={product.image} alt={product.alt} width={product.width} height={product.height} loading="lazy" />
					</figure>
					<div class="product-copy">
						<h3>{product.name} <span>— {product.platform}</span></h3>
						<ul class="features">{#each product.features as feature}<li>{feature}{feature.endsWith('.') ? '' : '.'}</li>{/each}</ul>
						<ul class="tags">{#each product.tags as tag}<li>{tag}</li>{/each}</ul>
						<a class="text-link details" href={product.href} target="_blank" rel="noopener noreferrer" aria-label={`Details about ${product.name} (opens in a new tab)`}>Details <ArrowRightIcon size={20} aria-hidden="true" /></a>
						{#if product.name === 'Local Git'}<LocalGitDownload />{/if}
					</div>
				</li>
			{/each}
		</ul>
	</section>


	<section class="contact" id="contact" aria-labelledby="contact-title">
		<div><p class="eyebrow">Contact for collaboration</p><h2 id="contact-title">Let’s build together.</h2><a class="email text-link" href="mailto:hello@cogon.studio">hello@cogon.studio</a></div>
		<a class="cta" href="mailto:hello@cogon.studio?subject=Collaboration">Get in touch <ArrowRightIcon size={20} aria-hidden="true" /></a>
	</section>
</div>

<style>
	.editorial-home { width: 100%; color: var(--editorial-muted); font-family: var(--editorial-sans); font-size: clamp(1rem, 1.48vw, 1.375rem); line-height: 1.4; }
	.pride-content, .products, .contact { width: min(1280px, calc(100% - 2 * clamp(24px, 5.4vw, 80px))); margin-inline: auto; }
	section { scroll-margin-top: 2rem; }
	.eyebrow { color: var(--editorial-earth); margin: 0 0 1.4rem; font-size: clamp(.65rem, .78vw, .75rem); font-weight: 600; letter-spacing: .18em; text-transform: uppercase; }
	h2, h3 { color: var(--editorial-ink); font-family: var(--editorial-serif); font-weight: 400; letter-spacing: .005em; }
	h2 { margin: 0; font-size: clamp(2.9rem, 5vw, 4.5rem); line-height: 1.05; }
	.cta { display: inline-flex; justify-content: center; align-items: center; gap: 1.4rem; padding: 1.1rem 1.8rem; background: var(--editorial-olive); color: var(--editorial-paper); font-size: clamp(.875rem, 1.2vw, 1.125rem); font-weight: 550; text-decoration: none; }
	.text-link { color: var(--editorial-earth); font-weight: 550; text-decoration: underline; text-underline-offset: .25em; text-decoration-thickness: 1px; }
	a { touch-action: manipulation; }
	a:focus-visible { outline: 2px solid var(--editorial-olive); outline-offset: 5px; }
	.pride { position: relative; z-index: 1; padding-top: clamp(4rem, 7vw, 6rem); background: var(--editorial-paper); }
	.pride-content { position: relative; padding-bottom: 4rem; border-bottom: 1px solid var(--editorial-line); }
	.pride .eyebrow, .products .eyebrow, .contact .eyebrow { margin-bottom: .8rem; }
	.studio-intro { margin: .8rem 0 3.6rem; }
	.principles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 3rem; padding: 0; margin: 0; list-style: none; }
	.principles li { display: flex; gap: 1.4rem; }
	.slash { font-family: var(--editorial-serif); color: var(--editorial-earth); font-size: 2rem; line-height: 1; }
	.principles h3 { font-size: clamp(1.75rem, 2.6vw, 2.4rem); line-height: 1; margin: 0 0 .55rem; }
	.principles p { max-width: 18ch; margin: 0; }
	.products { padding-top: 4rem; }
	.product-list { list-style: none; padding: 0; margin: 3.75rem 0 0; display: grid; gap: 3.75rem; }
	.product-list > li { display: grid; grid-template-columns: 1.4fr 1fr; gap: clamp(2rem, 4vw, 3.5rem); align-items: start; }
	.product-list > li.reverse { grid-template-columns: 1fr 1.2fr; }
	.reverse figure { grid-column: 2; grid-row: 1; }
	.reverse .product-copy { grid-column: 1; grid-row: 1; }
	figure { min-width: 0; margin: 0; }
	figure img { display: block; width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; }
	.product-list > li:last-child figure img { aspect-ratio: 16 / 10; }
	.product-copy { padding-top: 1.6rem; min-width: 0; }
	.product-copy h3 { margin: 0 0 1.3rem; font-size: clamp(2rem, 3.5vw, 3.25rem); line-height: 1.1; }
	.product-copy h3 span { white-space: nowrap; }
	.features { padding: 0; margin: 0; list-style: none; }
	.features li { display: inline; }
	.features li + li::before { content: ' '; }
	.tags { display: flex; flex-wrap: wrap; gap: .35rem 0; list-style: none; padding: 0; margin: 2rem 0; color: var(--editorial-olive); }
	.tags li:not(:last-child)::after { content: '/'; margin-inline: .85rem; }
	.details { display: inline-flex; gap: .7rem; align-items: center; }
	.contact { display: flex; align-items: end; justify-content: space-between; gap: 2rem; margin-top: 4.5rem; margin-bottom: 4rem; padding-block: 3rem 4rem; border-top: 1px solid var(--editorial-line); }
	.contact h2 { margin-bottom: .8rem; }
	.email { display: inline-block; font-size: clamp(1.1rem, 2.2vw, 2rem); }
	@media (max-width: 48rem) {
		.principles { grid-template-columns: 1fr; gap: 2rem; }
		.principles p { max-width: none; }
		.studio-intro { margin-bottom: 2.5rem; }
		.product-list > li, .product-list > li.reverse { grid-template-columns: 1fr; gap: 1rem; }
		.reverse figure, .reverse .product-copy { grid-column: auto; grid-row: auto; }
		.product-copy { padding-top: .6rem; }
		.product-copy h3 { font-size: clamp(2rem, 6.7vw, 3rem); }
		.tags { margin-block: 1.5rem; }
		.contact { align-items: start; flex-direction: column; padding-bottom: 3rem; }
		.contact h2 { font-size: clamp(2.7rem, 8vw, 4rem); }
	}
</style>
