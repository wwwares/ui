import clsx from "clsx";
import { fieldStyles, textFieldRecipe } from "@wwwares/ui-system";
import {
	Input as RACInput,
	TextField as RACTextField,
	type TextFieldProps as RACTextFieldProps,
} from "react-aria-components";
import { Field, type FieldLayoutProps, type FieldTextProps } from "../field";

type TextFieldProps = Omit<RACTextFieldProps, "children" | "className"> &
	FieldTextProps &
	FieldLayoutProps & {
		placeholder?: string;
	};

function TextField({
	label,
	description,
	errorMessage,
	labelPosition,
	className,
	placeholder,
	...props
}: TextFieldProps) {
	return (
		<RACTextField {...props} className={clsx(fieldStyles.layout({ labelPosition }), className)}>
			<Field
				label={label}
				description={description}
				errorMessage={errorMessage}
				isRequired={props.isRequired}
			>
				<RACInput placeholder={placeholder} className={textFieldRecipe()} />
			</Field>
		</RACTextField>
	);
}

export { TextField, type TextFieldProps };
