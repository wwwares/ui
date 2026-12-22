import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconFile, IconFolder, IconPhoto } from "@tabler/icons-react";
import { Box, Button, Flex, GridList, type GridListItemType } from "@wwwares/ui-react";

const files: GridListItemType[] = [
	{ id: "documents", content: "Documents", textValue: "Documents", icon: <IconFolder size={16} /> },
	{ id: "photo", content: "Beach.jpg", textValue: "Beach.jpg", icon: <IconPhoto size={16} /> },
	{ id: "notes", content: "Notes.txt", textValue: "Notes.txt", icon: <IconFile size={16} /> },
	{
		id: "archive",
		content: "Archive.zip",
		textValue: "Archive.zip",
		icon: <IconFile size={16} />,
		isDisabled: true,
	},
];

const meta = {
	title: "Example/GridList",
	component: GridList,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	args: { "aria-label": "Files", items: files },
	decorators: [
		(Story) => (
			<Box css={{ width: "280px" }}>
				<Story />
			</Box>
		),
	],
} satisfies Meta<typeof GridList>;

export default meta;
type Story = StoryObj<typeof GridList>;

export const Actions: Story = {
	args: { onAction: console.log },
};

export const SingleSelection: Story = {
	args: { selectionMode: "single", defaultSelectedKeys: ["photo"] },
};

export const MultipleSelection: Story = {
	args: { selectionMode: "multiple", defaultSelectedKeys: ["documents", "notes"] },
};

export const Empty: Story = {
	args: { items: [], renderEmptyState: () => "No files" },
};

const people: GridListItemType[] = [
	{ id: "ada", name: "Ada Lovelace", role: "Owner" },
	{ id: "grace", name: "Grace Hopper", role: "Editor" },
].map(({ id, name, role }) => ({
	id,
	textValue: name,
	content: (
		<Flex css={{ width: "100%", alignItems: "center", justifyContent: "space-between" }}>
			<div>
				<div>{name}</div>
				<Box css={{ fontSize: "$sm" }}>{role}</Box>
			</div>
			<Button onPress={() => console.log(id)}>Remove</Button>
		</Flex>
	),
}));

export const CustomContent: Story = {
	args: { "aria-label": "People", items: people, selectionMode: "multiple" },
};
