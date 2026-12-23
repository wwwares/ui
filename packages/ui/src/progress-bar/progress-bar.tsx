import { fieldStyles, progressBarStyles as cls } from "@wwwares/ui-system";
import clsx from "clsx";
import { useId } from "react";
import {
	ProgressBar as RACProgressBar,
	type ProgressBarProps as RACProgressBarProps,
	TextContext,
} from "react-aria-components";
import { Field, type FieldLayoutProps } from "../field";

type LabelProps =
	| { label: string }
	| { label?: undefined; "aria-label": string }
	| { label?: undefined; "aria-labelledby": string };

type ColorProps =
	| { intent?: "neutral" | "primary" | "success" | "warning" | "danger"; color?: undefined }
	| {
			intent?: undefined;
			/** Any CSS color */
			color: string;
	  };

type ProgressBarProps = Omit<
	RACProgressBarProps,
	"children" | "className" | "style" | "valueLabel"
> &
	FieldLayoutProps &
	LabelProps &
	ColorProps & {
		description?: string;
		/** Replaces the formatted value, e.g. "3 of 8 files" */
		valueLabel?: string;
		/** Removes the gap between the filled and empty parts. */
		isContinuous?: boolean;
	};

function ProgressBar({
	label = "",
	description,
	labelPosition,
	className,
	intent,
	color,
	isContinuous,
	...props
}: ProgressBarProps) {
	const descriptionId = useId();

	return (
		<RACProgressBar
			{...props}
			aria-describedby={clsx(description && descriptionId, props["aria-describedby"]) || undefined}
			className={clsx(fieldStyles.layout({ labelPosition }), className)}
		>
			{({ percentage, valueText, isIndeterminate }) => {
				const width = isIndeterminate ? undefined : `${percentage}%`;
				return (
					// Screen readers need this id to read the description.
					<TextContext.Provider
						value={{ slots: { description: { id: descriptionId }, errorMessage: {} } }}
					>
						<Field
							label={label}
							description={description}
							altContent={<span aria-hidden>{valueText}</span>}
						>
							<div className={cls.track}>
								{percentage !== 0 && (
									<div
										className={cls.fill({ intent, isContinuous, isIndeterminate })}
										style={{ width, backgroundColor: color }}
									/>
								)}
								<div className={cls.empty} />
							</div>
						</Field>
					</TextContext.Provider>
				);
			}}
		</RACProgressBar>
	);
}

export { ProgressBar, type ProgressBarProps };
