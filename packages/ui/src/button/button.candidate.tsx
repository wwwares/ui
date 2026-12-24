import { buttonSpinner } from "@wwwares/ui-system";
import type { ReactNode } from "react";
import {
	Button as RACButton,
	type ButtonProps as RACButtonProps,
	Link as RACLink,
	type LinkProps as RACLinkProps,
	ProgressBar as RACProgressBar,
} from "react-aria-components";
import { buttonCandidateStyles } from "../../../system/src/v-e/recipes/button.candidate.css";
import { Spinner } from "../spinner";

type ButtonLook = {
	/** Sets the color */
	intent?: "neutral" | "primary" | "danger";
	/** Sets the background */
	variant?: "solid" | "ghost";
};

type TextContent = {
	children: ReactNode;
	iconLeft?: ReactNode;
	iconRight?: ReactNode;
	icon?: undefined;
	"aria-label"?: string;
};

/** React Aria names a button that has a `slot`, e.g. the calendar arrows. */
type IconName = { "aria-label": string } | { "aria-labelledby": string } | { slot: string };

type IconContent = {
	icon: ReactNode;
	children?: undefined;
	iconLeft?: undefined;
	iconRight?: undefined;
} & IconName;

type LinkOnlyProp = Exclude<keyof RACLinkProps, keyof RACButtonProps>;

type ContentProp = "children" | "aria-label";

type ButtonElement =
	| (Omit<RACButtonProps, ContentProp> & { [K in LinkOnlyProp]?: undefined })
	| (Omit<RACLinkProps, ContentProp> & { href: string });

type ButtonCandidateProps = ButtonLook & (TextContent | IconContent) & ButtonElement;

const s = buttonCandidateStyles;

function ButtonCandidate({
	intent,
	variant,
	icon,
	iconLeft,
	iconRight,
	children,
	...props
}: ButtonCandidateProps) {
	const className = s.button({
		intent,
		variant,
		isIconOnly: !!icon,
		hasIconLeft: !!iconLeft,
		hasIconRight: !!iconRight,
	});

	const content = (
		<span className={s.content}>
			{icon}
			{iconLeft}
			{children}
			{iconRight}
		</span>
	);

	if (props.href !== undefined) {
		return (
			<RACLink {...props} className={className}>
				{content}
			</RACLink>
		);
	}

	return (
		<RACButton {...props} className={className}>
			{content}
			{props.isPending && (
				<RACProgressBar isIndeterminate aria-label="Loading" className={buttonSpinner}>
					<Spinner size="sm" color="inherit" />
				</RACProgressBar>
			)}
		</RACButton>
	);
}

export { ButtonCandidate, type ButtonCandidateProps };
