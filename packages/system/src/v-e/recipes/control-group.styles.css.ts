import { fallbackVar, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { cardPaddingInline } from "./card.recipe.css";
import { fieldAlign, fieldDefaults } from "./field.styles.css";

const { semantic, spacing } = themeContract;

// Whatever holds the group, e.g. a card, owns the surface and the padding.
const group = style({
	containerName: "control-group",
	containerType: "inline-size",
	display: "flex",
	flexDirection: "column",
	gap: spacing[5],
	flex: 1,
});

const title = style({
	color: semantic.text.default,
	fontSize: "16px",
	fontWeight: 600,
	lineHeight: 1.3,
});

// The divider spans the card's full width, or the group's width outside a card.
const headerDivider = style({
	marginInline: `calc(-1 * ${fallbackVar(cardPaddingInline, "0px")})`,
});

const rows = recipe({
	base: {
		display: "flex",
		flexDirection: "column",
		gap: spacing[4],
		vars: fieldDefaults.apart,
		"@container": {
			// A narrow group has no room for two columns.
			"control-group (max-width: 480px)": { vars: fieldDefaults.stacked },
		},
	},
	variants: {
		align: {
			start: { vars: { [fieldAlign]: "start" } },
			center: { vars: { [fieldAlign]: "center" } },
		},
	},
});

export const controlGroupStyles = {
	group,
	title,
	headerDivider,
	rows,
};
