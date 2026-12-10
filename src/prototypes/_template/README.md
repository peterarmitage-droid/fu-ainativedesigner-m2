# Prototype template

Copy this folder to `src/prototypes/<your-feature>/` and start from there.

| File | What it is | What you change |
|---|---|---|
| `fixtures/*.json` | One payload per output state, plus `awaiting_approval.json` for features that act | Your scenario's invented data, written at the outer edge of each field's allowed length |
| `types.ts` | Payload shape | Field names, if your scenario needs different ones. Keep `evidence`. |
| `Prototype.tsx` | The AI output element in all states | Copy and layout, using design system components |
| `gaps.tsx` | Elements the design system doesn't have yet, each named `Gap…` | Add your own gaps here |
| `waiting.ts` | Waiting sequence timers: skeleton 800 ms, cancel 6 s, error 15 s | Only on purpose |
| `Prototype.stories.tsx` | One story per state, plus Playground with state and delay controls | Story descriptions |
| `tasks.config.json` | Test tasks for the test site: label, start state, latency | Your three tasks |
| `useberry.config.json` | Optional Useberry snippet, injected into the test site | Paste the snippet if Useberry gives you one |

Build the test site for unmoderated testing:

```
npm run build:test -- --prototype <your-feature>
```

The site is written to `test-site/`. Open `test-site/index.html?task=1` (or 2, 3) to start a task, or `test-site/index.html` for the task picker.
