import { themeContract } from "./contract.css";

// The theme files import from here. Importing them back gives `undefined` in the vanilla-extract Vite plugin.
export const vars = themeContract;

/** `rgba(from …)` would clamp wide-gamut colors to sRGB. */
export function withOpacity(colorVar: string, opacity: number): string {
	const opacityDecimal = opacity / 100;
	return `oklch(from ${colorVar} l c h / ${opacityDecimal})`;
}

/**
 * Lightening this way also lowers chroma, which loses a tint at high lightness.
 * `oklch(from ${color} 97% c h)` keeps it.
 */
export function withLighten(colorVar: string, lightenBy: number): string {
	return `color-mix(in oklab, ${colorVar} ${100 - lightenBy}%, white ${lightenBy}%)`;
}

export function withDarken(colorVar: string, darkenBy: number): string {
	return `color-mix(in oklab, ${colorVar}, black ${darkenBy}%)`;
}

export function withBand(fill: string, band: string): string {
	return `linear-gradient(transparent, transparent, ${band}, transparent) ${fill}`;
}
