import { style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { selectors } from "../selectors";
import { edge, innerEdge } from "./_edge";

const filterButton = recipe({
	base: {
		position: "relative",
		height: "28px",
		display: "inline-flex",
		alignItems: "center",
		fontSize: "14px",
		gap: themeContract.spacing[1],
		paddingLeft: themeContract.spacing[2],
		paddingRight: themeContract.spacing[2],
		paddingTop: themeContract.spacing[1],
		paddingBottom: themeContract.spacing[1],
		borderRadius: themeContract.radii.md,
		fontWeight: "400",
		lineHeight: 1,
		color: themeContract.semantic.text.default,
		cursor: "pointer",
		...edge("filter", "neutral", "default"),
		transition: "all 80ms cubic-bezier(0.075, 0.82, 0.165, 1)",

		"::before": innerEdge(themeContract.radii.md),

		selectors: {
			[selectors.hover]: edge("filter", "neutral", "hover"),
		},
	},
	variants: {
		selected: {
			true: {
				boxShadow: themeContract.semantic.shadows.ridge.interactive.neutral.hover,
				border: `1px solid ${themeContract.semantic.borders.ridge.interactive.primary.default}`,
				selectors: {
					[selectors.hover]: {
						boxShadow: themeContract.semantic.shadows.ridge.interactive.neutral.hover,
					},
				},
			},
		},
	},
	defaultVariants: {
		selected: false,
	},
});

const filterButtonIcon = style({
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
});

const innerButtonReset = {
	display: "inline-flex",
	alignItems: "center",
	background: "none",
	border: "none",
	padding: 0,
	margin: 0,
	font: "inherit",
	color: "inherit",
	lineHeight: 1,
	cursor: "pointer",
} as const;

const filterButtonClear = style({
	...innerButtonReset,
	justifyContent: "center",
	selectors: {
		[selectors.focusVisible]: {
			outline: `${themeContract.colors.black} dotted thin`,
			outlineOffset: "1px",
		},
	},
});

const filterButtonLabel = style({
	...innerButtonReset,
	gap: themeContract.spacing[1],
	selectors: {
		[selectors.focusVisible]: {
			outline: `${themeContract.colors.black} dotted thin`,
			outlineOffset: "1px",
		},
	},
});

const filterButtonValue = style({
	opacity: 0.7,
});

const filterFooter = style({
	alignItems: "flex-end",
});

export const filterButtonStyles = {
	filterButton,
	filterButtonIcon,
	filterButtonClear,
	filterButtonLabel,
	filterButtonValue,
	filterFooter,
};
