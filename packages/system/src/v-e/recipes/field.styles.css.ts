import { createVar, fallbackVar, style } from "@vanilla-extract/css";
import { recipe } from "@vanilla-extract/recipes";
import { themeContract } from "../contract.css";
import { selectors } from "../selectors";
import { withOpacity } from "../utils";

const { semantic, spacing } = themeContract;

const ONE_COLUMN = "minmax(0, 1fr)";
const TWO_COLUMNS = "minmax(0, 1fr) 260px";

const columns = createVar();
const toggleDirection = createVar();
const toggleJustify = createVar();

export const fieldAlign = createVar();

/** Defaults a container can set for the fields inside it. */
export const fieldDefaults = {
	apart: {
		[columns]: TWO_COLUMNS,
		[toggleDirection]: "row",
		[toggleJustify]: "space-between",
	},
	stacked: { [columns]: ONE_COLUMN },
};

const layout = recipe({
	base: {
		display: "grid",
		gridTemplateColumns: fallbackVar(columns, ONE_COLUMN),
		// Centering would make the input jump when its error appears.
		alignItems: fallbackVar(fieldAlign, "start"),
		columnGap: spacing[6],
		rowGap: spacing[2],
		width: "100%",
		minWidth: 0,
	},
	variants: {
		labelPosition: {
			above: { gridTemplateColumns: ONE_COLUMN },
			apart: { gridTemplateColumns: TWO_COLUMNS },
		},
	},
});

/** Lays out the button of a switch or checkbox. */
const toggle = recipe({
	base: {
		display: "flex",
		flexDirection: fallbackVar(toggleDirection, "row-reverse"),
		justifyContent: fallbackVar(toggleJustify, "flex-end"),
		alignItems: "center",
		gap: spacing[2],
		color: semantic.text.label,
	},
	variants: {
		labelPosition: {
			above: { flexDirection: "column", alignItems: "flex-start", gap: spacing[1] },
			beside: { flexDirection: "row-reverse", justifyContent: "flex-end" },
			apart: { flexDirection: "row", justifyContent: "space-between" },
		},
	},
});

const column = style({
	display: "flex",
	flexDirection: "column",
	gap: spacing[1],
	minWidth: 0,
});

const labelColumn = style([
	column,
	{
		selectors: {
			// A control without a label would otherwise keep the gap above it.
			[selectors.empty]: { display: "none" },
		},
	},
]);

// A control without a label still lines up with the other controls.
const controlColumn = style([column, { gridColumn: "-2 / -1" }]);

const description = style({
	color: withOpacity(semantic.text.label, 75),
	fontSize: "13px",
	lineHeight: 1.4,
});

const errorMessage = style({
	color: semantic.text.invalid,
	fontSize: "13px",
	lineHeight: 1.4,
	selectors: {
		[selectors.empty]: { display: "none" },
	},
});

export const fieldStyles = {
	layout,
	toggle,
	column,
	labelColumn,
	controlColumn,
	description,
	errorMessage,
};
