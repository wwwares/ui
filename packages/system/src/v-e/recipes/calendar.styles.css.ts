import { style } from "@vanilla-extract/css";
import { themeContract } from "../contract.css";
import { selectors } from "../selectors";

const containerStyles = style({
	background: themeContract.semantic.bg.surface.floating,
	border: `1px solid ${themeContract.semantic.borders.surface.ring}`,
	boxShadow: themeContract.semantic.shadows.overlay,
	borderRadius: themeContract.radii.md,
	width: "fit-content",
});

const innerRadius = `calc(${themeContract.radii.md} - 1px)`;

const headerStyles = style({
	display: "flex",
	alignItems: "center",
	background: themeContract.semantic.bg.fill.chrome,
	borderRadius: `${innerRadius} ${innerRadius} 0 0`,
	padding: themeContract.spacing[1],
	fontWeight: "bold",
	fontSize: "16px",
});

const weekdayStyles = style({
	background: themeContract.semantic.bg.fill.band,
	borderTop: `1px solid ${themeContract.semantic.borders.surface.divider}`,
	borderBottom: `1px solid ${themeContract.semantic.borders.surface.divider}`,
});

const cellStyles = style({
	padding: `${themeContract.spacing[2]} 0`,
	margin: themeContract.spacing[1],
	fontSize: "14px",
	borderRadius: themeContract.radii.sm,
	cursor: "default",
	width: "2rem",
	height: "2rem",
	lineHeight: 1,

	selectors: {
		"&[data-outside-month]": {
			color: themeContract.colors.stone[400],
		},
		[`${selectors.hover}:not([data-outside-month])`]: {
			background: themeContract.semantic.bg.ridge.interactive.neutral.default,
		},
		[selectors.focusVisible]: {
			background: themeContract.semantic.bg.ridge.interactive.neutral.default,
			outline: "dotted thin",
		},
		[`${selectors.selected}, ${selectors.pressed}`]: {
			background: themeContract.semantic.bg.ridge.interactive.primary.default,
			color: themeContract.semantic.text.inverted,
		},
	},
});

export const calendarStyles = {
	containerStyles,
	headerStyles,
	weekdayStyles,
	cellStyles,
};
