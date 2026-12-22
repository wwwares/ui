import { recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { is, selectors } from "../selectors";
import { withOpacity } from "../utils";
import { edge } from "./_edge";

const invalidBorder = themeContract.semantic.borders.feedback.error.default;

export const textFieldRecipe = recipe({
	base: {
		borderRadius: themeContract.radii.sm,
		transition: "all 150ms cubic-bezier(0.075, 0.82, 0.165, 1)",
		...edge("well", "neutral", "default"),
		// padding: `${themeContract.spacing[1]} ${themeContract.spacing[1]} ${themeContract.spacing[1]} ${themeContract.spacing[1]}`,
		padding: "2px 4px 2px 12px",
		height: "28px",
		outline: "none",
		fontSize: "14px", // sm
		lineHeight: "1.25rem",
		fontWeight: "normal",
		width: "100%",
		display: "flex",
		alignItems: "center",
		color: themeContract.semantic.text.default,

		"::placeholder": {
			color: themeContract.colors.stone[400],
		},

		selectors: {
			[selectors.hover]: edge("well", "neutral", "hover"),
			[selectors.active]: edge("well", "neutral", "pressed"),
			[selectors.focusWithin]: edge("well", "neutral", "pressed"),
			// The invalid edge stays red through hover and focus.
			[selectors.invalid]: {
				borderColor: invalidBorder,
				boxShadow: `0 0 0 3px ${withOpacity(invalidBorder, 20)}`,
			},
			[`&${is.invalid}:focus-within`]: {
				boxShadow: `0 0 0 3px ${withOpacity(invalidBorder, 45)}`,
			},
		},
	},
});

export type TextFieldRecipeVariants = Parameters<typeof textFieldRecipe>[0];
