/** @typedef {{left:number, top:number, width:number, height:number}} Box */

// All coordinates are percentages of the stage. The bottom quarter is reserved
// for the supporting copy and links, outside the photographic composition.
const compositions = {
	expand: { photo: [61, 8, 37, 66], end: [0, 4, 100, 72], title: [4, 6], titleEnd: [12, 13] },
	rise: { photo: [48, 39, 48, 37], end: [0, 0, 100, 76], title: [4, 1], titleEnd: [10, 12] },
	curtain: { photo: [55, 6, 43, 66], end: [0, 2, 100, 74], title: [4, 9], titleEnd: [17, 10] },
	window: { photo: [28, 42, 44, 32], end: [0, 6, 100, 70], title: [17, 1], titleEnd: [10, 9] },
	panorama: { photo: [43, 9, 53, 62], end: [0, 3, 100, 73], title: [4, 12], titleEnd: [13, 7] }
};

/** @param {number[]} start @param {number[]} end @param {number} progress */
function interpolate(start, end, progress) {
	return start.map((value, index) => value + (end[index] - value) * progress);
}

/**
 * Headline and image move into a shared composition; neither disappears.
 * @param {string} design
 * @param {number} progress
 */
export function getHeroGeometry(design, progress) {
	const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
	const smooth = p * p * (3 - 2 * p);
	const composition = compositions[/** @type {keyof typeof compositions} */ (design)] ?? compositions.expand;
	const photoProgress = design === 'rise' ? 1 - (1 - p) ** 2 : design === 'window' ? smooth ** 1.3 : smooth;
	const [left, top, width, height] = interpolate(composition.photo, composition.end, photoProgress);
	const [titleLeft, titleTop] = interpolate(composition.title, composition.titleEnd, smooth);
	return {
		frame: { left, top, width, height },
		headline: { left: titleLeft, top: titleTop, width: 80, height: 45 },
		copyOpacity: 1,
		imageScale: design === 'panorama' ? 1 + .07 * (1 - smooth) : 1,
		imageY: design === 'panorama' ? 1.2 * (1 - smooth) : 0
	};
}
