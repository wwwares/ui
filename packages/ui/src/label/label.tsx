import { labelStyles } from "@wwwares/ui-system";
import type { ReactNode } from "react";
import { Label as RACLabel, type LabelProps as RACLabelProps } from "react-aria-components";
import { styled } from "../styled";

const Span = styled("span");

type LabelProps = Omit<RACLabelProps, "children" | "className"> & {
	content: string;
	isRequired?: boolean;
	/** Secondary value shown alongside the label */
	altContent?: ReactNode;
};

function Label({ content, isRequired, altContent, ...props }: LabelProps) {
	if (content === "") return null;

	return (
		<RACLabel {...props} className={labelStyles}>
			<span>
				{content}
				{isRequired && <Span css={{ color: "$red700", marginLeft: "$1" }}>*</Span>}
			</span>
			{altContent}
		</RACLabel>
	);
}

export { Label, type LabelProps };
