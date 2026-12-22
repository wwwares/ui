import {
	type SliderProps as RACSliderProps,
	Slider as RACSlider,
	SliderOutput as RACSliderOutput,
	SliderTrack as RACSliderTrack,
	SliderThumb as RACSliderThumb,
	TextContext,
} from "react-aria-components";
import { Field, type FieldLayoutProps } from "../field";
import { useId, useRef, useState, useLayoutEffect } from "react";
import { fieldStyles, sliderStyles as cls } from "@wwwares/ui-system";
import clsx from "clsx";
import { IconGripVertical } from "@tabler/icons-react";

interface SliderProps extends Omit<RACSliderProps, "children" | "className">, FieldLayoutProps {
	label: string;
	description?: string;
	errorMessage?: string;
	isInvalid?: boolean;
}

function Slider({
	label,
	description,
	errorMessage,
	isInvalid,
	className,
	labelPosition,
	...props
}: SliderProps) {
	const descriptionId = useId();
	const errorId = useId();
	const containerRef = useRef<HTMLDivElement>(null);
	const [sliderWidth, setSliderWidth] = useState(0); // fallback width

	useLayoutEffect(() => {
		if (containerRef.current) {
			setSliderWidth(containerRef.current.offsetWidth);
		}
	}, []);

	return (
		<RACSlider
			{...props}
			aria-describedby={clsx(descriptionId, errorId, props["aria-describedby"])}
			className={clsx(fieldStyles.layout({ labelPosition }), className)}
		>
			{({ state }) => {
				const thumbPercent = state.getThumbPercent(0);
				const { minValue = 0, maxValue = 100, step = 1 } = props;
				const totalSteps = (maxValue - minValue) / step;
				const deadZonePercent = (1 / (totalSteps + 1)) * 100;

				// Calculate minimum width percentage based on actual slider width
				// 15px min width
				const minWidthPercent = (15 / sliderWidth) * 100;
				const effectiveDeadZone = Math.max(deadZonePercent, minWidthPercent);

				const trackFillWidth = effectiveDeadZone + thumbPercent * (100 - effectiveDeadZone);

				return (
					// RAC's Slider doesn't link a description or an error to its thumb.
					<TextContext.Provider
						value={{
							slots: { description: { id: descriptionId }, errorMessage: { id: errorId } },
						}}
					>
						<Field
							label={label}
							description={description}
							errorMessage={isInvalid ? errorMessage : undefined}
							altContent={<RACSliderOutput />}
						>
							<div ref={containerRef} className={clsx(cls.container, "group")}>
								<div className={cls.track} />
								<div
									className={cls.trackFill}
									style={{
										width: `${trackFillWidth}%`,
									}}
								/>
								<RACSliderTrack
									style={{
										width: `${100 - effectiveDeadZone}%`,
										marginLeft: `${effectiveDeadZone}%`,
									}}
								>
									<RACSliderThumb
										className={cls.thumb}
										style={{
											left: `${state.getThumbPercent(0) * 100}%`,
										}}
									>
										<IconGripVertical size={12} />
									</RACSliderThumb>
								</RACSliderTrack>
							</div>
						</Field>
					</TextContext.Provider>
				);
			}}
		</RACSlider>
	);
}

export { Slider, type SliderProps };
