import {
	Menu,
	MenuSection,
	MenuTrigger,
	OverlayTriggerStateContext,
	Popover,
	type MenuProps as RACMenuProps,
	type MenuTriggerProps as RACMenuTriggerProps,
} from "react-aria-components";
import { type ReactNode, useContext } from "react";
import { Button } from "../button";
import { MenuItem, type MenuItemType } from "./menu-item";
import { listStyles, popoverStyles } from "@wwwares/ui-system";

type TrayRender = (renderProps: { close(): void }) => ReactNode;
type MenuTray = { items: MenuItemType[] } | TrayRender;

interface RACMenuButtonProps<T>
	extends Omit<RACMenuProps<T>, "items">, Omit<RACMenuTriggerProps, "children"> {
	label?: string;
}

interface MenuButtonProps<T> extends RACMenuButtonProps<T> {
	items: MenuItemType[];
	tray?: MenuTray;
}

function MenuItems({ items }: { items: MenuItemType[] }) {
	return items.map((item) => <MenuItem key={item.id} item={item} />);
}

function MenuTrayContent({ render }: { render: TrayRender }) {
	const state = useContext(OverlayTriggerStateContext);
	return <div className={popoverStyles.tray}>{render({ close: () => state?.close() })}</div>;
}

function MenuButton<T extends object>({ label, items, tray, ...props }: MenuButtonProps<T>) {
	return (
		<MenuTrigger {...props}>
			<Button>{label}</Button>
			<Popover className={popoverStyles.popover}>
				<Menu {...props} className={listStyles.list}>
					{/*Render a section if there is a tray (second section)*/}
					{tray ? (
						<MenuSection className={popoverStyles.raised}>
							<MenuItems items={items} />
						</MenuSection>
					) : (
						<MenuItems items={items} />
					)}
					{typeof tray === "object" && (
						<MenuSection className={popoverStyles.tray}>
							<MenuItems items={tray.items} />
						</MenuSection>
					)}
				</Menu>
				{typeof tray === "function" && <MenuTrayContent render={tray} />}
			</Popover>
		</MenuTrigger>
	);
}

export { MenuButton, type MenuButtonProps, type MenuItemType, type MenuTray };
