import test from 'node:test';
import assert from 'node:assert/strict';
import { getHeroGeometry } from '../src/lib/hero-designs.js';

const designs = ['expand', 'rise', 'curtain', 'window', 'panorama'];
/** @param {{left:number, top:number, width:number, height:number}} a @param {{left:number, top:number, width:number, height:number}} b */
const overlaps = (a, b) => a.left < b.left + b.width && a.left + a.width > b.left && a.top < b.top + b.height && a.top + a.height > b.top;

test('all merge transitions preserve visible text and a bounded photograph across the whole stage width', () => {
	for (const id of designs) {
		for (const progress of [0, .1, .3, .5, .7, .9, 1]) {
			const geometry = getHeroGeometry(id, progress);
			assert.equal(geometry.copyOpacity, 1, id);
			for (const box of [geometry.frame, geometry.headline]) {
				assert.ok(Object.values(box).every(Number.isFinite), id);
				assert.ok(box.left >= 0 && box.top >= 0 && box.width > 0 && box.height > 0, id);
				assert.ok(box.left + box.width <= 100 && box.top + box.height <= 100, id);
			}
			assert.ok(geometry.frame.width <= 100 && geometry.frame.height <= 76, id);
			assert.ok(geometry.frame.top + geometry.frame.height <= 76, 'support band stays clear: ' + id);
		}
	}
});

test('headline and photo both move into a shared composition for all five designs', () => {
	for (const id of designs) {
		const start = getHeroGeometry(id, 0);
		const end = getHeroGeometry(id, 1);
		assert.notDeepEqual(start.frame, end.frame, id);
		assert.equal(end.frame.left, 0, id);
		assert.equal(end.frame.width, 100, id);
		assert.ok(end.headline.left >= end.frame.left && end.headline.left + end.headline.width <= 100, id);
		assert.ok(end.headline.top >= end.frame.top && end.headline.top + end.headline.height <= end.frame.top + end.frame.height, id);
		assert.ok(start.headline.left !== end.headline.left || start.headline.top !== end.headline.top, id);
		assert.ok(overlaps(end.frame, end.headline), id);
	}
	for (const progress of [0, .5, 1]) {
		assert.equal(new Set(designs.map((id) => JSON.stringify(getHeroGeometry(id, progress)))).size, 5);
	}
});

test('merge geometry clamps scroll bounds and invalid progress without disappearing', () => {
	for (const id of designs) {
		assert.deepEqual(getHeroGeometry(id, -1), getHeroGeometry(id, 0));
		assert.deepEqual(getHeroGeometry(id, 2), getHeroGeometry(id, 1));
		assert.deepEqual(getHeroGeometry(id, NaN), getHeroGeometry(id, 0));
	}
});
