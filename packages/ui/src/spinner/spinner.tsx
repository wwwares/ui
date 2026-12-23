import { spinnerArc, spinnerRecipe, spinnerRing, type SpinnerVariants } from "@wwwares/ui-system";
import clsx from "clsx";
import { forwardRef } from "react";

export type SpinnerProps = SpinnerVariants & {
	className?: string;
};

export const Spinner = forwardRef<SVGSVGElement, SpinnerProps>(
	({ inverted, size, color, className }, ref) => (
		<svg ref={ref} className={clsx(spinnerRecipe({ inverted, size, color }), className)}>
			<circle className={spinnerRing} />
			<circle className={spinnerArc} pathLength={4} />
		</svg>
	),
);
