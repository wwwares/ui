import {
	IconAlt,
	IconArrowBarToRight,
	IconArrowBigUp,
	IconArrowDown,
	IconArrowLeft,
	IconArrowRight,
	IconArrowUp,
	IconBackspace,
	IconChevronUp,
	IconCommand,
	IconCornerDownLeft,
	type Icon,
} from "@tabler/icons-react";
import { keycode } from "@wwwares/ui-system";
import type { ComponentProps } from "react";
import clsx from "clsx";

type IconKey =
	| "cmd"
	| "ctrl"
	| "alt"
	| "shift"
	| "enter"
	| "backspace"
	| "tab"
	| "up"
	| "down"
	| "left"
	| "right";

// Fonts draw these symbols at uneven sizes, e.g. Windows falls back to Segoe UI Symbol.
const ICONS: Record<IconKey, { icon: Icon; label: string }> = {
	cmd: { icon: IconCommand, label: "Command" },
	ctrl: { icon: IconChevronUp, label: "Control" },
	alt: { icon: IconAlt, label: "Option" },
	shift: { icon: IconArrowBigUp, label: "Shift" },
	enter: { icon: IconCornerDownLeft, label: "Enter" },
	backspace: { icon: IconBackspace, label: "Backspace" },
	tab: { icon: IconArrowBarToRight, label: "Tab" },
	up: { icon: IconArrowUp, label: "Up" },
	down: { icon: IconArrowDown, label: "Down" },
	left: { icon: IconArrowLeft, label: "Left" },
	right: { icon: IconArrowRight, label: "Right" },
};

const LABELS = { esc: "Esc", space: "Space" };

type Letter =
	| "A"
	| "B"
	| "C"
	| "D"
	| "E"
	| "F"
	| "G"
	| "H"
	| "I"
	| "J"
	| "K"
	| "L"
	| "M"
	| "N"
	| "O"
	| "P"
	| "Q"
	| "R"
	| "S"
	| "T"
	| "U"
	| "V"
	| "W"
	| "X"
	| "Y"
	| "Z";
type Digit = "0" | "1" | "2" | "3" | "4" | "5" | "6" | "7" | "8" | "9";
type FunctionKey = `F${1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12}`;
type Punctuation = "," | "." | "/" | ";" | "'" | "[" | "]" | "-" | "=" | "`" | "\\";

type KeyName = IconKey | keyof typeof LABELS | Letter | Digit | FunctionKey | Punctuation;

interface KeycodeProps extends Omit<ComponentProps<"kbd">, "children"> {
	keys: KeyName[];
}

function KeyPart({ name }: { name: KeyName }) {
	if (name in ICONS) {
		const { icon: KeyIcon, label } = ICONS[name as IconKey];
		return <KeyIcon size="1.1em" stroke={2} role="img" aria-label={label} />;
	}
	return LABELS[name as keyof typeof LABELS] ?? name;
}

function Keycode({ keys, className, ...props }: KeycodeProps) {
	return (
		<kbd {...props} className={clsx(keycode, className)}>
			{keys.map((name) => (
				<KeyPart key={name} name={name} />
			))}
		</kbd>
	);
}

export { Keycode, type KeycodeProps, type KeyName };
