# Prototype template

Copy this folder to `src/prototypes/<your-feature>/` and start from there.

**First, rename your story.** In your copy's `Prototype.stories.tsx`, change `title: 'Prototypes/_template'` to your feature's name. If two story files share a title, Storybook stops with `Duplicate stories with id`.

| File | What it is | What you change |
|---|---|---|
| `fixtures/*.json` | One payload per output state, plus `awaiting_approval.json` for features that act | Your scenario's invented data, written at the outer edge of each field's allowed length |
| `types.ts` | Payload shape | Field names, if your scenario needs different ones. Keep `evidence`. |
| `Prototype.tsx` | The AI output element in all states | Copy and layout, using design system components |
| `gaps.tsx` | Elements the design system doesn't have yet, each named `Gap…` | Add your own gaps here |
| `waiting.ts` | Waiting sequence timers: skeleton 800 ms, cancel 6 s, error 15 s | Only on purpose |
| `Prototype.stories.tsx` | One story per state, plus Playground with state and delay controls | The `title` (do this first) and the story descriptions |
| `tasks.config.json` | Test tasks for the test site: label, start state, latency | Your three tasks |
| `useberry.config.json` | Optional Useberry snippet, injected into the test site | Paste the snippet if Useberry gives you one |

Build the test site for unmoderated testing:

```
npm run build:test -- --prototype <your-feature>
```

Keep the extra `--`. Without it, npm ignores your folder name and builds the template instead. The line "Test site built from" tells you which folder was used.

The site is written to `test-site/`. It only works from a web address, so a double-click on `index.html` shows a blank page: publish the folder first (for example with Netlify Drop). On the published site, `index.html?task=1` (or 2, 3) starts a task and `index.html` shows the task picker.

## Evidence rules in the example (VÖBB)

| State | When |
|---|---|
| Cold start | Fewer than 3 borrowing records |
| Low confidence | 3 or more records, but the ranking score is below the threshold |
| High confidence | 3 or more records and a ranking score above the threshold |

Every reason line names a borrowed title and stays within 90 characters. Weak evidence uses tentative wording ("You might like"). These are VÖBB's rules: write your own for your scenario.
