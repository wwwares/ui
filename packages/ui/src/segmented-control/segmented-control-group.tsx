import clsx from "clsx";
import { fieldStyles, segmentedControlStyles } from "@wwwares/ui-system";
import type { ReactNode } from "react";
import {
	RadioGroup as RACRadioGroup,
	type RadioGroupProps as RACRadioGroupProps,
} from "react-aria-components";
import { Field, type FieldLayoutProps, type FieldTextProps } from "../field";

type SegmentedControlGroupProps = Omit<RACRadioGroupProps, "children" | "className"> &
	Partial<FieldTextProps> &
	FieldLayoutProps & {
		children?: ReactNode;
	};

function SegmentedControlGroup({
	label = "",
	description,
	errorMessage,
	className,
	labelPosition,
	children,
	...props
}: SegmentedControlGroupProps) {
	return (
		<RACRadioGroup {...props} className={clsx(fieldStyles.layout({ labelPosition }), className)}>
			<Field
				label={label}
				description={description}
				errorMessage={errorMessage}
				isRequired={props.isRequired}
			>
				<div className={segmentedControlStyles.container}>{children}</div>
			</Field>
		</RACRadioGroup>
	);
}

export { SegmentedControlGroup, type SegmentedControlGroupProps };
