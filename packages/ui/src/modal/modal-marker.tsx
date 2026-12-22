import type { ReactNode } from "react";
import { modalStyles } from "@wwwares/ui-system";
import { Divider } from "../divider";

type ModalMarkerProps = {
	content: ReactNode;
};

function ModalMarker(props: ModalMarkerProps) {
	return (
		<div className={modalStyles.markerStyles}>
			<Divider variant="recessed" />
			<span className={modalStyles.markerLabelStyles}>{props.content}</span>
			<Divider variant="recessed" />
		</div>
	);
}

export { ModalMarker };
