import { style } from "@vanilla-extract/css";
import { type RecipeVariants, recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";

export const overlayStyles = style({
	position: "fixed",
	top: 0,
	left: 0,
	width: "100vw",
	height: "100vh",
	display: "flex",
	alignItems: "center",
	justifyContent: "center",
	zIndex: 100,
	background: themeContract.semantic.bg.overlay,
});

export const bodyRecipe = recipe({
	base: {
		background: themeContract.semantic.bg.surface.modal,
		boxShadow: themeContract.semantic.shadows.surface.floating.lg,
		borderRadius: themeContract.radii.lg,
		color: themeContract.semantic.text.default,
		border: `1px solid ${themeContract.semantic.borders.surface.ring}`,
		display: "flex",
		flexDirection: "column",
		maxHeight: "90vh",
	},
	variants: {
		size: {
			default: { width: "40vw" },
			wide: { width: "60vw" },
			full: { width: "80vw" },
		},
	},
	defaultVariants: {
		size: "default",
	},
});

export const frameStyles = style({
	display: "flex",
	flexDirection: "column",
	flex: "1 1 auto",
	minHeight: 0,
});

export const headerStyles = style({
	display: "flex",
	flexDirection: "row",
	justifyContent: "space-between",
	background: themeContract.semantic.bg.fill.chrome,
	borderTopLeftRadius: themeContract.radii.lg,
	borderTopRightRadius: themeContract.radii.lg,
	paddingLeft: themeContract.spacing[3],
	paddingRight: themeContract.spacing[3],
	paddingTop: themeContract.spacing[2],
	paddingBottom: themeContract.spacing[2],
	// height: "48px",
	fontWeight: 700,
	color: themeContract.semantic.text.label,
	alignItems: "center",
});

// The content's top and bottom borders are already the divider lines.
export const foldStyles = style({
	display: "flex",
	flexDirection: "column",
	flex: "1 1 auto",
	minHeight: 0,
	borderBlock: "1px solid",
	borderColor: themeContract.semantic.borders.surface.fold,
	borderRadius: themeContract.radii.md,
});

export const contentStyles = style({
	position: "relative",
	display: "flex",
	flexDirection: "column",
	flex: "1 1 auto",
	minHeight: 0,
	overflowY: "auto",
	gap: themeContract.spacing[8],
	paddingLeft: themeContract.spacing[3],
	paddingRight: themeContract.spacing[3],
	paddingBottom: themeContract.spacing[7],
	paddingTop: themeContract.spacing[8],
	borderTopRightRadius: themeContract.radii.md,
	borderTopLeftRadius: themeContract.radii.md,
	borderTop: `1px solid ${themeContract.semantic.borders.surface.divider}`,
	borderBottom: `1px solid ${themeContract.semantic.borders.surface.divider}`,
	borderBottomRightRadius: themeContract.radii.md,
	borderBottomLeftRadius: themeContract.radii.md,
	background: themeContract.semantic.bg.surface.modal,
});

export const contentBackgroundBlend = style({
	background: themeContract.semantic.bg.fill.chrome,
});

export const footerStyles = style({
	// minHeight: "58px",
	display: "flex",
	flexDirection: "row",
	justifyContent: "space-between",
	alignItems: "center",
	paddingLeft: themeContract.spacing[3],
	paddingRight: themeContract.spacing[3],
	paddingTop: themeContract.spacing[2],
	paddingBottom: themeContract.spacing[2],
	background: themeContract.semantic.bg.fill.chrome,
	borderBottomLeftRadius: themeContract.radii.lg,
	borderBottomRightRadius: themeContract.radii.lg,
});

export const markerStyles = style({
	position: "relative",
	marginLeft: `calc(-1 * ${themeContract.spacing[3]})`,
	marginRight: `calc(-1 * ${themeContract.spacing[3]})`,
	paddingLeft: themeContract.spacing[3],
	paddingTop: themeContract.spacing[2],
	paddingBottom: themeContract.spacing[2],
	fontSize: "14px", // sm
	background: themeContract.semantic.bg.fill.band,
	color: themeContract.semantic.text.default,
	// A dark line above a light line makes each edge look recessed.
	borderTop: `1px solid ${themeContract.semantic.borders.surface.divider}`,
	borderBottom: `1px solid ${themeContract.semantic.borders.surface.highlight}`,
	"::before": {
		content: "",
		position: "absolute",
		inset: 0,
		borderTop: `1px solid ${themeContract.semantic.borders.surface.highlight}`,
		borderBottom: `1px solid ${themeContract.semantic.borders.surface.divider}`,
		pointerEvents: "none",
	},
});

export const modalStyles = {
	overlayStyles,
	bodyRecipe,
	frameStyles,
	headerStyles,
	foldStyles,
	contentStyles,
	footerStyles,
	markerStyles,
	contentBackgroundBlend,
};
export type ModalBodyVariants = RecipeVariants<typeof bodyRecipe>;
