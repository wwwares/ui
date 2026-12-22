import { controlGroupStyles, fieldStyles } from "@wwwares/ui-system";
import { Children, Fragment, isValidElement, type ReactNode, useId } from "react";
import { Divider } from "../divider";

type ControlGroupProps = {
	title: string;
	description?: string;
	align?: "start" | "center";
	children: ReactNode;
};

function ControlGroup({ title, description, align, children }: ControlGroupProps) {
	const titleId = useId();
	const descriptionId = useId();
	return (
		<div
			role="group"
			className={controlGroupStyles.group}
			aria-labelledby={titleId}
			aria-describedby={description ? descriptionId : undefined}
		>
			<div className={fieldStyles.column}>
				<h3 id={titleId} className={controlGroupStyles.title}>
					{title}
				</h3>
				{description && (
					<p id={descriptionId} className={fieldStyles.description}>
						{description}
					</p>
				)}
			</div>
			<div className={controlGroupStyles.headerDivider}>
				<Divider variant="recessed" />
			</div>
			<div className={controlGroupStyles.rows({ align })}>
				{Children.toArray(children).map((child, index) => (
					<Fragment key={isValidElement(child) ? child.key : index}>
						{index > 0 && <Divider variant="recessed" />}
						{child}
					</Fragment>
				))}
			</div>
		</div>
	);
}

export { ControlGroup, type ControlGroupProps };
