import { createTheme } from "@vanilla-extract/css";
import { themeContract } from "./contract.css";
import { tailwindColors } from "./colors";
import { spacing } from "./spacing";
import { radii } from "./radii";
import { withBand, withDarken, withLighten, withOpacity } from "./utils";

const tint = (amount: number) => withLighten(tailwindColors.stone[200], amount);

export const lightTheme = createTheme(themeContract, {
	radii,
	colors: tailwindColors,
	spacing,
	semantic: {
		text: {
			label: tailwindColors.stone[900],
			default: tailwindColors.black,
			inverted: tailwindColors.stone[50],
			invalid: tailwindColors.red[700],
			interactive: {
				primary: tailwindColors.blue[700],
				danger: tailwindColors.red[700],
			},
			feedback: {
				success: {
					default: tailwindColors.green[800],
					muted: tailwindColors.green[900],
				},
				error: {
					default: tailwindColors.red[800],
					muted: tailwindColors.red[900],
				},
				warning: {
					default: tailwindColors.amber[800],
					muted: tailwindColors.amber[900],
				},
				info: {
					default: tailwindColors.blue[800],
					muted: tailwindColors.blue[900],
				},
			},
		},
		bg: {
			progress: {
				glaze: `linear-gradient(${withOpacity(tailwindColors.white, 20)}, transparent)`,
				fill: {
					neutral: tailwindColors.stone[600],
					primary: tailwindColors.blue[600],
					success: tailwindColors.green[700],
					warning: tailwindColors.amber[500],
					danger: tailwindColors.red[600],
				},
			},
			feedback: {
				success: {
					default: `linear-gradient(to bottom right, ${tailwindColors.green[50]}, ${tailwindColors.green[50]}, ${tailwindColors.green[100]})`,
				},
				error: {
					default: `linear-gradient(to bottom right, ${tailwindColors.red[50]}, ${tailwindColors.red[50]}, ${tailwindColors.red[100]})`,
				},
				warning: {
					default: `linear-gradient(to bottom right, ${tailwindColors.amber[50]}, ${tailwindColors.amber[50]}, ${tailwindColors.amber[100]})`,
				},
				info: {
					default: `linear-gradient(to bottom right, ${tailwindColors.blue[50]}, ${tailwindColors.blue[50]}, ${tailwindColors.blue[100]})`,
				},
				header: `linear-gradient(to bottom right, ${withOpacity(tailwindColors.white, 70)}, ${withOpacity(tailwindColors.white, 50)}, ${withOpacity(tailwindColors.white, 50)})`,
				stripe: withOpacity(tailwindColors.white, 75),
			},
			raised: {
				interactive: {
					primary: {
						default: withBand(tailwindColors.blue[500], tailwindColors.blue[600]),
						hover: withBand(withLighten(tailwindColors.blue[500], 9), tailwindColors.blue[600]),
						pressed: withBand(withDarken(tailwindColors.blue[500], 3), tailwindColors.blue[600]),
					},
					neutral: {
						default: withBand(tailwindColors.stone[100], tailwindColors.stone[200]),
						hover: withBand(withLighten(tailwindColors.stone[100], 45), tailwindColors.stone[200]),
						pressed: withBand(withDarken(tailwindColors.stone[100], 3), tailwindColors.stone[200]),
					},
					danger: {
						default: withBand(tailwindColors.red[500], tailwindColors.red[600]),
						hover: withBand(withLighten(tailwindColors.red[500], 9), tailwindColors.red[600]),
						pressed: withBand(withDarken(tailwindColors.red[500], 3), tailwindColors.red[600]),
					},
				},
			},
			well: {
				interactive: {
					neutral: {
						default: tailwindColors.stone[50],
						hover: tailwindColors.white,
						pressed: tailwindColors.white,
					},
				},
			},
			ridge: {
				interactive: {
					primary: {
						default: `linear-gradient(180deg, ${tailwindColors.blue[400]}, ${tailwindColors.blue[500]})`,
						hover: `linear-gradient(180deg, ${tailwindColors.blue[500]}, ${tailwindColors.blue[600]})`,
						pressed: `linear-gradient(180deg, ${tailwindColors.blue[500]}, ${tailwindColors.blue[600]})`,
					},
					neutral: {
						reversed: tailwindColors.stone[100],
						default: tailwindColors.stone[100],
						hover: tailwindColors.stone[100],
						pressed: tailwindColors.stone[100],
					},
				},
			},
			overlay: withOpacity(tailwindColors.stone[300], 50),
			// Rings and shadows give floating surfaces and modals their depth.
			surface: {
				page: tailwindColors.white,
				nav: withLighten(tailwindColors.zinc[200], 40), // ~#efeff0
				card: tailwindColors.neutral[50], // ~#fbfbfb
				floating: tailwindColors.white,
				modal: tailwindColors.white,
			},
			fill: {
				chrome: tint(58),
				band: tint(75),
				tray: tint(58),
				hover: withOpacity(tailwindColors.stone[900], 4),
				pressed: withOpacity(tailwindColors.stone[900], 7),
			},
			item: {
				highlighted: `linear-gradient(color-mix(in oklab, ${tailwindColors.zinc[50]}, ${tailwindColors.zinc[100]}), color-mix(in oklab, ${tailwindColors.zinc[100]} 60%, ${tailwindColors.zinc[200]}))`,
				current: `linear-gradient(color-mix(in oklab, ${tailwindColors.blue[50]} 60%, ${tailwindColors.white}), color-mix(in oklab, ${tailwindColors.blue[100]} 70%, ${tailwindColors.blue[200]}))`,
			},
		},
		borders: {
			progress: {
				fill: withOpacity(tailwindColors.black, 25),
				innerEdge: `${withOpacity(tailwindColors.white, 35)} ${withOpacity(tailwindColors.white, 10)} transparent`,
			},
			surface: {
				/** Edge inside a surface */
				hairline: tailwindColors.stone[200],
				/** Line between sections */
				divider: tailwindColors.stone[300],
				/** Outline of a floating surface */
				ring: tailwindColors.stone[300],
				/** Pairs with `divider` to make a recessed edge */
				highlight: tailwindColors.white,
				fold: "#e9e9e9",
			},
			item: {
				highlighted: {
					default: tailwindColors.zinc[300],
					innerEdge: `${tailwindColors.white} transparent ${withOpacity(tailwindColors.white, 50)}`,
				},
				current: {
					default: `color-mix(in oklab, ${tailwindColors.blue[200]}, ${tailwindColors.blue[300]})`,
					innerEdge: `${tailwindColors.white} transparent ${withOpacity(tailwindColors.white, 50)}`,
				},
			},
			feedback: {
				success: {
					default: tailwindColors.green[200],
					highlight: tailwindColors.green[200],
				},
				error: {
					default: tailwindColors.red[200],
					highlight: tailwindColors.red[200],
				},
				warning: {
					default: tailwindColors.amber[200],
					highlight: tailwindColors.amber[200],
				},
				info: {
					default: tailwindColors.blue[200],
					highlight: tailwindColors.blue[200],
				},
			},
			raised: {
				interactive: {
					neutral: {
						default: "#c9c5c1",
						hover: "#c9c5c1",
						pressed: "#c9c5c1",
						innerEdge: {
							default: `${withOpacity(tailwindColors.white, 15)} ${withOpacity(tailwindColors.white, 45)} ${withOpacity(tailwindColors.white, 35)}`,
							hover: `${withOpacity(tailwindColors.white, 15)} ${withOpacity(tailwindColors.white, 45)} ${withOpacity(tailwindColors.white, 35)}`,
							pressed: `rgb(255 255 255 / 0.4) ${withOpacity(tailwindColors.white, 30)} ${withOpacity(tailwindColors.white, 70)}`,
						},
					},
					primary: {
						default: tailwindColors.blue[700],
						hover: tailwindColors.blue[700],
						pressed: tailwindColors.blue[700],
						innerEdge: {
							default: `${withOpacity(tailwindColors.blue[300], 15)} ${withOpacity(tailwindColors.blue[300], 45)} ${tailwindColors.blue[300]}`,
							hover: `${withOpacity(tailwindColors.blue[300], 15)} ${withOpacity(tailwindColors.blue[300], 45)} ${tailwindColors.blue[300]}`,
							pressed: `rgb(255 255 255 / 0.4) ${withOpacity(tailwindColors.blue[300], 30)} ${withOpacity(tailwindColors.blue[300], 70)}`,
						},
					},
					danger: {
						default: tailwindColors.red[700],
						hover: tailwindColors.red[700],
						pressed: tailwindColors.red[700],
						innerEdge: {
							default: `${withOpacity(tailwindColors.red[300], 15)} ${withOpacity(tailwindColors.red[300], 45)} ${tailwindColors.red[300]}`,
							hover: `${withOpacity(tailwindColors.red[300], 15)} ${withOpacity(tailwindColors.red[300], 45)} ${tailwindColors.red[300]}`,
							pressed: `rgb(255 255 255 / 0.4) ${withOpacity(tailwindColors.red[300], 30)} ${withOpacity(tailwindColors.red[300], 70)}`,
						},
					},
				},
			},
			ridge: {
				interactive: {
					neutral: {
						default: tailwindColors.stone[400],
						hover: tailwindColors.blue[600],
						pressed: tailwindColors.blue[600],
						innerEdge: {
							default: "rgb(255 255 255) rgb(255 255 255 / 0.75) transparent",
							hover: "rgb(255 255 255) rgb(255 255 255 / 0.75) transparent",
							pressed: "transparent",
						},
					},
					primary: {
						default: tailwindColors.blue[600],
						hover: tailwindColors.blue[700],
						pressed: tailwindColors.blue[700],
						innerEdge: {
							default: "rgb(255 255 255 / 0.55) rgb(255 255 255 / 0.28) rgb(255 255 255 / 0.28)",
							hover: "rgb(255 255 255 / 0.55) rgb(255 255 255 / 0.28) rgb(255 255 255 / 0.28)",
							pressed: "transparent",
						},
					},
				},
			},
			well: {
				interactive: {
					neutral: {
						default: tailwindColors.stone[400],
						hover: tailwindColors.blue[600],
						pressed: tailwindColors.blue[600],
					},
				},
			},
		},
		shadows: {
			raised: {
				interactive: {
					neutral: {
						default: `inset 0 -1px 2px rgb(255 255 255 / 0.35), inset 0 0 3px ${tailwindColors.white}, inset 0 -6px 8px rgb(70 80 100 / 0.16), inset 0 9px 3px rgb(255 255 255 / 0.55)`,
						hover: `inset 0 -1px 2px rgb(255 255 255 / 0.35), inset 0 0 3px ${tailwindColors.white}, inset 0 -6px 8px rgb(70 80 100 / 0.16), inset 0 9px 3px rgb(255 255 255 / 0.55)`,
						pressed:
							"inset 0 -1px 2px transparent, inset 0 0 3px transparent, inset 0 -8px 16px transparent, inset 0 2px 5px rgb(0 0 0 / 0.16)",
					},
					primary: {
						default: `inset 0 -1px 2px ${withOpacity(tailwindColors.blue[300], 60)}, inset 0 0 3px ${withOpacity(tailwindColors.blue[300], 40)}, inset 0 -6px 8px rgb(10 40 160 / 0.2), inset 0 9px 3px rgb(255 255 255 / 0.1)`,
						hover: `inset 0 -1px 2px ${withOpacity(tailwindColors.blue[300], 60)}, inset 0 0 3px ${withOpacity(tailwindColors.blue[300], 40)}, inset 0 -6px 8px rgb(10 40 160 / 0.2), inset 0 9px 3px rgb(255 255 255 / 0.1)`,
						pressed:
							"inset 0 -1px 2px transparent, inset 0 0 3px transparent, inset 0 -6px 8px transparent, inset 0 1px 5px rgb(0 0 0 / 0.12)",
					},
					danger: {
						default: `inset 0 -1px 2px ${withOpacity(tailwindColors.red[300], 60)}, inset 0 0 3px ${withOpacity(tailwindColors.red[300], 40)}, inset 0 -6px 8px rgb(150 0 20 / 0.2), inset 0 9px 3px rgb(255 255 255 / 0.1)`,
						hover: `inset 0 -1px 2px ${withOpacity(tailwindColors.red[300], 60)}, inset 0 0 3px ${withOpacity(tailwindColors.red[300], 40)}, inset 0 -6px 8px rgb(150 0 20 / 0.2), inset 0 9px 3px rgb(255 255 255 / 0.1)`,
						pressed:
							"inset 0 -1px 2px transparent, inset 0 0 3px transparent, inset 0 -6px 8px transparent, inset 0 1px 5px rgb(0 0 0 / 0.12)",
					},
				},
			},
			overlay: `0px 2px 1px -1px ${tailwindColors.stone[200]}, 2px 0px 1px -1px ${tailwindColors.stone[200]}, -2px 0px 1px -1px ${tailwindColors.stone[200]}, 0px -2px 1px -1px ${tailwindColors.stone[200]}`,
			item: {
				highlighted: "none",
			},
			feedback: {
				success: { header: `0px 1px 2px 0px ${tailwindColors.green[100]}` },
				error: { header: `0px 1px 2px 0px ${tailwindColors.red[100]}` },
				warning: { header: `0px 1px 2px 0px ${tailwindColors.amber[100]}` },
				info: { header: `0px 1px 2px 0px ${tailwindColors.blue[100]}` },
			},
			surface: {
				floating: {
					/** Switch thumb (maybe i should remove this) */
					sm: "0 4px 6px -1px rgb(0 0 0 / 0.1)",
					/** Popover/menu */
					md: "0rem 0.25rem 0.375rem -0.125rem rgba(26,26,26,.2)",
					/** Modal body */
					lg: `0px 7px 14px -8px ${tailwindColors.stone[400]}`,
				},
			},
			ridge: {
				interactive: {
					primary: {
						default: "inset 0 -4px 8px rgb(10 50 220 / 0.315), inset 0 0 5px rgb(10 50 220 / 0.27)",
						hover: "inset 0 -4px 8px rgb(10 50 220 / 0.21), inset 0 0 5px rgb(10 50 220 / 0.18)",
						pressed: "inset 0 1px 3px rgb(0 0 0 / 0.3), inset 0 0 6px rgb(0 0 0 / 0.12)",
					},
					neutral: {
						default:
							"inset 0 -4px 8px rgb(60 50 40 / 0.07), inset 0 0 5px rgb(60 50 40 / 0.06), inset 0 -1px 1px rgb(0 0 0 / 0.14)",
						hover:
							"inset 0 -4px 8px rgb(60 50 40 / 0.042), inset 0 0 5px rgb(60 50 40 / 0.036), inset 0 -1px 1px rgb(0 0 0 / 0.08)",
						pressed: "inset 0 1px 3px rgb(0 0 0 / 0.16), inset 0 0 6px rgb(0 0 0 / 0.064)",
					},
				},
				surface: {
					default: `0px 2px 1px -1px ${tailwindColors.stone[200]}`,
				},
			},
			well: {
				interactive: {
					neutral: {
						default: "inset 0 1px 3px rgb(0 0 0 / 0.13), inset 0 0 6px rgb(0 0 0 / 0.052)",
						hover: "inset 0 1px 3px rgb(0 0 0 / 0.13), inset 0 0 6px rgb(0 0 0 / 0.052)",
						pressed: "inset 0 1px 3px rgb(0 0 0 / 0.13), inset 0 0 6px rgb(0 0 0 / 0.052)",
					},
				},
			},
		},
	},
});
