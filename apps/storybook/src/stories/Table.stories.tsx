import type { Meta, StoryObj } from "@storybook/react-vite";

import { Card, Table } from "@wwwares/ui-react";

const meta = {
	title: "Example/Table",
	component: Table,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<Card>
				<div style={{ flex: 1 }}>
					<Story />
				</div>
			</Card>
		),
	],
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof Table<{ id: number; name: string; price: number }>>;

const columns: Story["args"] = {
	columns: [
		{ id: "name", name: "Name", isRowHeader: true },
		{ id: "price", name: "Price" },
	],
};

export const Default: Story = {
	args: {
		...columns,
		items: [
			{ id: 1, name: "Keyboard", price: 100 },
			{ id: 2, name: "Monitor", price: 1000 },
		],
	},
};

export const Empty: Story = {
	args: { ...columns, items: [] },
};

export const EmptyWithContent: Story = {
	args: {
		...columns,
		items: [],
		selectionMode: "multiple",
		selectionBehavior: "toggle",
		emptyState: "No products match your filters",
	},
};
