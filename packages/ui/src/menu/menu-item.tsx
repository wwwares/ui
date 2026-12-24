import { IconCheck } from "@tabler/icons-react";
import {
	type Key,
	MenuItem as RACMenuItem,
	type MenuItemProps as RACMenuItemProps,
} from "react-aria-components";
import { listStyles } from "@wwwares/ui-system";
import type { ReactNode } from "react";
import { Keycode, type KeyName } from "../keycode";

interface MenuItemType {
	content: string;
	icon?: ReactNode;
	/** Makes the item a link */
	href?: RACMenuItemProps["href"];
	isDisabled?: RACMenuItemProps["isDisabled"];
	onAction?: RACMenuItemProps["onAction"];
	id: Key;
	keyCode?: KeyName[];
}

interface MenuItemProps extends RACMenuItemProps {
	item: MenuItemType;
}

function MenuItem(props: MenuItemProps) {
	const { item } = props;

	return (
		<RACMenuItem
			id={item.id}
			textValue={item.content}
			className={listStyles.item}
			href={item.href}
			isDisabled={item.isDisabled}
			onAction={item.onAction}
		>
			{({ isSelected, selectionMode }) => (
				<>
					{selectionMode !== "none" && (
						<span className={listStyles.tick}>
							{isSelected && <IconCheck size={14} stroke={3} />}
						</span>
					)}
					{item.icon && <span>{item.icon}</span>}
					{item.content}
					{item.keyCode && <Keycode keys={item.keyCode} />}
				</>
			)}
		</RACMenuItem>
	);
}

export { MenuItem, type MenuItemType, type MenuItemProps };
