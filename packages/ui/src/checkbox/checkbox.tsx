import {
	CheckboxButton as RACCheckboxButton,
	CheckboxField as RACCheckboxField,
	type CheckboxFieldProps as RACCheckboxFieldProps,
} from "react-aria-components";
import { ToggleField, type ToggleTextProps } from "../field";
import { IconCheck } from "@tabler/icons-react";
import { checkIconStyles, checkMarkStyles, fieldStyles } from "@wwwares/ui-system";

type CheckboxProps = Omit<RACCheckboxFieldProps, "children" | "className"> &
	Omit<ToggleTextProps, "label"> &
	({ label: string; noLabel?: never } | { label?: never; noLabel: true });

function Checkbox({
	label = "",
	description,
	errorMessage,
	labelPosition,
	...props
}: CheckboxProps) {
	return (
		<RACCheckboxField {...props} className={fieldStyles.column}>
			<ToggleField
				button={RACCheckboxButton}
				label={label}
				description={description}
				errorMessage={errorMessage}
				labelPosition={labelPosition}
				isRequired={props.isRequired}
			>
				<div className={checkIconStyles}>
					<IconCheck size={14} stroke={3} className={checkMarkStyles} />
				</div>
			</ToggleField>
		</RACCheckboxField>
	);
}

export { Checkbox };
