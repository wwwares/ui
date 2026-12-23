# @wwwares/ui-system

## 0.10.0

### Minor Changes

- - add progress bar
  - add `isPending` to the button, which shows a spinner and ignores presses
  - add `emptyState` to the table
  - the spinner follows the theme, and has `size` and `color` options
  - the spinner is now an `svg`, which changes the type of its `ref`
  - add `bg.progress` and `borders.progress` to the theme contract
  - `selectors.loading` also matches `data-pending`

## 0.9.0

### Minor Changes

- 67b0aed: - add grid list
  - `popoverStyles.list`, `item` and `tick` are now in `listStyles`
  - a clicked menu or filter row no longer stays highlighted after the pointer leaves

## 0.8.1

### Patch Changes

- - remove the focus outline from modals, drawers and the workbench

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

## 0.7.2

### Patch Changes

- dark mode patches

## 0.7.1

### Patch Changes

- workbench and dark mode?

## 0.7.0

### Minor Changes

- add table and other things

## 0.6.0

### Minor Changes

- fix

## 0.5.0

### Minor Changes

- 99bb52e: big tings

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
- 6146167: style: update Tabs style- border, active state

## 0.3.0

### Minor Changes

- dfd0831: fix(breaking): TextField and SegmentedControlGroup now grow by default
- bf60dd6: feat: add Icon variant to Button

### Patch Changes

- 90bc5fd: refactor: update Tabs styles

## 0.2.1

### Patch Changes

- fix: stale release build

## 0.2.0

### Minor Changes

- f62fb89: feat: segmented control

### Patch Changes

- 2f8bcd9: feat: theme & dark mode improvements

## 0.1.2

### Patch Changes

- build: try

## 0.1.1

### Patch Changes

- build: fix wrong build

## 0.1.0

### Minor Changes

- 4fc8852: feat: major token updates, change button variants

### Patch Changes

- ff82af0: build: add files property

## 0.0.6

### Patch Changes

- d668968: feat(beta): Modal and Tabs

## 0.0.5

### Patch Changes

- b298483: chore: bump panda

## 0.0.4

### Patch Changes

- cdeaae1: build: support all

## 0.0.3

### Patch Changes

- d1e64e4: build: pure esm

## 0.0.2

### Patch Changes

- c339ce8: try to correct exports for esbuild

## 0.0.1

### Patch Changes

- initial release
