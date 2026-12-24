import {
	Menu as RACMenu,
	MenuSection,
	MenuTrigger,
	OverlayTriggerStateContext,
	Popover,
	type MenuProps as RACMenuProps,
	type MenuTriggerProps as RACMenuTriggerProps,
} from "react-aria-components";
import { type ReactElement, type ReactNode, useContext } from "react";
import { MenuItem, type MenuItemType } from "./menu-item";
import { listStyles, popoverStyles } from "@wwwares/ui-system";

type TrayRender = (renderProps: { close(): void }) => ReactNode;
type MenuTray = { items: MenuItemType[] } | TrayRender;

interface MenuProps
	extends
		Omit<RACMenuProps<object>, "items" | "children" | "className" | "aria-label">,
		Omit<RACMenuTriggerProps, "children"> {
	/** Opens the menu and gives it a name */
	activator: ReactElement;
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

function Menu({
	activator,
	items,
	tray,
	isOpen,
	defaultOpen,
	onOpenChange,
	trigger,
	...props
}: MenuProps) {
	return (
		<MenuTrigger
			isOpen={isOpen}
			defaultOpen={defaultOpen}
			onOpenChange={onOpenChange}
			trigger={trigger}
		>
			{activator}
			<Popover className={popoverStyles.popover}>
				<RACMenu {...props} className={listStyles.list}>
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
				</RACMenu>
				{typeof tray === "function" && <MenuTrayContent render={tray} />}
			</Popover>
		</MenuTrigger>
	);
}

export { Menu, type MenuProps, type MenuItemType, type MenuTray };
