import type { Meta, StoryObj } from "@storybook/react-vite";
import { Fragment } from "react";

import {
	Card,
	ControlGroup,
	ProgressBar,
	type ProgressBarProps,
	TextField,
} from "@wwwares/ui-react";
import { themeContract } from "@wwwares/ui-system";

const { colors } = themeContract;

const meta = {
	title: "Example/ProgressBar",
	component: ProgressBar,
	parameters: { layout: "padded" },
	tags: ["autodocs"],
	decorators: [
		(Story) => (
			<Card>
				<div style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
					<Story />
				</div>
			</Card>
		),
	],
	args: { label: "Storage", value: 30 },
} satisfies Meta<typeof ProgressBar>;

export default meta;
type Story = StoryObj<ProgressBarProps>;

export const Default: Story = {};

export const Description: Story = {
	args: { description: "Upgrade your plan to get more space.", intent: "warning", value: 90 },
};

export const Continuous: Story = {
	args: { isContinuous: true, value: 90 },
};

export const Indeterminate: Story = {
	args: { label: "Connecting", isIndeterminate: true },
};

export const Intents: Story = {
	render: () => (
		<>
			{(["neutral", "primary", "success", "warning", "danger"] as const).map((intent) => (
				<ProgressBar key={intent} label={intent} intent={intent} value={50} />
			))}
		</>
	),
};

export const CustomColor: Story = {
	render: () => (
		<>
			<ProgressBar label="Theme color" color={colors.violet[600]} value={50} />
			<ProgressBar label="Light color" color={colors.teal[300]} value={50} />
			<ProgressBar label="Dark color" color="#1e1b4b" value={50} />
		</>
	),
};

export const Values: Story = {
	render: () => (
		<>
			{[0, 1, 99, 100].map((value) => (
				<Fragment key={value}>
					<ProgressBar label="Segmented" value={value} />
					<ProgressBar label="Continuous" value={value} isContinuous />
				</Fragment>
			))}
		</>
	),
};

export const ValueFormats: Story = {
	render: () => (
		<>
			<ProgressBar
				label="Budget"
				value={5000}
				maxValue={10000}
				formatOptions={{ style: "currency", currency: "USD" }}
			/>
			<ProgressBar
				label="Download"
				value={50}
				formatOptions={{ style: "unit", unit: "megabyte" }}
			/>
			<ProgressBar label="Upload" value={3} maxValue={8} valueLabel="3 of 8 files" />
		</>
	),
};

export const WithoutLabel: Story = {
	render: () => <ProgressBar aria-label="Monthly budget" intent="success" value={50} />,
};

export const InControlGroup: Story = {
	render: () => (
		<ControlGroup title="Workspace" description="Fields in a control group.">
			<TextField label="Name" defaultValue="wwwares" />
			<ProgressBar label="Storage" description="Shared by everyone." value={50} />
		</ControlGroup>
	),
};
