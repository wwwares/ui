import { style } from "@vanilla-extract/css";
import { type RecipeVariants, recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { is, selectors } from "../selectors";
import { edge, innerEdge } from "./_edge";

const PRESS = "0.25s cubic-bezier(0.075, 0.82, 0.165, 1)";

const BAND_POSITION = { default: "0% 40%", hover: "0% 0%", pressed: "0% -50%" };

type Intent = "neutral" | "primary" | "danger";

/** `edge()` resets the band's size and position. */
const surface = (intent: Intent, state: keyof typeof BAND_POSITION) => ({
	...edge("raised", intent, state),
	backgroundSize: "100% 200%",
	backgroundPosition: BAND_POSITION[state],
});

const surfaceStates = (intent: Intent) => ({
	[selectors.hover]: surface(intent, "hover"),
	[selectors.pressed]: surface(intent, "pressed"),
	[selectors.loading]: surface(intent, "default"),
});

const iconSurface = (color: string) => ({
	background: `${color} padding-box`,
	border: "1px solid transparent",
	boxShadow: "none",
});

export const buttonContent = style({
	display: "inline-flex",
	alignItems: "center",
	gap: themeContract.spacing[2],
	selectors: {
		[`.wwware-button${is.pressed} &`]: {
			transform: "translateY(1px)",
		},
		// `visibility: hidden` would remove the button's name for screen readers.
		[`.wwware-button${is.loading} &`]: { opacity: 0 },
	},
});

export const buttonSpinner = style({
	position: "absolute",
	inset: 0,
	display: "grid",
	placeItems: "center",
});

export const button = recipe({
	base: {
		overflow: "hidden",
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		position: "relative",
		height: "28px",
		borderRadius: themeContract.radii.md, // 6
		paddingLeft: themeContract.spacing[3],
		paddingRight: themeContract.spacing[3],
		paddingTop: themeContract.spacing[1],
		paddingBottom: themeContract.spacing[1],
		cursor: "pointer",
		transition: `background-position ${PRESS}, background-color ${PRESS}, border-color ${PRESS}, box-shadow ${PRESS}`,
		textDecoration: "none",
		textAlign: "center",
		fontSize: "14px", // maps to sm
		fontWeight: 700,
		outline: "none",
		lineHeight: "1rem",
		textShadow: "1px 1px 1px rgba(0, 0, 0, 0.5)",
		"::before": innerEdge(themeContract.radii.md, "0.25s"),
		selectors: {
			[selectors.focusVisible]: {
				outlineOffset: "1px",
				outline: `dotted thin ${themeContract.semantic.text.default}`,
			},
			[selectors.disabled]: {
				cursor: "not-allowed",
				opacity: 0.5,
			},
			[selectors.loading]: { cursor: "progress" },
		},
	},
	variants: {
		intent: {
			neutral: {
				color: themeContract.semantic.text.default,
				textShadow: `1px 1px 1px ${themeContract.semantic.bg.surface.page}`,
				...surface("neutral", "default"),
				selectors: surfaceStates("neutral"),
			},
			primary: {
				color: themeContract.colors.white,
				...surface("primary", "default"),
				selectors: {
					...surfaceStates("primary"),
					[selectors.focusVisible]: {
						outlineColor: themeContract.colors.blue[600],
					},
				},
			},
			danger: {
				color: themeContract.colors.white,
				...surface("danger", "default"),
				selectors: {
					...surfaceStates("danger"),
					[selectors.focusVisible]: {
						outlineColor: themeContract.colors.red[600],
					},
				},
			},
		},
		variant: {
			icon: {
				padding: themeContract.spacing[1],
				color: themeContract.semantic.text.default,
				textShadow: "none",
				transition: "none",
				...iconSurface("transparent"),
				"::before": { display: "none" },
				selectors: {
					[selectors.hover]: iconSurface(themeContract.semantic.bg.fill.hover),
					[selectors.pressed]: iconSurface(themeContract.semantic.bg.fill.pressed),
					[selectors.loading]: iconSurface("transparent"),
				},
			},
		},
	},
	defaultVariants: { intent: "neutral" },
});

export type ButtonVariants = RecipeVariants<typeof button>;
