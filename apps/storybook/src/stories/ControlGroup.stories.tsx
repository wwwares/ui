import type { Meta, StoryObj } from "@storybook/react-vite";

import {
	Card,
	Checkbox,
	ControlGroup,
	DateField,
	DatePicker,
	Radio,
	RadioGroup,
	SegmentedControlGroup,
	SegmentedControlOption,
	Slider,
	Switch,
	Tag,
	TagGroup,
	TextField,
} from "@wwwares/ui-react";

const meta = {
	title: "Example/ControlGroup",
	component: ControlGroup,
	parameters: { layout: "padded" },
} satisfies Meta<typeof ControlGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

// Each control has to be a direct child of the group to get a divider.
const controls = [
	<TextField
		key="display-name"
		label="Display name"
		description="Shown on your profile and in comments."
		defaultValue="evan"
	/>,
	<TextField
		key="username"
		label="Username"
		description="Used in your profile URL."
		errorMessage="That username is taken."
		defaultValue="admin"
		isInvalid
	/>,
	<Switch
		key="email-alerts"
		label="Email alerts"
		description="Get an email when someone mentions you."
		defaultSelected
	/>,
	<TagGroup
		key="channels"
		label="Channels"
		description="Where we send reminders."
		errorMessage="Pick at least one."
		isInvalid
		selectionMode="multiple"
	>
		<Tag id="email">Email</Tag>
		<Tag id="push">Push</Tag>
		<Tag id="sms">SMS</Tag>
	</TagGroup>,
];

export const InACard: Story = {
	args: { title: "Profile", description: "How you appear to other people.", children: null },
	render: (args) => (
		<div style={{ width: 640 }}>
			<Card>
				<ControlGroup {...args}>
					{controls}
					<TextField
						label="Bio"
						description="A sentence or two about you."
						defaultValue="Designs things for the web."
						labelPosition="above"
					/>
				</ControlGroup>
			</Card>
		</div>
	),
};

export const CenterAligned: Story = {
	args: { ...InACard.args, align: "center" },
	render: (args) => (
		<div style={{ width: 640 }}>
			<Card>
				<ControlGroup {...args}>{controls}</ControlGroup>
			</Card>
		</div>
	),
};

export const Narrow: Story = {
	args: InACard.args,
	render: (args) => (
		<div style={{ width: 360 }}>
			<Card>
				<ControlGroup {...args}>{controls}</ControlGroup>
			</Card>
		</div>
	),
};

// The same props work on a control outside a group.
export const OutsideAGroup: Story = {
	args: InACard.args,
	render: () => (
		<div style={{ width: 640, display: "flex", flexDirection: "column", gap: 24 }}>
			<TextField
				label="Username"
				description="Used in your profile URL."
				errorMessage="That username is taken."
				defaultValue="admin"
				isInvalid
			/>
			<TextField
				label="Display name"
				description="Shown on your profile and in comments."
				defaultValue="evan"
				labelPosition="apart"
			/>
			<Switch label="Email alerts" description="Get an email when someone mentions you." />
		</div>
	),
};

export const EveryControl: Story = {
	args: InACard.args,
	render: (args) => (
		<div style={{ width: 640 }}>
			<Card>
				<ControlGroup {...args}>
					{controls}
					<Checkbox label="Public profile" description="Anyone can find you." />
					<RadioGroup label="Plan" description="Billed monthly." defaultValue="free">
						<Radio value="free" label="Free" />
						<Radio value="pro" label="Pro" />
					</RadioGroup>
					<DateField label="Birthday" description="Only you can see this." />
					<DatePicker label="Start date" errorMessage="Pick a later date." isInvalid />
					<Slider label="Volume" description="For notification sounds." defaultValue={40} />
					<SegmentedControlGroup
						label="Theme"
						description="Applies everywhere."
						defaultValue="light"
					>
						<SegmentedControlOption value="light" title="Light" />
						<SegmentedControlOption value="dark" title="Dark" />
					</SegmentedControlGroup>
				</ControlGroup>
			</Card>
		</div>
	),
};
