import { createVar, globalStyle, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { is, selectors } from "../selectors";
import { edge, innerEdge } from "./_edge";

const { colors, radii, semantic, spacing } = themeContract;

const HEIGHT = "28px";
const PRESS = "0.25s cubic-bezier(0.075, 0.82, 0.165, 1)";
const BAND_POSITION = { default: "0% 40%", hover: "0% 0%", pressed: "0% -50%" };

type Intent = "neutral" | "primary" | "danger";

/** The label and the icons cast the same shadow. */
const contentShadow = createVar();

/** `edge()` resets the band's size and position. */
const surface = (intent: Intent, state: keyof typeof BAND_POSITION) => ({
	...edge("raised", intent, state),
	backgroundSize: "100% 200%",
	backgroundPosition: BAND_POSITION[state],
});

const solid = (intent: Intent) => ({
	...surface(intent, "default"),
	selectors: {
		[selectors.hover]: surface(intent, "hover"),
		[selectors.pressed]: surface(intent, "pressed"),
		[selectors.loading]: surface(intent, "default"),
	},
});

const button = recipe({
	base: {
		position: "relative",
		display: "inline-flex",
		alignItems: "center",
		justifyContent: "center",
		height: HEIGHT,
		padding: `0 ${spacing[3]}`,
		border: "1px solid transparent",
		borderRadius: radii.md,
		outline: "none",
		fontSize: "14px",
		fontWeight: 700,
		lineHeight: "1rem",
		vars: { [contentShadow]: "1px 1px 1px rgba(0, 0, 0, 0.5)" },
		textShadow: contentShadow,
		cursor: "pointer",
		selectors: {
			[selectors.focusVisible]: {
				outline: `dotted thin ${semantic.text.default}`,
				outlineOffset: "1px",
			},
			[selectors.disabled]: { cursor: "not-allowed", opacity: 0.5 },
			[selectors.loading]: { cursor: "progress" },
		},
	},
	variants: {
		intent: {
			neutral: {
				vars: { [contentShadow]: `1px 1px 1px ${semantic.bg.surface.page}` },
				color: semantic.text.default,
			},
			primary: {
				color: semantic.text.interactive.primary,
				selectors: { [selectors.focusVisible]: { outlineColor: colors.blue[600] } },
			},
			danger: {
				color: semantic.text.interactive.danger,
				selectors: { [selectors.focusVisible]: { outlineColor: colors.red[600] } },
			},
		},
		variant: {
			solid: {
				color: colors.white,
				transition: `background-position ${PRESS}, background-color ${PRESS}, border-color ${PRESS}, box-shadow ${PRESS}`,
				"::before": innerEdge(radii.md, "0.25s"),
			},
			ghost: {
				vars: { [contentShadow]: "0 0 transparent" },
				selectors: {
					[selectors.hover]: { background: semantic.bg.fill.hover },
					[selectors.pressed]: { background: semantic.bg.fill.pressed },
					[selectors.loading]: { background: "transparent" },
				},
			},
		},
		hasIconLeft: { true: { paddingLeft: spacing[2] } },
		hasIconRight: { true: { paddingRight: spacing[2] } },
		isIconOnly: { true: { width: HEIGHT, padding: 0 } },
	},
	compoundVariants: [
		{
			variants: { variant: "solid", intent: "neutral" },
			style: { ...solid("neutral"), color: semantic.text.default },
		},
		{ variants: { variant: "solid", intent: "primary" }, style: solid("primary") },
		{ variants: { variant: "solid", intent: "danger" }, style: solid("danger") },
	],
	defaultVariants: { intent: "neutral", variant: "solid" },
});

const buttonClass = `.${button.classNames.base}`;

const content = style({
	display: "inline-flex",
	alignItems: "center",
	gap: spacing[2],
	selectors: {
		[`${buttonClass}${is.pressed} &`]: { transform: "translateY(1px)" },
		// `visibility: hidden` would remove the button's name for screen readers.
		[`${buttonClass}${is.loading} &`]: { opacity: 0 },
	},
});

/** Icon libraries set their own size on the `svg`. */
globalStyle(`${content} > svg`, {
	width: "16px",
	height: "16px",
	filter: `drop-shadow(${contentShadow})`,
});

export const buttonCandidateStyles = { button, content };
