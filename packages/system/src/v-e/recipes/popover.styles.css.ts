import { style } from "@vanilla-extract/css";
import { themeContract } from "../contract.css";

// The bottom of a menu sits under the items above it, like the modal's footer under its content.
const tray = style({
	display: "flex",
	flexDirection: "column",
	padding: themeContract.spacing[1],
});

// The menu and the filter popover share this surface.
const popover = style({
	background: themeContract.semantic.bg.surface.floating,
	borderRadius: themeContract.radii.md,
	minWidth: "200px",
	maxWidth: "320px",
	padding: themeContract.spacing[1],
	border: `1px solid ${themeContract.semantic.borders.surface.ring}`,
	boxShadow: themeContract.semantic.shadows.surface.floating.md,
	display: "flex",
	flexDirection: "column",
	gap: themeContract.spacing[1],
	outline: "none",
	selectors: {
		[`&:has(${tray})`]: {
			background: themeContract.semantic.bg.fill.chrome,
			padding: 0,
			gap: 0,
		},
	},
});

// The items above a tray.
const raised = style({
	position: "relative",
	display: "flex",
	flexDirection: "column",
	padding: themeContract.spacing[1],
	// Covers the menu's outline so the two edges read as one.
	margin: "-1px -1px 0",
	background: themeContract.semantic.bg.surface.floating,
	border: `1px solid ${themeContract.semantic.borders.surface.ring}`,
	borderBottomColor: themeContract.semantic.borders.surface.divider,
	borderRadius: themeContract.radii.md,
	"::after": {
		content: "",
		position: "absolute",
		inset: "-1px -1px -2px",
		borderBottom: "1px solid",
		borderColor: themeContract.semantic.borders.surface.fold,
		borderRadius: themeContract.radii.md,
		pointerEvents: "none",
	},
});

export const popoverStyles = {
	popover,
	raised,
	tray,
};
