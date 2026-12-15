import { vars } from "../utils";
import { currentInnerEdge } from "./_inner-edge.css";

type State = "default" | "hover" | "pressed";

// Each family only accepts the intents its tokens define.
type IntentByFamily = {
	well: "neutral";
	ridge: "neutral" | "primary";
	raised: "neutral" | "primary" | "danger";
	filter: "neutral" | "primary";
};

type Family = keyof IntentByFamily;
type RingFamily = Exclude<Family, "filter">;

const EDGE = {
	well: { borderStyle: "solid" },
	ridge: { borderStyle: "solid" },
	raised: { borderStyle: "solid" },
	filter: { borderStyle: "dashed" }, // tag, filter-button
} as const;

type States = Record<State, string>;
type Tokens<Intent extends string> = {
	bg: Record<Intent, States>;
	borders: Record<Intent, States & { innerEdge?: States }>;
	shadows: Record<Intent, States>;
};

const { semantic } = vars;

const ridge = {
	bg: semantic.bg.ridge.interactive,
	borders: semantic.borders.ridge.interactive,
	shadows: semantic.shadows.ridge.interactive,
};

// `filter` uses the ridge tokens.
const TOKENS: { [F in Family]: Tokens<IntentByFamily[F]> } = {
	well: {
		bg: semantic.bg.well.interactive,
		borders: semantic.borders.well.interactive,
		shadows: semantic.shadows.well.interactive,
	},
	ridge,
	raised: {
		bg: semantic.bg.raised.interactive,
		borders: semantic.borders.raised.interactive,
		shadows: semantic.shadows.raised.interactive,
	},
	filter: ridge,
};

/** Gives a control its fill, border and shadow for one state. */
export function edge<F extends Family>(
	family: F,
	intent: IntentByFamily[F],
	state: State,
	opts?: { borderStyle?: "solid" | "dashed" }, // The selected tag uses a solid border.
) {
	const { bg, borders, shadows } = TOKENS[family];
	const border = borders[intent];
	const borderStyle = opts?.borderStyle ?? EDGE[family].borderStyle;

	return {
		vars: { [currentInnerEdge]: border.innerEdge?.[state] ?? "transparent" },
		background: bg[intent][state],
		border: `1px ${borderStyle} ${border[state]}`,
		boxShadow: shadows[intent][state],
	};
}

/** Some states keep the resting background, e.g. a focused select. */
export function ringOnly<F extends RingFamily>(family: F, intent: IntentByFamily[F], state: State) {
	const { background: _background, ...ring } = edge(family, intent, state);
	return ring;
}

/** Firefox draws crisp box-shadow lines at uneven thickness. */
export const innerEdge = (controlRadius: string, duration = "150ms") =>
	({
		content: "",
		position: "absolute",
		inset: 0,
		border: "1px solid",
		borderColor: currentInnerEdge,
		borderRadius: `calc(${controlRadius} - 1px)`,
		pointerEvents: "none",
		transition: `border-color ${duration} cubic-bezier(0.075, 0.82, 0.165, 1)`,
	}) as const;
