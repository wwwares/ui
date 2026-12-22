import { IconCheck } from "@tabler/icons-react";
import { listStyles } from "@wwwares/ui-system";
import type { ReactNode } from "react";
import {
	type Key,
	GridList as RACGridList,
	GridListItem as RACGridListItem,
	type GridListItemProps as RACGridListItemProps,
	type GridListProps as RACGridListProps,
} from "react-aria-components";
import { Checkbox } from "../checkbox";

interface GridListItemType {
	content: ReactNode;
	/** Read by screen readers and matched when someone types to find a row */
	textValue: string;
	icon?: ReactNode;
	isDisabled?: RACGridListItemProps["isDisabled"];
	onAction?: RACGridListItemProps["onAction"];
	id: Key;
}

type GridListProps = Omit<
	RACGridListProps<GridListItemType>,
	"items" | "children" | "className" | "style" | "layout" | "orientation" | "dragAndDropHooks"
> & { items: GridListItemType[] } & ({ "aria-label": string } | { "aria-labelledby": string });

function GridListItem({ item }: { item: GridListItemType }) {
	return (
		<RACGridListItem
			id={item.id}
			textValue={item.textValue}
			className={listStyles.item}
			isDisabled={item.isDisabled}
			onAction={item.onAction}
		>
			{({ isSelected, selectionMode, selectionBehavior }) => {
				const hasCheckbox = selectionMode === "multiple" && selectionBehavior === "toggle";
				return (
					<>
						{hasCheckbox && <Checkbox slot="selection" noLabel />}
						{selectionMode !== "none" && !hasCheckbox && (
							<span className={listStyles.tick}>
								{isSelected && <IconCheck size={14} stroke={3} />}
							</span>
						)}
						{item.icon && <span>{item.icon}</span>}
						{item.content}
					</>
				);
			}}
		</RACGridListItem>
	);
}

function GridList(props: GridListProps) {
	return (
		<RACGridList {...props} className={listStyles.list}>
			{(item) => <GridListItem item={item} />}
		</RACGridList>
	);
}

export { GridList, type GridListProps, type GridListItemType };
