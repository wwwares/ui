import { tableStyles } from "@wwwares/ui-system";
import {
	Table as RACTable,
	TableHeader as RACTableHeader,
	TableBody as RACTableBody,
	Row as RACRow,
	Cell as RACCell,
	Column as RACColumn,
	TableProps as RACTableProps,
	Collection,
	Key,
} from "react-aria-components";
import type { ReactNode } from "react";
import { Flex } from "../flex";
import { Checkbox } from "../checkbox";
import { Box } from "../box";

type Column<T> = {
	id: keyof T & Key;
	name: string;
	isRowHeader?: boolean;
};

type TableProps<T extends { id: Key }> = {
	items: T[];
	columns: Column<T>[];
	selectionMode?: RACTableProps["selectionMode"];
	selectionBehavior?: RACTableProps["selectionBehavior"];
	onSelectionChange?: RACTableProps["onSelectionChange"];
	selectedKeys?: RACTableProps["selectedKeys"];
	onRowAction?: RACTableProps["onRowAction"];
	/** Shown in place of the rows when there are no items */
	emptyState?: ReactNode;
};
function Table<T extends { id: Key }>(props: TableProps<T>) {
	const {
		items,
		columns,
		selectionMode,
		selectionBehavior,
		onSelectionChange,
		selectedKeys,
		onRowAction,
		emptyState = "Nothing to show",
	} = props;

	return (
		<Flex className={tableStyles.tableContainerStyles}>
			<RACTable
				className={tableStyles.tableStyles}
				selectionMode={selectionMode}
				selectionBehavior={selectionBehavior}
				onSelectionChange={onSelectionChange}
				selectedKeys={selectedKeys}
				onRowAction={onRowAction}
			>
				<RACTableHeader columns={columns}>
					{selectionBehavior === "toggle" && (
						<RACColumn
							width={32}
							minWidth={32}
							style={{ width: 32 }}
							className={tableStyles.tableHeaderStyles}
						>
							<Checkbox slot="selection" noLabel />
							<Box className={tableStyles.tableCheckboxStyles} />
						</RACColumn>
					)}
					{/* use Collection to render dynamic header cols alongside the checkbox */}
					<Collection items={columns}>
						{(column) => (
							<RACColumn {...column} className={tableStyles.tableHeaderStyles}>
								{column.name}
							</RACColumn>
						)}
					</Collection>
				</RACTableHeader>
				<RACTableBody
					items={items}
					dependencies={[columns]}
					renderEmptyState={() => <div className={tableStyles.tableEmptyStyles}>{emptyState}</div>}
					className={tableStyles.tableBodyStyles}
				>
					{(item) => (
						<RACRow columns={columns} className={tableStyles.tableRowStyles}>
							{selectionBehavior === "toggle" && (
								<RACCell className={tableStyles.tableCellStyles}>
									<Checkbox slot="selection" noLabel />
								</RACCell>
							)}
							{/* use Collection to render dynamic row cells alongside the checkbox */}
							<Collection items={columns}>
								{(column) => {
									const value = item[column.id];
									return (
										<RACCell className={tableStyles.tableCellStyles}>
											{typeof value === "function" ? value() : value}
										</RACCell>
									);
								}}
							</Collection>
						</RACRow>
					)}
				</RACTableBody>
			</RACTable>
		</Flex>
	);
}

export { Table };
