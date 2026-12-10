# Agent rules: Playground Design System

This repo is a teaching design system for the Fired Up AI-Native Designer course (Module 2). Designers use it with an AI agent to prototype inside the system. Follow these rules in every session.

## Look it up, don't remember

- Start Storybook (`npm run storybook`) before you work. The Storybook MCP server runs at `http://localhost:6006/mcp` only while Storybook is running.
- Before you use a component, look it up through the Storybook MCP (`docs-list`, then `docs-show`). Use the props, values and defaults it returns. Don't rely on what you remember about other design systems.
- If the MCP isn't reachable, stop and say so. Don't fall back to reading source files to guess the API.

## Choose, don't invent

- Use only the components in `src/components` and the layout primitives in `src/layout` (Stack, Cluster, Split, Grid, Page), with their real props.
- Never invent a prop, a prop value, a variant or a token. If something you need doesn't exist, say so.
- Use tokens (CSS custom properties from `tokens/`) for every color, space, radius and type value. No hard-coded values in prototypes.

## Gaps

- If an element can't be built from existing components, compose it from existing components inside the prototype folder and start its name with `Gap` (for example `GapReasonLine`).
- Never add a new component to `src/components` or change `tokens/` during a prototyping task. Gaps are proposals for the design system team, not changes.
- End every prototyping task with a short list: components used (with props), everything built by hand (`Gap…`), and anything you were unsure about.

## Prototypes

- Prototypes live only in `src/prototypes/<feature-name>/`. Copy `src/prototypes/_template/` to start.
- Each output state is one fixture in `fixtures/`: `high_confidence.json`, `low_confidence.json`, `no_result.json`, `error.json` (plus `awaiting_approval.json` if the feature acts). Cold start reuses the no-result fixture plus onboarding elements. Waiting has no fixture: it's the gap before one arrives.
- Payloads carry an `evidence` object (`level`: strong, weak, none). Never render a confidence number, percentage or star rating.
- Fixtures only. No live model calls, no API keys, no network requests. Invented data only: no real names, histories or records.

## Checks

- `npm run typecheck` and `npm test` must pass before you finish.
- Run the accessibility panel (or `npm test`) on every state you touched and fix violations.
- `npm run build:test` builds the test site for unmoderated testing. Never describe it as production.
