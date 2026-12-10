# Known gaps between code and the Figma library

Code is the source of truth. This file lists every place where the Figma library cannot or does not mirror the code exactly, and why. `npm run parity` checks everything that is not on this list.

## Props that only exist in code

These are not compared. The parity script skips them by rule.

| Kind | Props | Why |
|---|---|---|
| Event handlers | every `on*` prop (onClick, onChange, onClose, onRemove) | Behavior. Figma prototypes interactions with links between frames, not props. |
| Marked "Code only:" in the JSDoc | Button.type, Button.fullWidth, Text.as, Image.src, Image.alt, Link.href, Dialog.open, Tabs.value, TextField.type, TextField.placeholder | HTML semantics, data or runtime state. A designer shows the result (a filled image, a selected tab), not the setting. |
| Data shapes | Select.options, Tabs.items, Skeleton.lines, Text.maxLines | Arrays and numbers have no Figma property type. In Figma you edit the layers directly. |

## Figma-only properties

The parity script allows these by convention.

- `has<Prop>` toggles show or hide optional text and slots: Alert.hasTitle, Alert.hasAction, Toast.hasAction, TextField.hasHint, Select.hasHint, Switch.hasDescription. In code the element appears when you pass the prop.
- `hasError` on TextField and Select is a true/false VARIANT, not a BOOLEAN, because the error state also changes the border color. In code, passing `error` does both.
- Components whose names start with `_` are private helpers and are not compared: `_Slot`, `_Tab`, `_DialogActions`.

## Content slots

- `children` and other ReactNode props map to a TEXT property when the content is almost always a string (Text, Alert, Toast, Dialog body), or to INSTANCE_SWAP with the `_Slot` placeholder as the default (Card.children, Alert.action, Toast.action, Dialog.actions).
- Tabs has no compared properties. Edit each `_Tab` instance label and set `selected` on one. Swap the panel slot for the selected view.
- INSTANCE_SWAP preferred values were added where the API allowed it. If the swap menu shows every component instead of a short list, set them by hand. This does not affect parity.

## Visual approximations

- Line height: code uses unitless values (1.25, 1.5). Figma text styles use the same values as percentages (125%, 150%).
- Font weight is set per text style. It is not bound to the `font/weight` variables, because Figma binds weight through the style name (Regular, Medium, Semi Bold), not a number.
- Icons are text glyphs (×, ▾) colored with text tokens. The code uses the same glyphs. There is no icon set in v1.
- Chip shows the remove control only on `variant=filter, selected=true`, which matches when the code renders it.
- Grid: code columns are responsive (`min` column width). Figma shows a wrapping row of fixed-width items. Check responsive behavior in Storybook, not in Figma.
- Layout primitives (Stack, Cluster, Split, Grid, Page) are documented as named auto-layout frames on the Layout page, not as components. The parity script skips ids that start with `layout-`.

## Behavior-only states

Loading spinners are shown statically (Button.loading). Focus rings, hover, the open Select list, Dialog open/close, Toast timing and keyboard navigation in Tabs exist only in code. Annotate them in Figma; test them in Storybook or the prototype.

## Deliberately missing

The AI-specific patterns (AI label, reason line, confidence label, recommendation card, top bar, action preview, approval bar) are not in v1. Students find these gaps in Module 2 and build them, starting with the `Gap` prefix described in AGENTS.md.
