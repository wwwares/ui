import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";

import { themeContract } from "@wwwares/ui-system";
import { sideNavStyles } from "../../../../../packages/system/src/v-e/recipes/side-nav.candidate.css";

const meta = {
	title: "Candidates/Side nav",
	parameters: { layout: "centered" },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const sections = [
	{ title: "Main", links: ["Dashboard", "Analytics", "Notifications", "Transactions"] },
	{ title: "Data", links: ["Documents", "Finance", "Inventory", "Reports"] },
	{ title: "Other", links: ["Preferences", "Help and support", "Settings"] },
];

const icons: Record<string, string> = {
	Dashboard: "⌂",
	Analytics: "▤",
	Notifications: "◔",
	Transactions: "⇄",
	Documents: "▢",
	Finance: "◎",
	Inventory: "▣",
	Reports: "▥",
	Preferences: "◐",
	"Help and support": "?",
	Settings: "⚙",
};

const SideNav = ({ title, className }: { title: string; className?: string }) => {
	const [current, setCurrent] = useState("Dashboard");
	return (
		<div className={className} style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
			<strong style={{ color: themeContract.semantic.text.default }}>{title}</strong>
			<nav className={sideNavStyles.nav}>
				{sections.map((section, index) => (
					<div key={section.title} style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
						{index > 0 && <div className={sideNavStyles.divider} />}
						<div className={sideNavStyles.section}>{section.title}</div>
						{section.links.map((link) => (
							<a
								key={link}
								href="#"
								className={sideNavStyles.item}
								aria-current={link === current ? "page" : undefined}
								onClick={(event) => {
									event.preventDefault();
									setCurrent(link);
								}}
							>
								<span style={{ width: "1em", textAlign: "center" }}>{icons[link]}</span>
								{link}
							</a>
						))}
					</div>
				))}
			</nav>
		</div>
	);
};

export const SideBySide: Story = {
	render: () => (
		<div style={{ display: "flex", gap: "40px", alignItems: "flex-start" }}>
			<SideNav title="Gray hover, blue current page" />
		</div>
	),
};
