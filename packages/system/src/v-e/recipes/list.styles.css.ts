import { style } from "@vanilla-extract/css";
import { themeContract } from "../contract.css";
import { is, selectors } from "../selectors";
import { innerEdge } from "./_edge";
import { currentInnerEdge } from "./_inner-edge.css";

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
		// A clicked row keeps focus, and shouldn't stay highlighted.
		[`${selectors.hover}, ${selectors.focusVisible}`]: {
			vars: { [currentInnerEdge]: themeContract.semantic.borders.item.highlighted.innerEdge },
			border: `1px solid ${themeContract.semantic.borders.item.highlighted.default}`,
			boxShadow: themeContract.semantic.shadows.item.highlighted,
			background: themeContract.semantic.bg.item.highlighted,
		},
		// The current page keeps its color under the pointer.
		[selectors.current]: {
			vars: { [currentInnerEdge]: themeContract.semantic.borders.item.current.innerEdge },
			color: themeContract.semantic.text.default,
			fontWeight: 700,
			border: `1px solid ${themeContract.semantic.borders.item.current.default}`,
			boxShadow: "none",
			background: themeContract.semantic.bg.item.current,
		},
		[`&${is.current}${is.focusVisible}`]: {
			outline: `dotted thin ${themeContract.semantic.text.default}`,
			outlineOffset: "1px",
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

export const listStyles = { list, item, tick };
