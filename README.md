# Playground Design System

A small coded design system for the **Fired Up AI-Native Designer** course, Module 2. You use it to wireframe, prototype and hand off an AI feature inside a real system: real components, real tokens, a Storybook, and an MCP connection your AI agent can query.

Code is the source of truth. The reference Figma library mirrors this repo, with identical component names, properties, values and defaults.

## What's inside

| Folder | What it holds |
| --- | --- |
| `tokens/` | Design tokens as JSON: primitives (raw values) and semantic roles in three modes (light, dark, grayscale for wireframing) |
| `src/components/` | 16 components, each with its stories |
| `src/layout/` | Layout primitives: Stack, Cluster, Split, Grid, Page |
| `src/prototypes/` | Where your prototypes live. Start from `_template` |
| `figma/` | The Figma manifest and the gaps file from generating the reference library |
| `scripts/` | Token build, parity check, test-site build |
| `AGENTS.md` | Rules your AI agent follows in this repo |

**Deliberately missing:** AI label, reason line, confidence label, recommendation card, top bar, action preview, approval bar. You'll find these gaps yourself and propose them as components.

## Run it

You need Node.js 20.19 or newer. Your course setup guide walks through every step.

```
npm install
npm run storybook
```

Storybook opens at `http://localhost:6006`. The MCP server runs at `http://localhost:6006/mcp` while Storybook is running.

| Command | What it does |
| --- | --- |
| `npm run storybook` | Builds tokens and starts Storybook with the MCP server |
| `npm test` | Accessibility and token contrast checks |
| `npm run typecheck` | TypeScript check |
| `npm run build-storybook` | Static Storybook, including the components manifest |
| `npm run parity` | Compares the code manifest with the Figma manifest |
| `npm run build:test` | Builds a prototype as a test site (`test-site/`) for unmoderated testing with Netlify Drop |

## Versions (as of December 2026)

Storybook 11 with `@storybook/addon-mcp`, React 19, TypeScript 5.9, Vite 8.
