import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconFile, IconFolder, IconPhoto } from "@tabler/icons-react";
import { Box, GridList, type GridListItemType } from "@wwwares/ui-react";

const files: GridListItemType[] = [
	{ id: "documents", content: "Documents", icon: <IconFolder size={16} /> },
	{ id: "photo", content: "Beach.jpg", icon: <IconPhoto size={16} /> },
	{ id: "notes", content: "Notes.txt", icon: <IconFile size={16} /> },
	{ id: "archive", content: "Archive.zip", icon: <IconFile size={16} />, isDisabled: true },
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
