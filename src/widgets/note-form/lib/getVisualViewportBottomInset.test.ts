import { describe, expect, test } from 'vitest';
import { getVisualViewportBottomInset } from './getVisualViewportBottomInset';

describe('getVisualViewportBottomInset', () => {
	test('returns zero when the visual viewport has not changed', () => {
		expect(getVisualViewportBottomInset({
			layoutHeight: 844,
			viewportHeight: 784,
			offsetTop: 0,
			initialBottomInset: 60
		})).toBe(0);
	});

	test('returns the keyboard obstruction beyond the initial browser inset', () => {
		expect(getVisualViewportBottomInset({
			layoutHeight: 844,
			viewportHeight: 420,
			offsetTop: 0,
			initialBottomInset: 60
		})).toBe(364);
	});

	test('accounts for a shifted visual viewport', () => {
		expect(getVisualViewportBottomInset({
			layoutHeight: 844,
			viewportHeight: 400,
			offsetTop: 20,
			initialBottomInset: 60
		})).toBe(364);
	});

	test('never returns a negative offset', () => {
		expect(getVisualViewportBottomInset({
			layoutHeight: 844,
			viewportHeight: 800,
			offsetTop: 0,
			initialBottomInset: 60
		})).toBe(0);
	});
});
