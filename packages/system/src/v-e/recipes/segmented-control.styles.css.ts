import { style } from "@vanilla-extract/css";
import { themeContract } from "../contract.css";
import { selectors } from "../selectors";
import { edge, innerEdge } from "./_edge";

export const segmentedControlContainer = style({
	display: "flex",
	// gap: themeContract.spacing["1"],
	background: themeContract.semantic.bg.fill.tray,
	// padding: themeContract.spacing["1"],
	borderRadius: themeContract.radii.sm,
	width: "100%",
	height: "28px",
});

export const segmentedControlItem = style({
	flex: 1,
	position: "relative",
	color: themeContract.semantic.text.default,
	borderRadius: themeContract.radii.sm,
	// A transparent border keeps the size the same when the selected border appears.
	border: "1px solid transparent",
	cursor: "pointer",
	justifyContent: "center",
	display: "flex",
	alignItems: "center",

	selectors: {
		[selectors.focusVisible]: {
			outline: `${themeContract.colors.black} dotted thin`,
		},

		[selectors.selected]: {
			...edge("filter", "primary", "default", { borderStyle: "solid" }),
			color: themeContract.colors.stone["100"],
		},
		[`${selectors.selected}::before`]: innerEdge(themeContract.radii.sm),
	},
});

export const segmentedControlStyles = {
	container: segmentedControlContainer,
	item: segmentedControlItem,
};
