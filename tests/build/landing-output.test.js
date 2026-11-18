import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

// Inspect the actual prerendered pages: SSR-relative asset paths must not
// influence which route's chrome is rendered before client hydration.
const home = readFileSync(new URL('../../build/index.html', import.meta.url), 'utf8');
const brand = readFileSync(new URL('../../build/brand-identity.html', import.meta.url), 'utf8');

test('prerendered homepage includes editorial chrome on first paint', () => {
	const header = home.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
	const footer = home.match(/<footer\b[^>]*>([\s\S]*?)<\/footer>/)?.[1];
	assert.ok(header, 'homepage header exists');
	assert.ok(footer, 'homepage footer exists');
	assert.match(header, /editorial-wordmark/);
	assert.match(header, /Switch to (?:dark|light) theme/);
	assert.match(footer, /<img[^>]+cogon-studio-mark-transparent\.png/);
	assert.match(footer, /mailto:hello@cogon\.studio/);
});

test('brand page retains its own chrome and theme control', () => {
	const header = brand.match(/<header\b[^>]*>([\s\S]*?)<\/header>/)?.[1];
	assert.ok(header, 'brand header exists');
	assert.match(header, /Switch to (?:dark|light) theme/);
	assert.doesNotMatch(header, /editorial-wordmark/);
});

test('landing uses Gloock and animated cogon artwork without scroll parallax or preview controls', () => {
	assert.match(home, /class="hero-scene/);
	assert.doesNotMatch(home, /data-design=|--depth:|--scene-scale:/);
	assert.match(home, /--editorial-serif:[^>]*Gloock/);
	for (const layer of ['04-clear-sky', '05-clouds', '07-right-cogon']) {
		assert.ok(home.includes(`images/hero/parallax/${layer}.png`), `${layer} is rendered before hydration`);
	}
	assert.match(home, /role="img" aria-label="Painted rolling hills/);
	assert.match(home, /Pause motion/);
	assert.doesNotMatch(home, /images\/hero\/parallax\/(?:02-meadow|03-foreground|06-meadow-edge)\.png/);
	assert.doesNotMatch(home, /aria-label="(?:Hero preview|Hero design|Hero image|Heading font)"/);
});

test('hero retains one accessible headline with the requested opening line without a repeated brand signature', () => {
	const headings = [...home.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/g)];
	assert.equal(headings.length, 1, 'hero has one semantic heading');
	const lines = headings[0][1].split(/<br\s*\/?\s*>/).map(line => line.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim());
	assert.deepEqual(lines, ['We build our', 'own software.']);
	assert.doesNotMatch(home, /class="brand-line/);
});
