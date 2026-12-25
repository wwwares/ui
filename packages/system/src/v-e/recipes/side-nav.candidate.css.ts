import { style } from "@vanilla-extract/css";
import { themeContract } from "../contract.css";
import { is, selectors } from "../selectors";
import { withOpacity } from "../utils";
import { innerEdge } from "./_edge";
import { currentInnerEdge } from "./_inner-edge.css";

const { semantic, radii, spacing } = themeContract;

// The current page stands out against the other links.
const muted = withOpacity(semantic.text.label, 60);

const nav = style({
	display: "flex",
	flexDirection: "column",
	gap: spacing[1],
	width: "240px",
	height: "560px",
	padding: spacing[2],
	background: semantic.bg.surface.nav,
	borderRight: `1px solid ${semantic.borders.surface.divider}`,
});

const section = style({
	padding: `${spacing[3]} ${spacing[2]} ${spacing[1]}`,
	fontSize: "12px",
	color: muted,
});

// Hover matches the menu's highlighted row.
const item = style({
	position: "relative",
	display: "flex",
	alignItems: "center",
	gap: spacing[2],
	padding: `${spacing[1]} ${spacing[2]}`,
	border: "1px solid transparent",
	borderRadius: radii.md,
	color: muted,
	textDecoration: "none",
	cursor: "pointer",
	outline: "none",
	vars: { [currentInnerEdge]: "transparent" },
	"::before": innerEdge(radii.md, "0s"),
	selectors: {
		[`${selectors.hover}, ${selectors.focusVisible}`]: {
			vars: { [currentInnerEdge]: semantic.borders.item.highlighted.innerEdge },
			color: semantic.text.label,
			background: semantic.bg.item.highlighted,
			border: `1px solid ${semantic.borders.item.highlighted.default}`,
			boxShadow: semantic.shadows.item.highlighted,
		},
		// The current page keeps its color under the pointer.
		[selectors.current]: {
			vars: { [currentInnerEdge]: semantic.borders.item.current.innerEdge },
			color: semantic.text.default,
			fontWeight: 700,
			background: semantic.bg.item.current,
			border: `1px solid ${semantic.borders.item.current.default}`,
			boxShadow: "none",
		},
		[`&${is.current}${is.focusVisible}`]: {
			outline: `dotted thin ${semantic.text.default}`,
			outlineOffset: "1px",
		},
	},
});

const divider = style({
	margin: `${spacing[2]} ${spacing[2]} 0`,
	borderTop: `1px solid ${semantic.borders.surface.hairline}`,
});

export const sideNavStyles = { nav, section, item, divider };
