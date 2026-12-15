import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { selectors } from "../selectors";
import { innerEdge } from "./_edge";
import { currentInnerEdge } from "./_inner-edge.css";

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

const list = style({
	display: "flex",
	flexDirection: "column",
	// gap: "1px",
	outline: "none",
});

const item = style({
	display: "flex",
	alignItems: "center",
	gap: themeContract.spacing[2],
	padding: `${themeContract.spacing[1]} ${themeContract.spacing[2]}`,
	cursor: "pointer",
	border: "1px solid transparent",
	borderRadius: themeContract.radii.sm,
	color: themeContract.semantic.text.label,
	outline: "none",
	position: "relative",
	vars: { [currentInnerEdge]: "transparent" },
	"::before": innerEdge(themeContract.radii.sm, "0s"),
	selectors: {
		[`${selectors.hover}, ${selectors.focus}`]: {
			vars: { [currentInnerEdge]: themeContract.semantic.borders.item.innerEdge },
			border: `1px solid ${themeContract.semantic.borders.item.highlighted}`,
			boxShadow: themeContract.semantic.shadows.item.highlighted,
			background: themeContract.semantic.bg.item.highlighted,
		},
		[selectors.disabled]: {
			opacity: 0.5,
		},
	},
});

const tick = style({
	width: "16px",
	flexShrink: 0,
	display: "flex",
	color: themeContract.semantic.text.label,
});

const divider = recipe({
	base: {
		opacity: 0.6,
		flexShrink: 0,
	},
	variants: {
		orientation: {
			vertical: {
				width: "1px",
				alignSelf: "stretch",
				borderLeft: `1px solid ${themeContract.semantic.borders.ridge.interactive.neutral.default}`,
			},
			horizontal: {
				height: "1px",
				alignSelf: "stretch",
				borderTop: `1px solid ${themeContract.semantic.borders.ridge.interactive.neutral.default}`,
				// The line spans the popover's full width, past its padding.
				marginInline: `calc(${themeContract.spacing[1]} * -1)`,
			},
		},
	},
	defaultVariants: {
		orientation: "vertical",
	},
});

export const popoverStyles = {
	popover,
	raised,
	tray,
	list,
	item,
	tick,
	divider,
};
