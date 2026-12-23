import { IconCheck, IconDots, IconX } from "@tabler/icons-react";
import { fieldStyles } from "@wwwares/ui-system";
import {
	SwitchButton as RACSwitchButton,
	SwitchField as RACSwitchField,
} from "react-aria-components";
import { switchCandidateStyles } from "../../../system/src/v-e/recipes/switch.candidate.css";
import { ToggleField } from "../field";
import type { SwitchProps } from "./switch";

function SwitchCandidate({
	label,
	description,
	errorMessage,
	labelPosition,
	...props
}: SwitchProps) {
	return (
		<RACSwitchField {...props} className={fieldStyles.column}>
			<ToggleField
				button={RACSwitchButton}
				label={label}
				description={description}
				errorMessage={errorMessage}
				labelPosition={labelPosition}
				isRequired={props.isRequired}
			>
				<div className={switchCandidateStyles.root}>
					<div className={switchCandidateStyles.strip}>
						<div className={switchCandidateStyles.onPanel}>
							<IconCheck size="16" />
						</div>
						<div className={switchCandidateStyles.offPanel}>
							<IconX size="16" />
						</div>
						<div className={switchCandidateStyles.thumb}>
							<IconDots size="8" />
						</div>
					</div>
				</div>
			</ToggleField>
		</RACSwitchField>
	);
}

export { SwitchCandidate };
