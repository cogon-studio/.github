import assert from 'node:assert/strict';
import test from 'node:test';
import { getPreviewShortcut, getHeroProgress } from '../src/lib/hero-preview-logic.js';

test('punctuation shortcuts switch only the requested preview setting', () => {
	assert.equal(getPreviewShortcut({ key: '.' }), 'image');
	assert.equal(getPreviewShortcut({ key: ',' }), 'font');
	assert.equal(getPreviewShortcut({ key: 'a' }), null);
});

test('typing and native controls keep their punctuation keys', () => {
	for (const key of ['.', ',']) {
		assert.equal(getPreviewShortcut({ key, target: { closest: () => ({}) } }), null);
	}
});

test('modified, held, composing, or already handled keys do not change the preview', () => {
	for (const flag of ['ctrlKey', 'metaKey', 'altKey', 'shiftKey', 'repeat', 'isComposing', 'defaultPrevented']) {
		assert.equal(getPreviewShortcut({ key: '.', [flag]: true }), null, flag);
	}
});

test('image expansion is bounded before, during, and after its scroll scene', () => {
	assert.equal(getHeroProgress({ top: 100, height: 1800, viewport: 1000 }), 0);
	assert.equal(getHeroProgress({ top: -400, height: 1800, viewport: 1000 }), .5);
	assert.equal(getHeroProgress({ top: -1200, height: 1800, viewport: 1000 }), 1);
});

test('a scene shorter than its viewport remains static', () => {
	assert.equal(getHeroProgress({ top: -40, height: 800, viewport: 1000 }), 0);
});
