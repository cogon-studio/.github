import { base } from '$app/paths';

const images = [
	{ id: 'limestone', label: 'Warm limestone', src: `${base}/images/hero/cogon-limestone.webp`, alt: 'Delicate sunlit grass stems against pale warm limestone.' },
	{ id: 'meadow', label: 'Morning meadow', src: `${base}/images/hero/cogon-meadow.webp`, alt: 'Silvery cogon seed heads in a green meadow with mist over distant hills.' },
	{ id: 'dunes', label: 'Coastal dunes', src: `${base}/images/hero/cogon-dunes.webp`, alt: 'Fine cogon stems in soft late-afternoon light above coastal dunes.' },
	{ id: 'silver', label: 'Silver close-up', src: `${base}/images/hero/cogon-silver.webp`, alt: 'Three fine silvery cogon seed heads against a softly blurred sage meadow.' }
] as const;

const fonts = [
	{ id: 'cormorant', label: 'Cormorant Garamond', family: '"Cormorant Garamond"' },
	{ id: 'instrument', label: 'Instrument Serif', family: '"Instrument Serif"' },
	{ id: 'newsreader', label: 'Newsreader', family: '"Newsreader"' },
	{ id: 'fraunces', label: 'Fraunces', family: '"Fraunces"' },
	{ id: 'garamond', label: 'EB Garamond', family: '"EB Garamond"' },
	{ id: 'caslon', label: 'Libre Caslon Display', family: '"Libre Caslon Display"' },
	{ id: 'bodoni', label: 'Bodoni Moda', family: '"Bodoni Moda"' },
	{ id: 'lora', label: 'Lora', family: '"Lora"' },
	{ id: 'playfair', label: 'Playfair Display', family: '"Playfair Display"' },
	{ id: 'gloock', label: 'Gloock', family: '"Gloock"' }
] as const;

const designs = [
	{ id: 'expand', label: 'Converge', description: 'The headline and photograph move toward each other and overlap.' },
	{ id: 'rise', label: 'Rising overlap', description: 'The photograph rises to meet the moving headline.' },
	{ id: 'curtain', label: 'Woven edge', description: 'Letters cross the photograph’s moving edge.' },
	{ id: 'window', label: 'Centered union', description: 'The headline and landscape meet in one centered composition.' },
	{ id: 'panorama', label: 'Drift together', description: 'Gentle opposing motion brings the headline into the photograph.' }
] as const;

// Created per layout instance rather than shared across SSR requests.
export function createHeroPreview() {
	let imageIndex = $state(2);
	let fontIndex = $state(9);
	let designIndex = $state(4);
	let replayVersion = $state(0);
	let shortcutsEnabled = $state(false);
	return {
		images, fonts, designs,
		get designIndex() { return designIndex; },
		set designIndex(value: number) { if (Number.isInteger(value) && value >= 0 && value < designs.length) designIndex = value; },
		get replayVersion() { return replayVersion; },
		replay() { replayVersion += 1; },
		get imageIndex() { return imageIndex; },
		set imageIndex(value: number) { if (Number.isInteger(value) && value >= 0 && value < images.length) imageIndex = value; },
		get fontIndex() { return fontIndex; },
		set fontIndex(value: number) { if (Number.isInteger(value) && value >= 0 && value < fonts.length) fontIndex = value; },
		get shortcutsEnabled() { return shortcutsEnabled; },
		set shortcutsEnabled(value: boolean) { shortcutsEnabled = value; },
		nextImage() { imageIndex = (imageIndex + 1) % images.length; },
		nextFont() { fontIndex = (fontIndex + 1) % fonts.length; },
		restore() {
			try {
				const saved = JSON.parse(localStorage.getItem('cogon-hero-preview-v2') || 'null');
				if (!saved) return;
				const image = images.findIndex(item => item.id === saved.image);
				const font = fonts.findIndex(item => item.id === saved.font);
				const design = designs.findIndex(item => item.id === saved.design);
				if (image >= 0) imageIndex = image;
				if (font >= 0) fontIndex = font;
				if (design >= 0) designIndex = design;
				if (typeof saved.shortcuts === 'boolean') shortcutsEnabled = saved.shortcuts;
			} catch { /* Preview works when storage is blocked or invalid. */ }
		},
		persist() {
			try { localStorage.setItem('cogon-hero-preview-v2', JSON.stringify({ image: images[imageIndex].id, font: fonts[fontIndex].id, design: designs[designIndex].id, shortcuts: shortcutsEnabled })); }
			catch { /* Storage is optional. */ }
		}
	};
}

export type HeroPreview = ReturnType<typeof createHeroPreview>;
