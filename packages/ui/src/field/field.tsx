import { fieldStyles } from "@wwwares/ui-system";
import { type ReactNode, useContext } from "react";
import { FieldError, FieldErrorContext, Text, type ValidationResult } from "react-aria-components";
import { Label } from "../label";

type FieldTextProps = {
	label: string;
	description?: string;
	errorMessage?: string | ((validation: ValidationResult) => string);
};

type FieldLayoutProps = {
	className?: string;
	labelPosition?: "above" | "apart";
};

function FieldDescription({ children }: { children?: string }) {
	if (!children) return null;
	return (
		<Text slot="description" className={fieldStyles.description}>
			{children}
		</Text>
	);
}

function FieldErrorMessage({ children }: { children?: FieldTextProps["errorMessage"] }) {
	const validation = useContext(FieldErrorContext);
	if (validation) {
		return <FieldError className={fieldStyles.errorMessage}>{children}</FieldError>;
	}
	if (typeof children === "function") return null;
	// Stays mounted while empty so RAC links an error that's set later.
	return (
		<Text slot="errorMessage" className={fieldStyles.errorMessage}>
			{children}
		</Text>
	);
}

type FieldProps = FieldTextProps & {
	isRequired?: boolean;
	/** Secondary value shown alongside the label */
	altContent?: ReactNode;
	children: ReactNode;
};

/** Callers render this inside an element styled with `fieldStyles.layout`. */
function Field({ label, description, errorMessage, isRequired, altContent, children }: FieldProps) {
	return (
		<>
			<div className={fieldStyles.labelColumn}>
				<Label content={label} isRequired={isRequired} altContent={altContent} />
				<FieldDescription>{description}</FieldDescription>
			</div>
			<div className={fieldStyles.controlColumn}>
				{children}
				<FieldErrorMessage>{errorMessage}</FieldErrorMessage>
			</div>
		</>
	);
}

export { Field, FieldDescription, FieldErrorMessage, type FieldLayoutProps, type FieldTextProps };
