import { type DividerVariants, dividerRecipe } from "@wwwares/ui-system";

type DividerProps = DividerVariants;

function Divider(props: DividerProps) {
	return <span aria-hidden className={dividerRecipe(props)} />;
}

export { Divider, type DividerProps };
