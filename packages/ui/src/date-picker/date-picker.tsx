import clsx from "clsx";
import {
	type DatePickerProps,
	type DateValue,
	Calendar,
	CalendarCell,
	CalendarGrid,
	DateInput,
	DatePicker,
	DateSegment,
	Dialog,
	Group,
	Heading,
	Popover,
	Button as RACButton,
	CalendarGridHeader,
	CalendarHeaderCell,
	CalendarGridBody,
} from "react-aria-components";
import { Field, type FieldLayoutProps, type FieldTextProps } from "../field";
import { Button } from "../button";
import { IconCalendar, IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import {
	fieldStyles,
	calendarStyles,
	dateFieldStyles,
	textFieldRecipe,
	themeContract,
} from "@wwwares/ui-system";

type MyDatePickerProps<T extends DateValue> = Omit<DatePickerProps<T>, "children" | "className"> &
	FieldTextProps &
	FieldLayoutProps;

function MyDatePicker<T extends DateValue>({
	label,
	description,
	errorMessage,
	className,
	labelPosition,
	firstDayOfWeek,
	...props
}: MyDatePickerProps<T>) {
	return (
		<DatePicker {...props} className={clsx(fieldStyles.layout({ labelPosition }), className)}>
			<Field
				label={label}
				description={description}
				errorMessage={errorMessage}
				isRequired={props.isRequired}
			>
				<Group
					style={{
						display: "flex",
						width: "100%",
						justifyContent: "space-between",
					}}
					className={textFieldRecipe()}
				>
					{/* don't re-use DateField component based on examples */}
					<DateInput>
						{(segment) => (
							<DateSegment segment={segment} className={dateFieldStyles.dateSegmentStyles} />
						)}
					</DateInput>
					{/* vanilla button for now */}
					<RACButton style={{ display: "flex" }}>
						<IconCalendar size={20} color={themeContract.colors.blue[700]} />
					</RACButton>
				</Group>
			</Field>
			<Popover>
				<Dialog>
					<Calendar firstDayOfWeek={firstDayOfWeek} className={calendarStyles.containerStyles}>
						<header className={calendarStyles.headerStyles}>
							<Button slot="previous">
								<IconChevronLeft size={20} />
							</Button>
							<Heading style={{ flex: 1, textAlign: "center" }} />
							<Button slot="next">
								<IconChevronRight size={20} />
							</Button>
						</header>
						<CalendarGrid style={{ width: "100%", textAlign: "center" }}>
							<CalendarGridHeader className={calendarStyles.weekdayStyles}>
								{(day) => (
									<CalendarHeaderCell className={calendarStyles.cellStyles}>
										{day}
									</CalendarHeaderCell>
								)}
							</CalendarGridHeader>
							<CalendarGridBody>
								{(date) => <CalendarCell className={calendarStyles.cellStyles} date={date} />}
							</CalendarGridBody>
						</CalendarGrid>
					</Calendar>
				</Dialog>
			</Popover>
		</DatePicker>
	);
}

export { MyDatePicker as DatePicker };
