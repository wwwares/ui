import type { Meta, StoryObj } from "@storybook/react-vite";
import {
	IconArrowRight,
	IconDots,
	IconDownload,
	IconPencil,
	IconPlus,
	IconSettings,
	IconTrash,
} from "@tabler/icons-react";
import { Fragment, type ReactNode } from "react";

import { Card } from "@wwwares/ui-react";
import { themeContract } from "@wwwares/ui-system";
import { ButtonCandidate as Button } from "../../../../../packages/ui/src/button/button.candidate";

const meta = {
	title: "Candidates/Button",
	parameters: { layout: "padded" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const { text } = themeContract.semantic;

const variants = ["solid", "ghost"] as const;
const looks = [
	{ intent: "neutral", label: "Edit", icon: <IconPencil /> },
	{ intent: "primary", label: "Create", icon: <IconPlus /> },
	{ intent: "danger", label: "Delete", icon: <IconTrash /> },
] as const;

const Heading = ({ children }: { children?: ReactNode }) => (
	<span style={{ color: text.label, fontSize: "12px" }}>{children}</span>
);

export const Matrix: Story = {
	render: () => (
		<Card css={{ width: "720px" }}>
			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(7, auto)",
					gap: "16px",
					alignItems: "center",
					justifyItems: "start",
				}}
			>
				{["", "Text", "iconLeft", "iconRight", "icon", "Disabled", "Pending"].map((heading) => (
					<Heading key={heading}>{heading}</Heading>
				))}
				{variants.map((variant) =>
					looks.map(({ intent, label, icon }) => {
						const look = { variant, intent };
						return (
							<Fragment key={`${variant} ${intent}`}>
								<Heading>
									{variant} {intent}
								</Heading>
								<Button {...look}>{label}</Button>
								<Button {...look} iconLeft={icon}>
									{label}
								</Button>
								<Button {...look} iconRight={<IconArrowRight />}>
									{label}
								</Button>
								<Button {...look} icon={icon} aria-label={label} />
								<Button {...look} icon={icon} aria-label={label} isDisabled />
								<Button {...look} icon={icon} aria-label={label} isPending />
							</Fragment>
						);
					}),
				)}
			</div>
		</Card>
	),
};

const invoices = ["Invoice 31", "Invoice 32", "Invoice 33"];

export const InContext: Story = {
	render: () => (
		<Card css={{ width: "480px" }}>
			<div style={{ display: "flex", flexDirection: "column", gap: "12px", flex: 1 }}>
				<div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
					<strong style={{ color: text.default, flex: 1 }}>Invoices</strong>
					<Button variant="ghost" icon={<IconSettings />} aria-label="Settings" href="#settings" />
					<Button iconLeft={<IconDownload />} href="#export">
						Export
					</Button>
					<Button intent="primary" iconLeft={<IconPlus />}>
						New invoice
					</Button>
				</div>
				{invoices.map((invoice) => (
					<div key={invoice} style={{ display: "flex", gap: "4px", alignItems: "center" }}>
						<span style={{ color: text.label, flex: 1 }}>{invoice}</span>
						<Button variant="ghost" icon={<IconPencil />} aria-label={`Edit ${invoice}`} />
						<Button
							variant="ghost"
							intent="danger"
							icon={<IconTrash />}
							aria-label={`Delete ${invoice}`}
						/>
						<Button variant="ghost" icon={<IconDots />} aria-label={`More for ${invoice}`} />
					</div>
				))}
				<div style={{ display: "flex", gap: "8px", justifyContent: "flex-end" }}>
					<Button variant="ghost">Cancel</Button>
					<Button intent="danger" iconLeft={<IconTrash />}>
						Delete all
					</Button>
				</div>
			</div>
		</Card>
	),
};
