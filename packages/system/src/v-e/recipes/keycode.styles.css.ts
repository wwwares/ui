import { style } from "@vanilla-extract/css";
import { themeContract } from "../contract.css";
import { innerEdge } from "./_edge";
import { currentInnerEdge } from "./_inner-edge.css";

// Translucent layers work on any surface and in both themes, e.g. a primary button's blue shows through.
export const keycode = style({
	vars: { [currentInnerEdge]: "rgb(255 255 255 / 0.3) transparent transparent" },
	background:
		"linear-gradient(rgb(255 255 255 / 0.16), rgb(255 255 255 / 0.045)) rgb(0 0 0 / 0.05)",
	border: "1px solid rgb(0 0 0 / 0.2)",
	boxShadow: "0 1px 1px rgb(0 0 0 / 0.18)",
	position: "relative",
	marginLeft: "auto",
	minWidth: "20px",
	height: "20px",
	padding: "0 4px",
	display: "inline-flex",
	alignItems: "center",
	justifyContent: "center",
	borderRadius: themeContract.radii.sm,
	color: "inherit",
	textShadow: "none",
	fontFamily: "inherit",
	fontSize: "12px",
	fontWeight: 500,
	lineHeight: 1,
	fontVariantNumeric: "tabular-nums",
	whiteSpace: "nowrap",
	"::before": innerEdge(themeContract.radii.sm, "0s"),
});
