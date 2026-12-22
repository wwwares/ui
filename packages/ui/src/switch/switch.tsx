import { IconCheck, IconDots, IconX } from "@tabler/icons-react";
import { fieldStyles, switchSlots } from "@wwwares/ui-system";
import {
	SwitchButton as RACSwitchButton,
	SwitchField as RACSwitchField,
	type SwitchFieldProps as RACSwitchFieldProps,
} from "react-aria-components";
import { ToggleField, type ToggleTextProps } from "../field";
import { styled } from "../styled";

type SwitchProps = Omit<RACSwitchFieldProps, "children" | "className"> & ToggleTextProps;

const Box = styled("div");

function Switch({ label, description, errorMessage, labelPosition, ...props }: SwitchProps) {
	return (
		<RACSwitchField {...props} className={fieldStyles.column}>
			{({ isSelected }) => (
				<ToggleField
					button={RACSwitchButton}
					label={label}
					description={description}
					errorMessage={errorMessage}
					labelPosition={labelPosition}
					isRequired={props.isRequired}
				>
					<div className={switchSlots.switchRoot}>
						<div className={switchSlots.switchThumb}>
							<Box
								css={{
									color: "$stone400",
									justifySelf: "center",
									alignSelf: "center",
									display: "inline-grid",
								}}
							>
								<IconDots size="8" />
							</Box>
						</div>
						<span className={switchSlots.switchIcon}>
							{isSelected ? <IconCheck size="16px" /> : <IconX size="16px" />}
						</span>
					</div>
				</ToggleField>
			)}
		</RACSwitchField>
	);
}

export { Switch, type SwitchProps };
