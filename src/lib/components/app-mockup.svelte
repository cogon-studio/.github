<script lang="ts">
	let { name, screenshots = [] }: { name: string; screenshots?: string[] } = $props();
</script>

<div class="mockup" role="group" aria-label={`${name}: three iPhone screenshot previews`}>
	{#each [0, 1, 2] as index}
		<div class="phone">
			<div class="screen">
				{#if screenshots[index]}
					<img src={screenshots[index]} alt={`${name} screenshot ${index + 1}`} loading="lazy" width="393" height="852" />
				{:else}
					<div class="placeholder"><span class="number">0{index + 1}</span><span>{name}</span><small>Screenshot coming soon</small></div>
				{/if}
			</div>
			<span class="island" aria-hidden="true"></span>
		</div>
	{/each}
</div>

<style>
	.mockup { container-type: inline-size; display: flex; justify-content: center; align-items: center; gap: 5%; aspect-ratio: 16 / 10; padding: 7%; background: linear-gradient(145deg, var(--editorial-sun), var(--editorial-sage) 65%); overflow: hidden; }
	.phone { position: relative; flex: 0 0 25%; aspect-ratio: 393 / 852; padding: 1%; border-radius: 4cqw; background: var(--editorial-ink); box-shadow: 0 1.5cqw 2.5cqw rgb(25 61 50 / 16%); }
	.phone:nth-child(2) { transform: translateY(-3%); }
	.screen { height: 100%; border-radius: 3.2cqw; overflow: hidden; background: var(--editorial-paper); }
	.screen img { width: 100%; height: 100%; object-fit: contain; display: block; }
	.island { position: absolute; top: 3%; left: 34%; width: 32%; height: 2.5%; background: var(--editorial-ink); border-radius: 9px; }
	.placeholder { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 2cqw; padding: 8%; text-align: center; color: var(--editorial-muted); font: 500 2cqw/1.4 var(--editorial-sans); }
	.number { font: 400 7cqw/1 var(--editorial-serif); color: #758365; }
	small { font-size: 1.5cqw; font-weight: 400; }
</style>
