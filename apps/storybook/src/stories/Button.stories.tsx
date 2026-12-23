import type { Meta, StoryObj } from "@storybook/react-vite";
import { IconArtboard } from "@tabler/icons-react";
import { Fragment, useState } from "react";

import { Button, Card } from "@wwwares/ui-react";

// More on how to set up stories at: https://storybook.js.org/docs/writing-stories#default-export
const meta = {
	title: "Example/Button",
	component: Button,
	parameters: {
		// Optional parameter to center the component in the Canvas. More info: https://storybook.js.org/docs/configure/story-layout
		layout: "centered",
	},
	// This component will have an automatically generated Autodocs entry: https://storybook.js.org/docs/writing-docs/autodocs
	tags: ["autodocs"],
	// More on argTypes: https://storybook.js.org/docs/api/argtypes
	argTypes: {
		// backgroundColor: { control: "color" },
	},
	// Use `fn` to spy on the onClick arg, which will appear in the actions panel once invoked: https://storybook.js.org/docs/essentials/actions#action-args
	args: { isDisabled: false, intent: "neutral" },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

// More on writing stories with args: https://storybook.js.org/docs/writing-stories/args
export const Default: Story = {
	args: {
		// primary: true,
		// intent: "undefined",
		// variant: "default",
		children: <span>"Default"</span>,
	},
};

export const Primary: Story = {
	args: {
		intent: "primary",
		children: <span>"Primary"</span>,
	},
};
export const Danger: Story = {
	args: {
		intent: "danger",
		children: <span>"Danger"</span>,
	},
};

export const IconVariant: Story = {
	args: {
		variant: "icon",
		children: <IconArtboard />,
	},
};

const SaveButton = () => {
	const [isPending, setIsPending] = useState(false);
	const save = () => {
		setIsPending(true);
		setTimeout(() => setIsPending(false), 2000);
	};
	return (
		<Button intent="primary" isPending={isPending} onPress={save}>
			Save changes
		</Button>
	);
};

export const Pending: Story = {
	render: () => (
		<Card>
			<div style={{ display: "grid", gridTemplateColumns: "repeat(4, auto)", gap: "16px" }}>
				{[false, true].map((isPending) => (
					<Fragment key={String(isPending)}>
						<Button isPending={isPending}>Neutral</Button>
						<Button intent="primary" isPending={isPending}>
							Primary
						</Button>
						<Button intent="danger" isPending={isPending}>
							Danger
						</Button>
						<Button variant="icon" aria-label="Artboard" isPending={isPending}>
							<IconArtboard />
						</Button>
					</Fragment>
				))}
				<SaveButton />
			</div>
		</Card>
	),
};
