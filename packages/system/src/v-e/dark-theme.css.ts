import { createTheme } from "@vanilla-extract/css";
import { themeContract } from "./contract.css";
import { tailwindColors } from "./colors";
import { spacing } from "./spacing";
import { radii } from "./radii";
import { withBand, withDarken, withLighten, withOpacity } from "./utils";

export const darkTheme = createTheme(themeContract, {
	radii,
	colors: tailwindColors,
	spacing,
	semantic: {
		text: {
			label: tailwindColors.neutral[100],
			default: tailwindColors.white,
			inverted: tailwindColors.stone[50],
			invalid: tailwindColors.red[400],
			interactive: {
				primary: tailwindColors.blue[400],
				danger: tailwindColors.red[400],
			},
			feedback: {
				success: {
					default: tailwindColors.green[100],
					muted: tailwindColors.green[200],
				},
				error: {
					default: tailwindColors.red[100],
					muted: tailwindColors.red[200],
				},
				warning: {
					default: tailwindColors.amber[100],
					muted: tailwindColors.amber[200],
				},
				info: {
					default: tailwindColors.blue[100],
					muted: tailwindColors.blue[200],
				},
			},
		},
		bg: {
			progress: {
				glaze: `linear-gradient(${withOpacity(tailwindColors.white, 20)}, transparent)`,
				fill: {
					neutral: tailwindColors.neutral[400],
					primary: tailwindColors.blue[600],
					success: tailwindColors.green[700],
					warning: tailwindColors.amber[500],
					danger: tailwindColors.red[600],
				},
			},
			feedback: {
				success: {
					default: `linear-gradient(to bottom right, ${withOpacity(tailwindColors.green[950], 80)}, ${withOpacity(tailwindColors.green[900], 60)}, ${withOpacity(tailwindColors.green[800], 40)})`,
				},
				error: {
					default: `linear-gradient(to bottom right, ${withOpacity(tailwindColors.red[950], 80)}, ${withOpacity(tailwindColors.red[900], 60)}, ${withOpacity(tailwindColors.red[800], 40)})`,
				},
				warning: {
					default: `linear-gradient(to bottom right, ${withOpacity(tailwindColors.amber[950], 80)}, ${withOpacity(tailwindColors.amber[900], 60)}, ${withOpacity(tailwindColors.amber[800], 40)})`,
				},
				info: {
					default: `linear-gradient(to bottom right, ${withOpacity(tailwindColors.blue[950], 80)}, ${withOpacity(tailwindColors.blue[900], 60)}, ${withOpacity(tailwindColors.blue[800], 40)})`,
				},
				header: `linear-gradient(to bottom right, ${withOpacity(tailwindColors.white, 8)}, ${withOpacity(tailwindColors.white, 4)}, ${withOpacity(tailwindColors.white, 4)})`,
				stripe: withOpacity(tailwindColors.white, 5),
			},
			raised: {
				interactive: {
					primary: {
						default: withBand(tailwindColors.blue[500], tailwindColors.blue[600]),
						hover: withBand(withLighten(tailwindColors.blue[500], 9), tailwindColors.blue[600]),
						pressed: withBand(withDarken(tailwindColors.blue[500], 3), tailwindColors.blue[600]),
					},
					neutral: {
						default: withBand("#343434", "rgb(0 0 0 / 0.25)"),
						hover: withBand(withLighten("#343434", 9), "rgb(0 0 0 / 0.25)"),
						pressed: withBand(withDarken("#343434", 3), "rgb(0 0 0 / 0.25)"),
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
						default: withLighten(tailwindColors.neutral[950], 3),
						hover: withLighten(tailwindColors.neutral[950], 5),
						pressed: tailwindColors.neutral[950],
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
						reversed: tailwindColors.neutral[100],
						default: `linear-gradient(180deg, ${withLighten(tailwindColors.neutral[800], 8)}, ${tailwindColors.neutral[800]})`,
						hover: `linear-gradient(180deg, ${withLighten(tailwindColors.neutral[800], 14)}, ${withLighten(tailwindColors.neutral[800], 6)})`,
						pressed: withLighten(tailwindColors.neutral[900], 4),
					},
				},
			},
			overlay: withOpacity(tailwindColors.neutral[900], 50),
			// Surfaces above the page are lighter than it.
			surface: {
				page: withLighten(tailwindColors.neutral[900], 1), // ~#191918
				nav: withLighten(tailwindColors.neutral[900], 2), // ~#1b1a1a
				card: withLighten(tailwindColors.neutral[900], 2), // ~#1b1a1a
				floating: withLighten(tailwindColors.neutral[800], 1), // ~#282828
				modal: withLighten(tailwindColors.neutral[800], 1), // ~#282828
			},
			// Fills darker than the page make chrome and trays look recessed.
			fill: {
				chrome: withLighten(tailwindColors.neutral[950], 3),
				band: withLighten(tailwindColors.neutral[950], 6),
				tray: withLighten(tailwindColors.neutral[950], 3),
				hover: withOpacity(tailwindColors.white, 6),
				pressed: withOpacity(tailwindColors.black, 25),
			},
			item: {
				highlighted: `linear-gradient(${withLighten(tailwindColors.neutral[800], 9)}, ${withLighten(tailwindColors.neutral[800], 4)})`,
				current: `linear-gradient(${withOpacity(tailwindColors.blue[500], 30)}, ${withOpacity(tailwindColors.blue[500], 20)})`,
			},
		},
		borders: {
			progress: {
				fill: `${withOpacity(tailwindColors.white, 35)} ${withOpacity(tailwindColors.white, 12)} ${withOpacity(tailwindColors.white, 12)}`,
				innerEdge: "transparent",
			},
			surface: {
				hairline: withOpacity(tailwindColors.white, 6),
				divider: tailwindColors.neutral[700],
				ring: tailwindColors.neutral[950],
				highlight: tailwindColors.neutral[900],
				// A light top line and a dark bottom line make the content look raised above the header and footer.
				fold: `${withOpacity(tailwindColors.white, 8)} transparent ${withOpacity(tailwindColors.black, 50)}`,
			},
			item: {
				highlighted: {
					default: withOpacity(tailwindColors.white, 10),
					innerEdge: `${withOpacity(tailwindColors.white, 8)} transparent ${withOpacity(tailwindColors.white, 3)}`,
				},
				current: {
					default: withOpacity(tailwindColors.blue[400], 35),
					innerEdge: `${withOpacity(tailwindColors.white, 10)} transparent ${withOpacity(tailwindColors.white, 3)}`,
				},
			},
			feedback: {
				success: {
					default: withOpacity(tailwindColors.green[700], 50),
					highlight: withOpacity(tailwindColors.green[600], 30),
				},
				error: {
					default: withOpacity(tailwindColors.red[700], 50),
					highlight: withOpacity(tailwindColors.red[600], 30),
				},
				warning: {
					default: withOpacity(tailwindColors.amber[700], 50),
					highlight: withOpacity(tailwindColors.amber[600], 30),
				},
				info: {
					default: withOpacity(tailwindColors.blue[700], 50),
					highlight: withOpacity(tailwindColors.blue[600], 30),
				},
			},
			raised: {
				interactive: {
					neutral: {
						default: "#262626",
						hover: "#262626",
						pressed: "#262626",
						innerEdge: {
							default: `${withOpacity("#7d7c7a", 15)} ${withOpacity("#7d7c7a", 45)} ${withOpacity("#7d7c7a", 60)}`,
							hover: `${withOpacity("#7d7c7a", 15)} ${withOpacity("#7d7c7a", 45)} ${withOpacity("#7d7c7a", 60)}`,
							pressed: `rgb(255 255 255 / 0.12) ${withOpacity("#7d7c7a", 30)} ${withOpacity("#7d7c7a", 70)}`,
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
						default: tailwindColors.neutral[700],
						hover: tailwindColors.neutral[600],
						pressed: withLighten(tailwindColors.neutral[600], 5),
						innerEdge: {
							default: "rgb(255 255 255 / 0.28) rgb(255 255 255 / 0.07) transparent",
							hover: "rgb(255 255 255 / 0.28) rgb(255 255 255 / 0.07) transparent",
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
						default: tailwindColors.neutral[700],
						hover: tailwindColors.neutral[600],
						pressed: withLighten(tailwindColors.neutral[600], 5),
					},
				},
			},
		},
		shadows: {
			raised: {
				interactive: {
					neutral: {
						default:
							"inset 0 -1px 2px rgb(125 124 122 / 0.3), inset 0 0 3px rgb(125 124 122 / 0.3), inset 0 -8px 16px rgb(0 0 0 / 0.3), inset 0 9px 3px rgb(255 255 255 / 0.02)",
						hover:
							"inset 0 -1px 2px rgb(125 124 122 / 0.3), inset 0 0 3px rgb(125 124 122 / 0.3), inset 0 -8px 16px rgb(0 0 0 / 0.3), inset 0 9px 3px rgb(255 255 255 / 0.02)",
						pressed:
							"inset 0 -1px 2px transparent, inset 0 0 3px transparent, inset 0 -8px 16px transparent, inset 0 2px 6px rgb(0 0 0 / 0.4)",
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
			overlay: `0 1px 2px ${withOpacity(tailwindColors.white, 13)} inset, 0 10px 20px -3px ${withOpacity(tailwindColors.black, 31)}, 0 20px 40px -5px ${withOpacity(tailwindColors.black, 19)}, 0 0 15px 1px ${withOpacity(tailwindColors.black, 13)}`,
			item: {
				highlighted: "none",
			},
			feedback: {
				success: { header: `0 1px 2px ${withOpacity(tailwindColors.black, 30)}` },
				error: { header: `0 1px 2px ${withOpacity(tailwindColors.black, 30)}` },
				warning: { header: `0 1px 2px ${withOpacity(tailwindColors.black, 30)}` },
				info: { header: `0 1px 2px ${withOpacity(tailwindColors.black, 30)}` },
			},
			surface: {
				floating: {
					sm: `0 6px 10px ${withOpacity(tailwindColors.black, 50)}, 0 2px 4px ${withOpacity(tailwindColors.black, 40)}`,
					md: `0 1px 2px ${withOpacity(tailwindColors.white, 13)} inset, 0 6px 12px -2px ${withOpacity(tailwindColors.black, 40)}, 0 12px 24px -4px ${withOpacity(tailwindColors.black, 25)}`,
					lg: `0 1px 2px ${withOpacity(tailwindColors.white, 13)} inset, 0 10px 20px -2px ${withOpacity(tailwindColors.black, 31)}, 0 20px 40px -4px ${withOpacity(tailwindColors.black, 19)}, 0 0 15px 2px ${withOpacity(tailwindColors.black, 13)}`,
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
							"inset 0 -4px 8px rgb(0 0 0 / 0.21), inset 0 0 5px rgb(0 0 0 / 0.18), inset 0 -1px 1px rgb(0 0 0 / 0.25)",
						hover:
							"inset 0 -4px 8px rgb(0 0 0 / 0.126), inset 0 0 5px rgb(0 0 0 / 0.108), inset 0 -1px 1px rgb(0 0 0 / 0.25)",
						pressed: "inset 0 1px 3px rgb(0 0 0 / 0.45), inset 0 0 6px rgb(0 0 0 / 0.18)",
					},
				},
				surface: {
					default: `0 1px 2px ${withOpacity(tailwindColors.white, 13)} inset, 0 2px 4px -1px ${withOpacity(tailwindColors.black, 31)}`,
				},
			},
			well: {
				interactive: {
					neutral: {
						default: "inset 0 1px 3px rgb(0 0 0 / 0.5), inset 0 0 6px rgb(0 0 0 / 0.2)",
						hover: "inset 0 1px 3px rgb(0 0 0 / 0.5), inset 0 0 6px rgb(0 0 0 / 0.2)",
						pressed: "inset 0 1px 3px rgb(0 0 0 / 0.5), inset 0 0 6px rgb(0 0 0 / 0.2)",
					},
				},
			},
		},
	},
});
