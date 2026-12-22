import type { Meta, StoryObj } from "@storybook/react-vite";

import {
	IconEye,
	IconLayoutGrid,
	IconLayoutNavbar,
	IconLayoutSidebar,
	IconMaximize,
} from "@tabler/icons-react";
import { Button, Flex, Keycode, MenuButton, type MenuItemType } from "@wwwares/ui-react";

const meta = {
	title: "Example/Menu",
	component: MenuButton,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
} satisfies Meta<typeof MenuButton>;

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
	args: { label: "Actions", items: actions },
};

export const Selection: Story = {
	args: { items: [] },
	render: () => (
		<Flex css={{ gap: "16px" }}>
			<MenuButton
				label="Sort by"
				items={sort}
				selectionMode="single"
				defaultSelectedKeys={["date"]}
			/>
			<MenuButton
				label="View"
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
		label: "Actions",
		items: actions.slice(0, 3),
		tray: { items: [{ id: "delete", content: "Delete", keyCode: ["backspace"] }] },
	},
};

export const TrayContent: Story = {
	args: {
		label: "Sort by",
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
	args: { items: [] },
	render: () => (
		<Flex css={{ gap: "16px" }}>
			<MenuButton
				label="View"
				items={everything}
				selectionMode="multiple"
				defaultSelectedKeys={["sidebar", "grid", "status", "preview"]}
			/>
			<MenuButton
				label="View with tray items"
				items={everything}
				tray={{ items: everythingInTray }}
				selectionMode="multiple"
				defaultSelectedKeys={["sidebar", "grid", "status", "preview", "fullscreen"]}
			/>
			<MenuButton
				label="View with tray content"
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
