interface ViewportMetrics {
	layoutHeight: number;
	viewportHeight: number;
	offsetTop: number;
	initialBottomInset: number;
}

/**
 * Returns the extra bottom offset needed to keep a fixed form above the keyboard.
 */
export function getVisualViewportBottomInset({
	layoutHeight,
	viewportHeight,
	offsetTop,
	initialBottomInset
}: ViewportMetrics): number {
	return Math.max(
		0,
		layoutHeight - viewportHeight - offsetTop - initialBottomInset
	);
}
