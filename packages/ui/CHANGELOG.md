# @wwwares/ui-react

## 0.11.0

### Minor Changes

- - add progress bar
  - add `isPending` to the button, which shows a spinner and ignores presses
  - add `emptyState` to the table
  - the spinner follows the theme, and has `size` and `color` options
  - the spinner is now an `svg`, which changes the type of its `ref`
  - add `bg.progress` and `borders.progress` to the theme contract
  - `selectors.loading` also matches `data-pending`

### Patch Changes

- Updated dependencies
  - @wwwares/ui-system@0.10.0

## 0.10.0

### Minor Changes

- - grid list `content` can be any React node
  - grid list items now require `textValue`

## 0.9.0

### Minor Changes

- 67b0aed: - add grid list
  - `popoverStyles.list`, `item` and `tick` are now in `listStyles`
  - a clicked menu or filter row no longer stays highlighted after the pointer leaves

### Patch Changes

- Updated dependencies [67b0aed]
  - @wwwares/ui-system@0.9.0

## 0.8.0

### Minor Changes

- 83861bb: - add control group, divider and keycode
  - fields can have a description and an error message (not select yet)
  - field labels can go beside the control
  - invalid text and date fields turn red
  - required text fields now block the form from submitting
  - segmented control can have a label
  - menu shortcuts are a list of keys instead of text
  - fix radio and checkbox icons
  - restyle buttons, menus and the filter button

### Patch Changes

- Updated dependencies [83861bb]
  - @wwwares/ui-system@0.8.0

## 0.7.3

### Patch Changes

- dark mode patches
- Updated dependencies
  - @wwwares/ui-system@0.7.2

## 0.7.2

### Patch Changes

- workbench and dark mode?
- Updated dependencies
  - @wwwares/ui-system@0.7.1

## 0.7.1

### Patch Changes

- fix table props and columns

## 0.7.0

### Minor Changes

- add table and other things

### Patch Changes

- Updated dependencies
  - @wwwares/ui-system@0.7.0

## 0.6.0

### Minor Changes

- fix

### Patch Changes

- Updated dependencies
  - @wwwares/ui-system@0.6.0

## 0.5.1

### Patch Changes

- Fix unresolvable `@wwwares/ui-system` dependency in the published package

## 0.5.0

### Minor Changes

- 99bb52e: big tings

### Patch Changes

- Updated dependencies [99bb52e]
  - @wwwares/ui-system@0.5.0

## 0.4.0

### Minor Changes

- e2980f7: - add switch component
  - make label semibold
  - adjust menu spacing
- b6130b1: feat: add Tag and TagGroup

### Patch Changes

- 7965881: refactor: update Label component api & usage
  chore: update transitions
  chore: replace \_focus with \_focusVisible
- Updated dependencies [7965881]
- Updated dependencies [6146167]
- Updated dependencies [e2980f7]
- Updated dependencies [b6130b1]
  - @wwwares/ui-system@0.4.0

## 0.3.0

### Minor Changes

- dfd0831: fix(breaking): TextField and SegmentedControlGroup now grow by default
- bf60dd6: feat: add Icon variant to Button

### Patch Changes

- Updated dependencies [dfd0831]
- Updated dependencies [90bc5fd]
- Updated dependencies [bf60dd6]
  - @wwwares/ui-system@0.3.0

## 0.2.1

### Patch Changes

- fix: stale release build
- Updated dependencies
  - @wwwares/ui-system@0.2.1

## 0.2.0

### Minor Changes

- f62fb89: feat: segmented control

### Patch Changes

- 2f8bcd9: feat: theme & dark mode improvements
- 92115f8: style: adjust text field focus
- Updated dependencies [2f8bcd9]
- Updated dependencies [f62fb89]
  - @wwwares/ui-system@0.2.0

## 0.1.2

### Patch Changes

- build: try
- Updated dependencies
  - @wwwares/ui-system@0.1.2

## 0.1.1

### Patch Changes

- build: fix wrong build
- Updated dependencies
  - @wwwares/ui-system@0.1.1

## 0.1.0

### Minor Changes

- 4fc8852: feat: major token updates, change button variants

### Patch Changes

- Updated dependencies [4fc8852]
- Updated dependencies [ff82af0]
  - @wwwares/ui-system@0.1.0

## 0.0.6

### Patch Changes

- d668968: feat(beta): Modal and Tabs
- Updated dependencies [d668968]
  - @wwwares/ui-system@0.0.6

## 0.0.5

### Patch Changes

- b298483: chore: bump panda
- Updated dependencies [b298483]
  - @wwwares/ui-system@0.0.5

## 0.0.4

### Patch Changes

- cdeaae1: build: support all
- Updated dependencies [cdeaae1]
  - @wwwares/ui-system@0.0.4

## 0.0.3

### Patch Changes

- d1e64e4: build: pure esm
- Updated dependencies [d1e64e4]
  - @wwwares/ui-system@0.0.3

## 0.0.2

### Patch Changes

- c339ce8: try to correct exports for esbuild
- Updated dependencies [c339ce8]
  - @wwwares/ui-system@0.0.2

## 0.0.1

### Patch Changes

- initial release
- Updated dependencies
  - @wwwares/ui-system@0.0.1
