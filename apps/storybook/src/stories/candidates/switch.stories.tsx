import type { Meta, StoryObj } from "@storybook/react-vite";
import { type ComponentType, useState } from "react";

import {
	Alert,
	Button,
	Card,
	Checkbox,
	ControlGroup,
	DateField,
	DatePicker,
	Radio,
	RadioGroup,
	SegmentedControlGroup,
	SegmentedControlOption,
	Select,
	Slider,
	Switch,
	type SwitchProps,
	Table,
	Tag,
	TagGroup,
	TextField,
} from "@wwwares/ui-react";
import { themeContract } from "@wwwares/ui-system";
import { SwitchCandidate } from "../../../../../packages/ui/src/switch/switch.candidate";

const meta = {
	title: "Candidates/Switch",
	parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

type SwitchComponent = ComponentType<SwitchProps>;

const timeZones = [
	{ value: "pst", label: "Pacific time" },
	{ value: "est", label: "Eastern time" },
];

const Settings = ({ title, switch: Toggle }: { title: string; switch: SwitchComponent }) => {
	const [timeZone, setTimeZone] = useState("pst");
	return (
		<div style={{ display: "flex", flexDirection: "column", gap: "12px", width: "560px" }}>
			<strong style={{ color: themeContract.semantic.text.default }}>{title}</strong>
			<Card>
				<ControlGroup title="Notifications" description="Choose what we send you and when.">
					<TextField label="Display name" defaultValue="evan" />
					<Toggle
						label="Email alerts"
						description="Get an email when someone mentions you."
						defaultSelected
					/>
					<Toggle label="Weekly summary" />
					<DateField label="Start date" />
					<Slider label="Volume" defaultValue={40} />
					<Toggle label="Play sounds" defaultSelected />
					<SegmentedControlGroup label="Theme" defaultValue="light">
						<SegmentedControlOption value="light" title="Light" />
						<SegmentedControlOption value="dark" title="Dark" />
					</SegmentedControlGroup>
					<Checkbox label="Public profile" defaultSelected />
				</ControlGroup>
			</Card>
			<Card>
				<div style={{ display: "flex", flexDirection: "column", gap: "16px", flex: 1 }}>
					<Select
						label="Time zone"
						options={timeZones}
						value={timeZone}
						onChange={(event) => setTimeZone(event.currentTarget.value)}
					/>
					<Toggle label="Set automatically" defaultSelected />
					<Toggle label="Use a 24-hour clock" />
					<RadioGroup label="Week starts on" defaultValue="monday">
						<Radio label="Monday" value="monday" />
						<Radio label="Sunday" value="sunday" />
					</RadioGroup>
					<Button intent="primary">Save</Button>
				</div>
			</Card>
		</div>
	);
};

export const SideBySide: Story = {
	render: () => (
		<div style={{ display: "flex", flexWrap: "wrap", gap: "48px" }}>
			<Settings title="Current" switch={Switch} />
			<Settings title="Candidate" switch={SwitchCandidate} />
		</div>
	),
};

/** The Home tab of the sandbox. */
export const Sandbox: Story = {
	render: () => (
		<Card css={{ width: "700px" }}>
			<div style={{ display: "flex", gap: "16px", flexDirection: "column", flex: 1 }}>
				<Alert
					variant="info"
					title="Welcome to the sandbox"
					description="Here are a bunch of components"
					striped
				/>
				<Table
					columns={[
						{ id: "name", name: "Name" },
						{ id: "gp", name: "Price" },
					]}
					items={[
						{ id: 1, name: "User 2", gp: 100 },
						{ id: 3, name: "User 3", gp: 1000 },
						{ id: 2, name: "User 1", gp: 2000 },
					]}
					selectionMode="multiple"
					selectionBehavior="toggle"
				/>
				<DatePicker label="Event date" />
				<DateField label="Which day" />
				<div style={{ display: "flex", gap: "32px" }}>
					<TextField label="First name" isRequired />
					<TextField label="Last name" />
				</div>
				<TextField label="Favourite movie" />
				<SwitchCandidate label="Activate" />
				<SwitchCandidate label="Turn it on" labelPosition="apart" />
				<Select
					label="Preffered address"
					value="cottage"
					options={[
						{ label: "Home", value: "home" },
						{ label: "Cottage", value: "cottage" },
						{ label: "Office :(", value: "office" },
					]}
				/>
				<TagGroup label="Filters" selectionMode="single" onRemove={console.log}>
					<Tag>Trending</Tag>
					<Tag>Popular</Tag>
					<Tag>Latest</Tag>
				</TagGroup>
				<Slider label="Slide me" defaultValue={1} minValue={1} maxValue={100} />
				<div
					style={{
						display: "flex",
						gap: "8px",
						flexDirection: "column",
						marginTop: "8px",
					}}
				>
					<Checkbox label="Allow us to collect a ton of metrics" />
					<Checkbox label="Share your workspaces with colleiges" />
					<Checkbox label="Automatically set your status as away" />
					<Checkbox label="Use system theme" />
				</div>

				<div
					style={{
						display: "flex",
						gap: "16px",
						justifyContent: "space-between",
						marginTop: "16px",
					}}
				>
					<Button intent="danger">Delete</Button>
					<div
						style={{
							display: "flex",
							gap: "16px",
							justifyContent: "flex-end",
						}}
					>
						<Button>Cancel</Button>
						<Button intent="primary">Save</Button>
					</div>
				</div>
			</div>
		</Card>
	),
};
