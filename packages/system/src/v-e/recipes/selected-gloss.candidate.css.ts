import { assignVars, style } from "@vanilla-extract/css";
import { tailwindColors } from "../colors";
import { themeContract } from "../contract.css";

// Every selected control reads `ridge.primary`, so these replace it in one place.
const { bg, borders, shadows } = {
	bg: themeContract.semantic.bg.ridge.interactive.primary,
	borders: themeContract.semantic.borders.ridge.interactive.primary,
	shadows: themeContract.semantic.shadows.ridge.interactive.primary,
};

const { blue } = tailwindColors;

// Controls are lit from the top, unlike buttons.
const fill = {
	default: `linear-gradient(${blue[400]}, ${blue[500]})`,
	hover: `linear-gradient(${blue[500]}, ${blue[600]})`,
	pressed: `linear-gradient(${blue[500]}, ${blue[600]})`,
};

const border = {
	default: blue[600],
	hover: blue[700],
	pressed: blue[700],
	innerEdge: {
		default: "rgb(255 255 255 / 0.55) rgb(255 255 255 / 0.28) rgb(255 255 255 / 0.28)",
		hover: "rgb(255 255 255 / 0.55) rgb(255 255 255 / 0.28) rgb(255 255 255 / 0.28)",
		pressed: "transparent",
	},
};

// The press animation needs the same number of shadows in every state.
const shading = (sheen: string) => ({
	default: `inset 0 -4px 8px rgb(10 50 220 / 0.3), inset 0 0 5px rgb(10 50 220 / 0.25), inset ${sheen}`,
	hover: `inset 0 -4px 8px rgb(10 50 220 / 0.2), inset 0 0 5px rgb(10 50 220 / 0.17), inset ${sheen}`,
	pressed:
		"inset 0 1px 3px rgb(0 0 0 / 0.3), inset 0 0 6px rgb(0 0 0 / 0.12), inset 0 6px 3px transparent",
});

/** A blurred white band fades in over the top half. */
export const softSheen = style({
	vars: {
		...assignVars(bg, fill),
		...assignVars(borders, border),
		...assignVars(shadows, shading("0 6px 3px rgb(255 255 255 / 0.16)")),
	},
});

const split =
	"linear-gradient(rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.05) 48%, transparent 56%)";

/** The top half is a faint pane of white with a soft lower edge. */
export const splitSheen = style({
	vars: {
		...assignVars(bg, {
			default: `${split}, ${fill.default}`,
			hover: `${split}, ${fill.hover}`,
			pressed: fill.pressed,
		}),
		...assignVars(borders, border),
		...assignVars(shadows, shading("0 6px 3px transparent")),
	},
});
