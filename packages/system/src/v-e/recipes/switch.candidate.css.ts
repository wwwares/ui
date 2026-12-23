import { createVar, style } from "@vanilla-extract/css";
import { tailwindColors } from "../colors";
import { themeContract } from "../contract.css";
import { group, is, selectors } from "../selectors";
import { withOpacity } from "../utils";
import { edge, innerEdge } from "./_edge";
import { currentInnerEdge } from "./_inner-edge.css";

const { radii, semantic } = themeContract;
const { white, black, blue, stone, neutral } = tailwindColors;

const TRACK_WIDTH = 48;
const THUMB_WIDTH = 20;
const TRAVEL = TRACK_WIDTH - THUMB_WIDTH;
const STRETCH = 3;
// Keeps the end of each panel hidden behind the thumb's rounded corners.
const OVERLAP = 8;

const transition = "all 150ms cubic-bezier(0.075, 0.82, 0.165, 1)";

/** Stands in for a `well.interactive.primary` group in the theme contract. */
const on = { bg: createVar(), shadow: createVar() };

/** Stands in for a `thumb` group in the theme contract. */
const thumbTokens = { bg: createVar(), innerEdge: createVar(), shadow: createVar() };

const offIcon = createVar();

const tokens = style({
	vars: {
		[on.bg]: `linear-gradient(${blue[600]}, ${blue[400]})`,
		[on.shadow]: `inset 0 1px 3px ${withOpacity(black, 35)}`,
		[thumbTokens.bg]: `linear-gradient(${stone[300]}, ${stone[100]} 65%, ${stone[50]})`,
		[thumbTokens.innerEdge]: `${withOpacity(white, 70)} ${withOpacity(white, 50)} ${white}`,
		[thumbTokens.shadow]: `0 0 3px ${withOpacity(black, 30)}`,
		[offIcon]: stone[500],
	},
	selectors: {
		"[data-color-mode=dark] &": {
			vars: {
				[thumbTokens.bg]: `linear-gradient(${neutral[700]}, ${neutral[600]})`,
				[thumbTokens.innerEdge]: `${withOpacity(white, 15)} ${withOpacity(white, 8)} ${withOpacity(white, 20)}`,
				[thumbTokens.shadow]: `0 0 3px ${withOpacity(black, 60)}`,
				[offIcon]: neutral[400],
			},
		},
	},
});

const root = style([
	tokens,
	{
		flexShrink: 0,
		position: "relative",
		width: TRACK_WIDTH,
		height: themeContract.spacing[6],
		// `overflow: hidden` would cut off the thumb's border.
		clipPath: `inset(0 round ${radii.sm})`,
		cursor: "pointer",
	},
]);

/** Holds both panels and the thumb, and slides as one piece. */
const strip = style({
	position: "absolute",
	insetBlock: 0,
	left: 0,
	width: TRACK_WIDTH + TRAVEL,
	transform: `translateX(-${TRAVEL}px)`,
	transition,
	selectors: {
		[selectors.groupSelected]: { transform: "none" },
	},
});

const panel = style({
	position: "absolute",
	insetBlock: 0,
	width: TRAVEL + OVERLAP,
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	borderRadius: radii.sm,
	transition,
});

const onPanel = style([
	panel,
	{
		left: 0,
		paddingRight: OVERLAP,
		background: on.bg,
		border: `1px solid ${semantic.borders.ridge.interactive.primary.default}`,
		boxShadow: on.shadow,
		color: white,
		selectors: {
			[`${selectors.groupHover}, ${selectors.groupPressed}`]: {
				borderColor: semantic.borders.ridge.interactive.primary.hover,
			},
		},
	},
]);

const offPanel = style([
	panel,
	{
		right: 0,
		paddingLeft: OVERLAP,
		...edge("well", "neutral", "default"),
		color: offIcon,
		selectors: {
			[selectors.groupHover]: edge("well", "neutral", "hover"),
			[selectors.groupPressed]: edge("well", "neutral", "pressed"),
		},
	},
]);

const thumb = style({
	vars: { [currentInnerEdge]: thumbTokens.innerEdge },
	position: "absolute",
	insetBlock: 0,
	left: TRAVEL,
	right: TRAVEL,
	display: "grid",
	placeItems: "center",
	color: stone[400],
	background: thumbTokens.bg,
	border: `1px solid ${semantic.borders.ridge.interactive.neutral.default}`,
	borderRadius: radii.sm,
	boxShadow: thumbTokens.shadow,
	transition,

	"::before": innerEdge(radii.sm),

	selectors: {
		[`${selectors.groupHover}, ${selectors.groupPressed}`]: {
			borderColor: semantic.borders.ridge.interactive.neutral.hover,
		},
		// The thumb stretches toward the side it's about to move to.
		[selectors.groupPressed]: { right: TRAVEL - STRETCH },
		[group(is.selected, is.pressed)]: { left: TRAVEL - STRETCH, right: TRAVEL },
	},
});

export const switchCandidateStyles = { root, strip, onPanel, offPanel, thumb };
