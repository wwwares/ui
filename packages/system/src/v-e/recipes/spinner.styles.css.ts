import { keyframes, style } from "@vanilla-extract/css";
import { recipe, type RecipeVariants } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";

const { semantic } = themeContract;

const STROKE = 2;

const spin = keyframes({
	to: {
		transform: "rotate(360deg)",
	},
});

export const spinnerRecipe = recipe({
	base: {
		display: "inline-block",
		// Firefox would cut off the edge of the ring at some zoom levels.
		overflow: "visible",
		color: semantic.text.label,
		animationTimingFunction: "cubic-bezier(0.57, 0.59, 0.59, 0.46)",
	},
	variants: {
		size: {
			sm: {
				width: "14px",
				height: "14px",
				// An uneven speed looks wobbly at this size.
				animationTimingFunction: "linear",
			},
			md: { width: "28px", height: "28px" },
		},
		color: {
			/** Uses the color of the surrounding text */
			inherit: { color: "inherit" },
		},
		inverted: {
			true: { color: semantic.text.inverted },
		},
	},
	defaultVariants: { size: "md" },
});

/** Firefox draws a rotating ring slightly off-center. */
export const spinnerRing = style({
	cx: "50%",
	cy: "50%",
	r: `calc(50% - ${STROKE / 2}px)`,
	fill: "none",
	stroke: "currentColor",
	strokeWidth: STROKE,
	strokeOpacity: 0.3,
});

export const spinnerArc = style([
	spinnerRing,
	{
		strokeOpacity: 1,
		strokeDasharray: "1 3",
		transformOrigin: "center",
		animation: `${spin} 0.875s infinite`,
		animationTimingFunction: "inherit",
	},
]);

export type SpinnerVariants = RecipeVariants<typeof spinnerRecipe>;
