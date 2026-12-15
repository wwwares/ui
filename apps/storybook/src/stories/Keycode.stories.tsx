import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button, Keycode } from "@wwwares/ui-react";
import { themeContract } from "@wwwares/ui-system";

const meta = {
	title: "Example/Keycode",
	component: Keycode,
	parameters: { layout: "centered" },
	tags: ["autodocs"],
	args: { keys: ["cmd", "K"] },
} satisfies Meta<typeof Keycode>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

const { bg, text } = themeContract.semantic;

const surfaces = {
	"surface.page": bg.surface.page,
	"surface.nav": bg.surface.nav,
	"surface.card": bg.surface.card,
	"surface.floating": bg.surface.floating,
	"surface.modal": bg.surface.modal,
	"fill.chrome": bg.fill.chrome,
	"fill.band": bg.fill.band,
	"fill.tray": bg.fill.tray,
	"item.highlighted": bg.item.highlighted,
	"ridge.primary": bg.ridge.interactive.primary.default,
	"feedback.success": bg.feedback.success.default,
	"feedback.error": bg.feedback.error.default,
	"feedback.warning": bg.feedback.warning.default,
	"feedback.info": bg.feedback.info.default,
};

const intents = ["neutral", "primary", "danger"] as const;

export const EverySurface: Story = {
	render: () => (
		<div style={{ display: "grid", gridTemplateColumns: "repeat(3, 200px)", gap: "12px" }}>
			{Object.entries(surfaces).map(([name, background]) => (
				<div
					key={name}
					style={{
						display: "flex",
						alignItems: "center",
						gap: "8px",
						padding: "12px",
						borderRadius: themeContract.radii.md,
						border: `1px solid ${themeContract.semantic.borders.surface.hairline}`,
						background,
						color: name === "ridge.primary" ? themeContract.colors.white : text.label,
						fontSize: "13px",
					}}
				>
					{name}
					<Keycode keys={["cmd", "K"]} />
				</div>
			))}
			{intents.map((intent) => (
				<Button key={intent} intent={intent}>
					{intent} <Keycode keys={["cmd", "K"]} />
				</Button>
			))}
		</div>
	),
};
