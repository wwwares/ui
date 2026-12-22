import { type RecipeVariants, recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";

const { borders } = themeContract.semantic;

export const dividerRecipe = recipe({
	base: {
		flexShrink: 0,
		alignSelf: "stretch",
		borderStyle: "solid",
		borderWidth: 0,
		borderColor: borders.surface.divider,
	},
	variants: {
		orientation: {
			horizontal: { display: "block", borderTopWidth: "1px" },
			vertical: { borderLeftWidth: "1px" },
		},
		variant: {
			flat: {},
			recessed: {},
		},
	},
	// A dark line beside a light line makes the edge look recessed.
	compoundVariants: [
		{
			variants: { orientation: "horizontal", variant: "recessed" },
			style: { borderBottom: `1px solid ${borders.surface.highlight}` },
		},
		{
			variants: { orientation: "vertical", variant: "recessed" },
			style: { borderRight: `1px solid ${borders.surface.highlight}` },
		},
	],
	defaultVariants: {
		orientation: "horizontal",
		variant: "flat",
	},
});

export type DividerVariants = RecipeVariants<typeof dividerRecipe>;
