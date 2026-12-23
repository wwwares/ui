import { keyframes, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { innerEdge } from "./_edge";
import { currentInnerEdge } from "./_inner-edge.css";

const { radii, semantic, spacing } = themeContract;
const { bg, borders } = semantic;

const LOADING_WIDTH = 35;

const track = style({
	position: "relative",
	display: "flex",
	height: spacing[2],
	overflow: "hidden",
	borderRadius: radii.xs,
});

const empty = style({
	flex: 1,
	background: bg.fill.tray,
	// NB! This uses the `well` border until `bg.fill.tray` has a matching border token.
	border: `1px solid ${borders.well.interactive.neutral.default}`,
	borderRadius: radii.xs,
});

// The jump back to the start shouldn't be visible.
const slide = keyframes({
	from: { transform: "translateX(-100%)" },
	to: { transform: `translateX(${(100 / LOADING_WIDTH) * 100}%)` },
});

const fill = recipe({
	base: {
		vars: { [currentInnerEdge]: borders.progress.innerEdge },
		position: "relative",
		flexShrink: 0,
		backgroundImage: bg.progress.glaze,
		backgroundOrigin: "border-box",
		border: "1px solid",
		borderColor: borders.progress.fill,
		borderRadius: radii.xs,
		transition: "width 300ms cubic-bezier(0.075, 0.82, 0.165, 1)",
		"::before": innerEdge(radii.xs),
	},
	variants: {
		intent: {
			neutral: { backgroundColor: bg.progress.fill.neutral },
			primary: { backgroundColor: bg.progress.fill.primary },
			success: { backgroundColor: bg.progress.fill.success },
			warning: { backgroundColor: bg.progress.fill.warning },
			danger: { backgroundColor: bg.progress.fill.danger },
		},
		isContinuous: {
			false: { marginInlineEnd: spacing[1] },
			// The rounded corners would leave notches between two parts that only touch.
			true: { marginInlineEnd: `calc(-1 * ${spacing[1]})` },
		},
		isIndeterminate: {
			true: {
				position: "absolute",
				insetBlock: 0,
				width: `${LOADING_WIDTH}%`,
				animation: `${slide} 1.5s cubic-bezier(0.57, 0.59, 0.59, 0.46) infinite`,
			},
		},
	},
	defaultVariants: { intent: "primary", isContinuous: false },
});

export const progressBarStyles = { track, empty, fill };
