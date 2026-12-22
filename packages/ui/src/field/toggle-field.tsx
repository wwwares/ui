import { fieldStyles } from "@wwwares/ui-system";
import clsx from "clsx";
import type { ComponentType, ReactNode } from "react";
import { Label } from "../label";
import { FieldDescription, FieldErrorMessage, type FieldTextProps } from "./field";

type ToggleTextProps = FieldTextProps & {
	labelPosition?: "above" | "beside" | "apart";
};

type ToggleFieldProps = ToggleTextProps & {
	/** The clickable part that holds the label and the control */
	button: ComponentType<{ className?: string; children?: ReactNode }>;
	isRequired?: boolean;
	children: ReactNode;
};

/** Callers render this inside an element styled with `fieldStyles.column`. */
function ToggleField({
	button: Button,
	label,
	description,
	errorMessage,
	labelPosition,
	isRequired,
	children,
}: ToggleFieldProps) {
	return (
		<>
			{/* `.group` sits on the button so its data-* state attributes drive every
			    visual state of the control in CSS. */}
			<Button className={clsx("group", fieldStyles.toggle({ labelPosition }))}>
				<Label content={label} isRequired={isRequired} elementType="span" />
				{children}
			</Button>
			<FieldDescription>{description}</FieldDescription>
			<FieldErrorMessage>{errorMessage}</FieldErrorMessage>
		</>
	);
}

export { ToggleField, type ToggleTextProps };
