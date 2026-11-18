<script lang="ts">
	import { base } from '$app/paths';
	import { QrCodeIcon } from 'phosphor-svelte';
	const appStoreUrl = 'https://apps.apple.com/app/id6813891160';
	let showQr = $state(false);
</script>

<div class="download-actions">
	<a class="store-link" href={appStoreUrl} target="_blank" rel="noopener noreferrer" aria-label="Download Local Git on the App Store (opens in a new tab)">
		<img src={`${base}/images/editorial/download-appstore.png`} width="1292" height="500" alt="Download on the App Store" />
	</a>
	<button type="button" class="qr-toggle" aria-expanded={showQr} aria-controls="local-git-qr" onclick={() => { showQr = !showQr; }}>
		<QrCodeIcon size={24} aria-hidden="true" /> {showQr ? 'Hide QR code' : 'Scan to download'}
	</button>
</div>
<div id="local-git-qr" class="qr-panel" hidden={!showQr}>
	<img src={`${base}/images/editorial/local-git-app-store-qr.svg`} width="224" height="224" alt="QR code linking to Local Git on the App Store" />
	<p>Scan with your iPhone camera to open Local Git in the App Store.</p>
</div>

<style>
	.download-actions { display: flex; align-items: center; flex-wrap: wrap; gap: .75rem; margin-top: 1.5rem; }
	.store-link { display: inline-flex; flex-shrink: 0; }
	.store-link img { display: block; width: 155px; height: 60px; object-fit: contain; }
	.qr-toggle { display: inline-flex; align-items: center; justify-content: center; gap: .5rem; min-height: 48px; padding: .65rem .85rem; border: 1px solid var(--editorial-line); border-radius: .5rem; background: var(--editorial-sage); color: var(--editorial-ink); font: 550 .875rem/1.3 var(--editorial-sans); cursor: pointer; }
	.qr-toggle:hover { border-color: var(--editorial-olive); }
	a, button { touch-action: manipulation; }
	a:focus-visible, button:focus-visible { outline: 2px solid var(--editorial-olive); outline-offset: 5px; }
	.qr-panel { margin-top: 1rem; padding: 1.25rem; width: min(100%, 19rem); border: 1px solid var(--editorial-line); border-radius: .75rem; background: var(--editorial-sage); }
	.qr-panel img { display: block; width: 224px; max-width: 100%; height: auto; margin-inline: auto; background: white; }
	.qr-panel p { margin: .75rem 0 0; color: var(--editorial-ink); font-size: .875rem; line-height: 1.5; text-align: center; }
</style>
