# @wwwares/ui

- ridge: components with a 'bubbly' appearance. placed on top of the base surface.
- well: components that appear inset. placed on top of the base surface
- raised: special for buttons since their complex styling (for the "press") doesn't have a natural fit compared to ridge components
- surface colors are limited to a global scope for cohesivness
- `bg.surface.*`: planes named by role (page, nav, card, floating, modal). each theme orders them independently
- `bg.fill.*`: structure within a surface (chrome, band, tray) plus translucent `hover` and `pressed` states
- `item.highlighted` (bg, border, shadow): hovered or focused menu item
- `item.current` (bg, border): link to the page you're on, in a menu or a side nav

18 22 26 30 34 38

## design rules

- Buttons are lit from the bottom. Inputs, checkboxes and menu rows are lit from the top.
- Fix a shared problem in the tokens, the contract or a recipe. Don't add a class to one component to work around it.
- Every selected control uses the `ridge.primary` tokens.
- Menu and listbox rows use the `item` tokens.
- Keep links and actions in separate menus.
- Keycodes are translucent, which lets one style work on every surface and in both themes.
- The menu and the filter button share `popoverStyles` for the surface, `raised` and `tray`.
- The menu, the filter button and the grid list share `listStyles` for the rows and the tick.
- A menu's `tray` uses the same tokens as the modal's header and footer. Its `raised` part uses the same tokens as the modal's content.
- Firefox blurs thin lines drawn with box-shadow. Draw them as real borders or with a pseudo-element.

## button gloss strengths

`shadows.raised.interactive.{primary,danger}` uses the subtle strength. medium and strong are kept here to try later.

| strength      | bottom glow | edge glow | bottom darkening | top white band |
| ------------- | ----------- | --------- | ---------------- | -------------- |
| subtle (live) | 60%         | 40%       | 0.2              | 0.1            |
| medium        | 60%         | 50%       | 0.28             | 0.16           |
| strong        | 70%         | 60%       | 0.35             | 0.24           |

- glow and edge glow: `withOpacity(tailwindColors.blue[300] | red[300], n)`
- bottom darkening: `rgb(10 40 160 / x)` for primary, `rgb(150 0 20 / x)` for danger
- top white band: `rgb(255 255 255 / x)`
- keep the layer order. `pressed` has the same four layers with the first three transparent, which keeps the press animation smooth

medium primary as a token value:

```ts
`inset 0 -1px 2px ${withOpacity(tailwindColors.blue[300], 60)}, inset 0 0 3px ${withOpacity(tailwindColors.blue[300], 50)}, inset 0 -6px 8px rgb(10 40 160 / 0.28), inset 0 9px 3px rgb(255 255 255 / 0.16)`;
```
