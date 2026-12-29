<script lang="ts">
	let { interactive = false } = $props();
	let effect = $state('Dim');
</script>

<figure>
	<svg viewBox="0 0 600 375" role="img" aria-label={interactive
		? `Example of a bright document in a dark reader with OwlHelper set to ${effect}`
		: 'A document before and after OwlHelper inverts the page. The dark toolbar stays the same.'}>
		<defs>
			<linearGradient id="grove" x2="1" y2="1">
				<stop stop-color="#163300"/><stop offset="1" stop-color="#365d21"/>
			</linearGradient>
			<g id="sheet">
				<rect x="140" y="88" width="420" height="252" fill="#fff"/>
				<text x="166" y="125" font-size="11" font-family="monospace" letter-spacing="2" fill="#43534a">FIELD NOTES  /  07</text>
				<text x="165" y="168" font-family="Georgia,serif" font-size="37" fill="#101713">After sunset</text>
				<path d="M166 190H532" stroke="#b4b8b6"/>
				<path d="M169 215H350M169 231H367M169 247H338M169 263H359M169 279H273M169 308H332"
					stroke="#505554" stroke-width="6" stroke-linecap="round"/>
				<circle cx="472" cy="260" r="54" fill="#dd6526"/>
				<path d="M451 216a50 50 0 0 0 63 73 50 50 0 1 1-63-73Z" fill="#191f22"/>
			</g>
			<clipPath id="right-page"><rect x="350" y="88" width="210" height="252"/></clipPath>
		</defs>
		<rect width="600" height="375" fill="url(#grove)"/>
		<rect x="35" y="32" width="530" height="316" rx="15" fill="#0f160c"/>
		<rect x="40" y="37" width="520" height="303" rx="11" fill="#222b23"/>
		<g fill="#a7b6a9"><circle cx="60" cy="62" r="5"/><circle cx="76" cy="62" r="5"/><circle cx="92" cy="62" r="5"/></g>
		<text x="300" y="67" text-anchor="middle" font-weight="600" fill="#e2ece2" font-size="14">Field notes.pdf</text>
		<g transform="translate(508 48) scale(1.3)" fill="none" stroke="#9fe870" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">
			<path d="M3 8 1.8 2l5.7 2.2Q12 1.7 16.5 4.2L22.2 2 21 8M3 13q1.6 6 9 7.2 7.4-1.2 9-7.2"/>
			<circle cx="6.6" cy="10.5" r="4.3"/><circle cx="17.4" cy="10.5" r="4.3"/>
			<path d="M11 10h2M1 9.5h1.3m19.4 0H23M6.9 10v1m10.2-1v1M10.8 14.5l1.2 1.4 1.2-1.4"/>
		</g>
		<path d="M40 87H560" stroke="#445044"/>
		<rect x="56" y="106" width="68" height="54" rx="6" fill="#344334" stroke="#9fe870" stroke-width="2"/>
		<path d="M68 120H98M68 131H109M68 142H91" stroke="#c2cfc1" stroke-width="4"/>
		{#each [178, 249] as y}
			<rect x="56" {y} width="68" height="54" rx="6" fill="#39433a"/>
			<path d="M68 14H98M68 25H109M68 36H91" transform={`translate(0 ${y})`} stroke="#7b8c7c" stroke-width="4"/>
		{/each}
		<use href="#sheet" class:dim={interactive && effect === 'Dim'} class:invert={interactive && effect === 'Invert'}/>
		{#if !interactive}
			<use href="#sheet" clip-path="url(#right-page)" class="invert"/>
			<path d="M350 82V346" stroke="#9fe870" stroke-width="3"/>
		{/if}
	</svg>
	{#if interactive}
		<figcaption>
			<span>Try the preview</span>
			<div role="group" aria-label="Preview effect">
				{#each ['Off', 'Dim', 'Invert'] as choice}
					<button aria-pressed={choice === effect} onclick={() => effect = choice}>{choice}</button>
				{/each}
			</div>
		</figcaption>
	{/if}
</figure>

<style>
	svg { display: block; width: 100%; border-radius: 1.5rem; }
	.dim { filter: brightness(60%); }
	.invert { filter: invert(1); }
	figcaption, div { display: flex; align-items: center; gap: 0.2rem; }
	figcaption { flex-wrap: wrap; gap: 0.6rem; justify-content: space-between; margin-top: 1rem; font-size: 0.875rem; font-weight: 650; }
	div { background: var(--cogon-sage); padding: 0.25rem; border-radius: 2rem; }
	button { padding: 0.5rem 0.9rem; cursor: pointer; border-radius: 2rem; }
	button[aria-pressed="true"] { color: var(--cogon-lime-ink); background: var(--cogon-lime); }
</style>
