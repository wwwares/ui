import clsx from "clsx";
import { fieldStyles, tagSlots } from "@wwwares/ui-system";
import {
	TagGroup as RACTagGroup,
	type TagGroupProps as RACTagGroupProps,
	TagList,
	type TagListProps as RACTagListProps,
} from "react-aria-components";
import { Field, type FieldLayoutProps } from "../field";

interface TagGroupProps<T>
	extends
		Omit<RACTagGroupProps, "children" | "className">,
		Pick<RACTagListProps<T>, "items" | "children" | "renderEmptyState">,
		FieldLayoutProps {
	label: string;
	description?: string;
	errorMessage?: string;
	isInvalid?: boolean;
}

function TagGroup<T extends object>(props: TagGroupProps<T>) {
	const {
		label,
		description,
		errorMessage,
		isInvalid,
		className,
		labelPosition,
		items,
		children,
		renderEmptyState,
		...rest
	} = props;

	return (
		<RACTagGroup {...rest} className={clsx(fieldStyles.layout({ labelPosition }), className)}>
			<Field
				label={label}
				description={description}
				errorMessage={isInvalid ? errorMessage : undefined}
			>
				<TagList items={items} renderEmptyState={renderEmptyState} className={tagSlots.tagWrapper}>
					{children}
				</TagList>
			</Field>
		</RACTagGroup>
	);
}

export { TagGroup, type TagGroupProps };
