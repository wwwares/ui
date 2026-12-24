import type { Meta, StoryObj } from "@storybook/react-vite";

import {
	IconDots,
	IconEye,
	IconLayoutGrid,
	IconLayoutNavbar,
	IconLayoutSidebar,
	IconMaximize,
} from "@tabler/icons-react";
import { Button, Flex, Keycode, Menu, type MenuItemType } from "@wwwares/ui-react";

const meta = {
	title: "Example/Menu",
	component: Menu,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
} satisfies Meta<typeof Menu>;

export default meta;
type Story = StoryObj<typeof meta>;

const actions: MenuItemType[] = [
	{ id: "duplicate", content: "Duplicate", keyCode: ["cmd", "D"] },
	{ id: "rename", content: "Rename" },
	{ id: "share", content: "Share…" },
	{ id: "delete", content: "Delete", keyCode: ["backspace"] },
];

const sort: MenuItemType[] = [
	{ id: "name", content: "Name" },
	{ id: "date", content: "Date modified" },
	{ id: "size", content: "Size" },
	{ id: "kind", content: "Kind" },
];

const view: MenuItemType[] = [
	{ id: "sidebar", content: "Show sidebar" },
	{ id: "toolbar", content: "Show toolbar" },
	{ id: "status", content: "Show status bar" },
	{ id: "preview", content: "Show preview" },
];

export const Default: Story = {
	args: { activator: <Button>Actions</Button>, items: actions },
};

export const IconActivator: Story = {
	args: {
		activator: (
			<Button variant="icon" aria-label="More actions">
				<IconDots size={16} />
			</Button>
		),
		items: actions,
	},
};

export const Links: Story = {
	args: {
		activator: <Button>Go to</Button>,
		items: [
			{ id: "home", content: "Home", href: "#home" },
			{ id: "invoices", content: "Invoices", href: "#invoices", isCurrent: true },
			{ id: "customers", content: "Customers", href: "#customers" },
			{ id: "settings", content: "Settings", href: "#settings" },
		],
	},
};

export const Selection: Story = {
	args: { activator: <Button>Menu</Button>, items: [] },
	render: () => (
		<Flex css={{ gap: "16px" }}>
			<Menu
				activator={<Button>Sort by</Button>}
				items={sort}
				selectionMode="single"
				defaultSelectedKeys={["date"]}
			/>
			<Menu
				activator={<Button>View</Button>}
				items={view}
				selectionMode="multiple"
				defaultSelectedKeys={["sidebar", "toolbar", "status"]}
			/>
		</Flex>
	),
};

// Every item shape at once, with and without each kind of tray.
const everything: MenuItemType[] = [
	{
		id: "sidebar",
		content: "Show sidebar",
		icon: <IconLayoutSidebar size={16} />,
		keyCode: ["cmd", "S"],
	},
	{ id: "toolbar", content: "Show toolbar", icon: <IconLayoutNavbar size={16} /> },
	{ id: "grid", content: "Show grid", icon: <IconLayoutGrid size={16} />, keyCode: ["cmd", "G"] },
	{ id: "status", content: "Show status bar" },
	{ id: "rulers", content: "Show rulers", keyCode: ["cmd", "R"] },
	{ id: "preview", content: "Show preview", icon: <IconEye size={16} />, isDisabled: true },
	{ id: "minimap", content: "Show minimap", isDisabled: true },
];

export const TrayItems: Story = {
	args: {
		activator: <Button>Actions</Button>,
		items: actions.slice(0, 3),
		tray: { items: [{ id: "delete", content: "Delete", keyCode: ["backspace"] }] },
	},
};

export const TrayContent: Story = {
	args: {
		activator: <Button>Sort by</Button>,
		items: sort,
		selectionMode: "single",
		defaultSelectedKeys: ["date"],
		tray: ({ close }) => (
			<Button intent="primary" onPress={close}>
				Apply
			</Button>
		),
	},
};

const everythingInTray: MenuItemType[] = [
	{
		id: "fullscreen",
		content: "Full screen",
		icon: <IconMaximize size={16} />,
		keyCode: ["ctrl", "cmd", "F"],
	},
	{ id: "actual", content: "Actual size", keyCode: ["cmd", "0"] },
	{ id: "customize", content: "Customize toolbar…", isDisabled: true },
];

export const KitchenSink: Story = {
	args: { activator: <Button>Menu</Button>, items: [] },
	render: () => (
		<Flex css={{ gap: "16px" }}>
			<Menu
				activator={<Button>View</Button>}
				items={everything}
				selectionMode="multiple"
				defaultSelectedKeys={["sidebar", "grid", "status", "preview"]}
			/>
			<Menu
				activator={<Button>View with tray items</Button>}
				items={everything}
				tray={{ items: everythingInTray }}
				selectionMode="multiple"
				defaultSelectedKeys={["sidebar", "grid", "status", "preview", "fullscreen"]}
			/>
			<Menu
				activator={<Button>View with tray content</Button>}
				items={everything}
				tray={({ close }) => (
					<Flex css={{ gap: "8px", justifyContent: "flex-end" }}>
						<Button onPress={close}>
							Reset <Keycode keys={["esc"]} />
						</Button>
						<Button intent="primary" onPress={close}>
							Apply <Keycode keys={["enter"]} />
						</Button>
					</Flex>
				)}
				selectionMode="multiple"
				defaultSelectedKeys={["sidebar", "grid", "status", "preview"]}
			/>
		</Flex>
	),
};
