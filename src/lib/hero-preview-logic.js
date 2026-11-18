/** @param {{key: string, ctrlKey?: boolean, metaKey?: boolean, altKey?: boolean, shiftKey?: boolean, repeat?: boolean, isComposing?: boolean, defaultPrevented?: boolean, target?: EventTarget | {closest: (selector: string) => unknown} | null}} event */
export function getPreviewShortcut(event) {
	if (event.defaultPrevented || event.repeat || event.isComposing || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return null;
	const target = event.target;
	if (target && 'closest' in target && typeof target.closest === 'function' && target.closest('input, textarea, select, button, [contenteditable]:not([contenteditable="false"]), [role="textbox"]')) return null;
	return event.key === '.' ? 'image' : event.key === ',' ? 'font' : null;
}

/** @param {{top: number, height: number, viewport: number}} scene */
export function getHeroProgress({ top, height, viewport }) {
	const distance = height - viewport;
	return distance > 0 ? Math.max(0, Math.min(1, -top / distance)) : 0;
}
