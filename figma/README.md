# Figma reference library

The Playground Design System has a Figma library that mirrors the code. Code is the source of truth.

- Reference file: https://www.figma.com/design/Ucr4KmhspuWCkgRyCMv2bp
- Students get it from Figma Community (published by the course team) and duplicate it into their own drafts.

## What is in the file

| Page | Contents |
|---|---|
| Cover | What the library is, where the code lives, what is deliberately missing |
| Foundations | Variables: `primitives` (one mode) and `semantic` (light, dark, grayscale). Text styles `typography/*`, effect styles `shadow/sm`, `shadow/md` |
| Actions | Button, Link, Chip |
| Content | Heading, Text, Card, Image |
| Feedback | Badge, Alert, Toast, Skeleton, Dialog |
| Forms | TextField, Select, Switch, Tabs |
| Layout | Stack, Cluster, Split, Grid, Page as named auto-layout frames |
| _helpers | `_Slot` placeholder used by slots |
| Track B · Prototype | Template for the Figma-only route: the local `AI output` component (six states), one frame per state, the waiting sequence as an After delay chain, three flow starting points (one per test task) and the ✅ 🟠 🔴 💡 note |
| Track B · Agent states | Awaiting approval, acting, completed, needs input, partial failure, undone, connected as one flow |

The Track B pages are not part of the design system. The manifest export skips them, and their local components (`AI output`, `GAP · …`) are not parity-checked.

Every variable has a WEB code syntax (`var(--color-text-default)` and so on) that matches the CSS custom properties in `tokens/build`.

## Check that Figma still matches the code

1. Export the Figma side. Run `figma/export-manifest.figma.js` with the Figma MCP tool `use_figma` on your copy of the file. It only reads; it changes nothing. Save the JSON it returns as `figma/figma-manifest.json`.
2. Build Storybook so the code manifest exists: `npm run build-storybook`.
3. Compare: `npm run parity`.

The check exits with 0 when everything matches, 1 when it finds a mismatch, and 2 when there is no Figma manifest. Each mismatch names the component, the property and both values.

To see what the Figma library must contain, without a Figma file: `npm run parity -- --spec`.

What the check skips, and why, is in [GAPS.md](GAPS.md).

## Changing a component

Change the code first. Run `npm run parity`. Then update Figma until the check passes again. If the change cannot be expressed in Figma, add it to GAPS.md in the same commit.

`build-ledger.json` records the node ids and keys of the reference file. It is for maintainers; students can ignore it.
