import { createVar } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { vars } from "../utils";

/** Lets content inside the card run edge to edge, e.g. a full-width divider. */
export const cardPaddingInline = createVar();

export const cardRecipe = recipe({
	base: {
		vars: { [cardPaddingInline]: vars.spacing[6] },
		display: "flex",
		position: "relative",
		borderRadius: vars.radii.lg,
		border: `1px solid ${vars.semantic.borders.surface.ring}`,
		padding: `${vars.spacing[4]} ${cardPaddingInline}`,
		color: vars.semantic.text.default,
		backgroundColor: vars.semantic.bg.surface.card,
		boxShadow: vars.semantic.shadows.ridge.surface.default,
	},
	variants: {},
	defaultVariants: {},
});

export type CardRecipeVariants = Parameters<typeof cardRecipe>[0];
