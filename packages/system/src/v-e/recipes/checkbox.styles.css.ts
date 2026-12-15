import { style } from "@vanilla-extract/css";
import { themeContract } from "../contract.css";
import { group, is, selectors } from "../selectors";
import { edge, innerEdge, ringOnly } from "./_edge";

// Reading state from the `.group` root's data attributes avoids re-rendering the checkbox.
export const checkIconStyles = style({
	position: "relative",
	cursor: "pointer",
	display: "flex",
	justifyContent: "center",
	alignItems: "center",
	color: "black",
	height: "20px",
	width: "20px",
	flexShrink: 0,
	borderRadius: themeContract.radii.sm,
	// A transition on `all` would animate the dotted focus outline too.
	transition:
		"box-shadow 150ms cubic-bezier(0.075, 0.82, 0.165, 1), border-color 150ms cubic-bezier(0.075, 0.82, 0.165, 1), background-color 150ms cubic-bezier(0.075, 0.82, 0.165, 1)",
	...edge("ridge", "neutral", "default"),

	"::before": innerEdge(themeContract.radii.sm),

	"::after": {
		position: "absolute",
		top: "3px",
		content: "''",
		display: "flex",
		transform: "rotate(-45deg) scale(.7)",
		height: "8px",
		width: "16px",
		borderBottom: "white solid 4px",
		borderLeft: "white solid 4px",
		opacity: 0,
		cursor: "inherit",
	},

	selectors: {
		// Each rule here overrides the ones above it.
		[selectors.groupHover]: edge("ridge", "neutral", "hover"),
		[selectors.groupPressed]: edge("ridge", "neutral", "pressed"),

		[selectors.groupSelected]: edge("ridge", "primary", "default"),
		[`${selectors.groupSelected}::after`]: { opacity: 1 },
		[group(is.selected, is.hover)]: edge("ridge", "primary", "hover"),
		[group(is.selected, is.pressed)]: ringOnly("ridge", "primary", "pressed"),

		[selectors.groupFocusVisible]: {
			outline: "dotted thin",
		},

		[selectors.groupDisabled]: {
			opacity: 0.5,
			cursor: "not-allowed",
		},
	},
});
