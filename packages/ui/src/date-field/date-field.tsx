import clsx from "clsx";
import {
	type DateFieldProps,
	type DateValue,
	DateField,
	DateInput,
	DateSegment,
} from "react-aria-components";
import { fieldStyles, textFieldRecipe, dateFieldStyles } from "@wwwares/ui-system";
import { Field, type FieldLayoutProps, type FieldTextProps } from "../field";

type MyDateFieldProps<T extends DateValue> = Omit<DateFieldProps<T>, "children" | "className"> &
	FieldTextProps &
	FieldLayoutProps;

function MyDateField<T extends DateValue>({
	label,
	description,
	errorMessage,
	className,
	labelPosition,
	...props
}: MyDateFieldProps<T>) {
	return (
		<DateField {...props} className={clsx(fieldStyles.layout({ labelPosition }), className)}>
			<Field
				label={label}
				description={description}
				errorMessage={errorMessage}
				isRequired={props.isRequired}
			>
				<DateInput className={textFieldRecipe()}>
					{(segment) => (
						<DateSegment segment={segment} className={dateFieldStyles.dateSegmentStyles} />
					)}
				</DateInput>
			</Field>
		</DateField>
	);
}

export { MyDateField as DateField };
