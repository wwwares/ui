import {
	Button as RACButton,
	type ButtonProps as RACButtonProps,
	ProgressBar as RACProgressBar,
} from "react-aria-components";
import { button, buttonContent, buttonSpinner, type ButtonVariants } from "@wwwares/ui-system";
import clsx from "clsx";
import { Spinner } from "../spinner";

type ButtonProps = RACButtonProps & ButtonVariants;

function Button(props: ButtonProps) {
	const recipeClass = button({
		intent: props.intent,
		variant: props.variant,
	});
	return (
		<RACButton {...props} className={clsx(recipeClass, "wwware-button")}>
			<span className={buttonContent}>
				{typeof props.children !== "function" && props.children}
			</span>
			{props.isPending && (
				<RACProgressBar isIndeterminate aria-label="Loading" className={buttonSpinner}>
					<Spinner size="sm" color="inherit" />
				</RACProgressBar>
			)}
		</RACButton>
	);
}

export { Button };
