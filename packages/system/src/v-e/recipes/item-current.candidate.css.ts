import { createVar, style } from "@vanilla-extract/css";
import { tailwindColors } from "../colors";
import { withOpacity } from "../utils";

const { white, blue } = tailwindColors;

/** Stands in for an `item.current` group in the theme contract. */
export const current = { bg: createVar(), border: createVar(), innerEdge: createVar() };

/** Gives `current` its light and dark values. */
export const currentTokens = style({
	vars: {
		[current.bg]: `linear-gradient(color-mix(in oklab, ${blue[50]} 60%, ${white}), color-mix(in oklab, ${blue[100]} 70%, ${blue[200]}))`,
		[current.border]: `color-mix(in oklab, ${blue[200]}, ${blue[300]})`,
		[current.innerEdge]: `${white} transparent ${withOpacity(white, 50)}`,
	},
	selectors: {
		"[data-color-mode=dark] &": {
			vars: {
				[current.bg]: `linear-gradient(${withOpacity(blue[500], 30)}, ${withOpacity(blue[500], 20)})`,
				[current.border]: withOpacity(blue[400], 35),
				[current.innerEdge]: `${withOpacity(white, 10)} transparent ${withOpacity(white, 3)}`,
			},
		},
	},
});
