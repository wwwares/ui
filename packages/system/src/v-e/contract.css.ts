import { createThemeContract } from "@vanilla-extract/css";

export const themeContract = createThemeContract({
	radii: {
		none: "",
		xs: "",
		sm: "",
		md: "",
		lg: "",
		xl: "",
		"2xl": "",
		"3xl": "",
		full: "",
	},
	colors: {
		// Tailwind base colors
		slate: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		gray: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		zinc: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		neutral: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		stone: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		red: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		orange: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		amber: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		yellow: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		lime: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		green: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		emerald: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		teal: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		cyan: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		sky: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		blue: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		indigo: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		violet: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		purple: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		fuchsia: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		pink: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		rose: {
			50: "",
			100: "",
			200: "",
			300: "",
			400: "",
			500: "",
			600: "",
			700: "",
			800: "",
			900: "",
			950: "",
		},
		// Special colors
		transparent: "",
		current: "",
		inherit: "",
		black: "",
		white: "",
	},
	spacing: {
		0: "",
		1: "",
		2: "",
		3: "",
		4: "",
		5: "",
		6: "",
		7: "",
		8: "",
		9: "",
		10: "",
	},
	semantic: {
		text: {
			label: "",
			default: "",
			inverted: "",
			/** Colors a field's error message. */
			invalid: "",
			/** Colors the label and icon of a ghost button. */
			interactive: {
				primary: "",
				danger: "",
			},
			feedback: {
				success: {
					default: "",
					/** Body copy under the title */
					muted: "",
				},
				error: {
					default: "",
					muted: "",
				},
				warning: {
					default: "",
					muted: "",
				},
				info: {
					default: "",
					muted: "",
				},
			},
		},
		bg: {
			progress: {
				/** This sits on top of every fill color and needs to be translucent. */
				glaze: "",
				fill: {
					neutral: "",
					primary: "",
					success: "",
					warning: "",
					danger: "",
				},
			},
			raised: {
				interactive: {
					primary: {
						default: "",
						hover: "",
						pressed: "",
					},
					neutral: {
						default: "",
						hover: "",
						pressed: "",
					},
					danger: {
						default: "",
						hover: "",
						pressed: "",
					},
				},
			},
			well: {
				interactive: {
					neutral: {
						default: "",
						hover: "",
						pressed: "",
					},
				},
			},
			ridge: {
				interactive: {
					primary: {
						default: "",
						hover: "",
						pressed: "",
					},
					neutral: {
						reversed: "",
						default: "",
						hover: "",
						pressed: "",
					},
				},
			},
			feedback: {
				success: {
					default: "",
				},
				error: {
					default: "",
				},
				warning: {
					default: "",
				},
				info: {
					default: "",
				},
				/** Glaze over the alert header */
				header: "",
				/** Diagonal stripe pattern color in the alert body */
				stripe: "",
			},
			overlay: "",
			/** Each theme decides which of these are lighter or darker, e.g. the nav is darker than the page in light mode and lighter in dark mode. */
			surface: {
				/** App background */
				page: "",
				/** Left nav and side panels */
				nav: "",
				/** Cards and table rows */
				card: "",
				/** Popovers, menus, calendars */
				floating: "",
				/** Modal content */
				modal: "",
			},
			/** `hover` and `pressed` are translucent, which keeps them visible on any surface. */
			fill: {
				/** Header and footer of modals and calendars */
				chrome: "",
				/** Strip that divides a surface into sections: modal markers, calendar weekdays */
				band: "",
				/** Recessed container holding controls or rows: slider track, progress bar, segmented control, table */
				tray: "",
				hover: "",
				pressed: "",
			},
			item: {
				/** Hovered or focused item in a menu or listbox */
				highlighted: "",
				/** Link to the page you're on */
				current: "",
			},
		},
		borders: {
			/** `fill` and `innerEdge` can be one color or a color for each edge, e.g. `white transparent black`. */
			progress: {
				/** Border around the filled part */
				fill: "",
				/** Line just inside the filled part's border */
				innerEdge: "",
			},
			surface: {
				hairline: "",
				divider: "",
				ring: "",
				highlight: "",
				/** Themes can give one color or a color for each edge, e.g. `white transparent black`. */
				fold: "",
			},
			/** `innerEdge` and `currentInnerEdge` can be one color or a color for each edge, e.g. `white transparent black`. */
			item: {
				highlighted: "",
				innerEdge: "",
				current: "",
				currentInnerEdge: "",
			},
			feedback: {
				success: {
					default: "",
					/** Color of the alert's top border */
					highlight: "",
				},
				error: {
					default: "",
					highlight: "",
				},
				warning: {
					default: "",
					highlight: "",
				},
				info: {
					default: "",
					highlight: "",
				},
			},
			raised: {
				interactive: {
					neutral: {
						default: "",
						hover: "",
						pressed: "",
						/** Themes can give one color or a color for each edge, e.g. `white transparent black`. */
						innerEdge: {
							default: "",
							hover: "",
							pressed: "",
						},
					},
					primary: {
						default: "",
						hover: "",
						pressed: "",
						innerEdge: {
							default: "",
							hover: "",
							pressed: "",
						},
					},
					danger: {
						default: "",
						hover: "",
						pressed: "",
						innerEdge: {
							default: "",
							hover: "",
							pressed: "",
						},
					},
				},
			},
			ridge: {
				interactive: {
					neutral: {
						default: "",
						hover: "",
						pressed: "",
						innerEdge: {
							default: "",
							hover: "",
							pressed: "",
						},
					},
					primary: {
						default: "",
						hover: "",
						pressed: "",
						innerEdge: {
							default: "",
							hover: "",
							pressed: "",
						},
					},
				},
			},
			well: {
				interactive: {
					neutral: {
						default: "",
						hover: "",
						pressed: "",
					},
				},
			},
		},
		/** Firefox draws crisp 1px shadow lines at uneven thickness. */
		shadows: {
			raised: {
				interactive: {
					neutral: {
						default: "",
						hover: "",
						pressed: "",
					},
					primary: {
						default: "",
						hover: "",
						pressed: "",
					},
					danger: {
						default: "",
						hover: "",
						pressed: "",
					},
				},
			},
			overlay: "",
			item: {
				highlighted: "",
			},
			feedback: {
				success: {
					header: "",
				},
				error: {
					header: "",
				},
				warning: {
					header: "",
				},
				info: {
					header: "",
				},
			},
			surface: {
				floating: {
					sm: "",
					md: "",
					lg: "",
				},
			},
			ridge: {
				interactive: {
					primary: {
						default: "",
						hover: "",
						pressed: "",
					},
					neutral: {
						default: "",
						hover: "",
						pressed: "",
					},
				},
				surface: {
					default: "",
				},
			},
			well: {
				interactive: {
					neutral: {
						default: "",
						hover: "",
						pressed: "",
					},
				},
			},
		},
	},
});
