import type { Meta, StoryObj } from "@storybook/react-vite";

import {
	Button,
	Checkbox,
	Radio,
	RadioGroup,
	SegmentedControlGroup,
	SegmentedControlOption,
	Switch,
	Tag,
	TagGroup,
} from "@wwwares/ui-react";
import { themeContract } from "@wwwares/ui-system";
import {
	softSheen,
	splitSheen,
} from "../../../../../packages/system/src/v-e/recipes/selected-gloss.candidate.css";

const meta = {
	title: "Candidates/Selected gloss",
	parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const Column = ({ title, className }: { title: string; className?: string }) => (
	<div
		className={className}
		style={{ display: "flex", flexDirection: "column", gap: "20px", width: "260px" }}
	>
		<strong style={{ color: themeContract.semantic.text.default }}>{title}</strong>
		<Button intent="primary">Save</Button>
		<div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
			<Checkbox label="Selected" defaultSelected />
			<Checkbox label="Not selected" />
		</div>
		<RadioGroup label="Radio" defaultValue="one">
			<Radio label="One" value="one" />
			<Radio label="Two" value="two" />
		</RadioGroup>
		<Switch label="Switch" defaultSelected />
		<SegmentedControlGroup defaultValue="1">
			<SegmentedControlOption value="1" title="One" />
			<SegmentedControlOption value="2" title="Two" />
			<SegmentedControlOption value="3" title="Three" />
		</SegmentedControlGroup>
		<TagGroup label="Tags" selectionMode="single" defaultSelectedKeys={["a"]}>
			<Tag id="a">Selected</Tag>
			<Tag id="b">Other</Tag>
		</TagGroup>
	</div>
);

export const SideBySide: Story = {
	render: () => (
		<div style={{ display: "flex", gap: "48px" }}>
			<Column title="Current" />
			<Column title="Soft sheen" className={softSheen} />
			<Column title="Split sheen" className={splitSheen} />
		</div>
	),
};
