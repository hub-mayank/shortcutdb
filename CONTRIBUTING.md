# Contributing to ShortcutDB

Thanks for helping build the open shortcut database. Most contributions need no code at all.

## Add shortcuts for an app (5 minutes, no code)

1. Check `shortcuts/` — if your app + platform is already there, improve that file instead of adding a duplicate.
2. Copy `shortcuts/TEMPLATE.json` to a new file named after the app and platform, in plain lowercase words with hyphens, e.g. `shortcuts/figma-windows.json` or `shortcuts/slack-macos.json`.
3. Fill in:
   - `app` — the app's real name
   - `platform` — e.g. `Windows`, `macOS`, `Windows/Linux`, `Web`
   - `source` — a link to the app's official shortcut documentation. No source, no merge.
   - `shortcuts` — a list of `{ "keys": "...", "action": "..." }`, written the way the official docs write them.
4. Run `npm test` — it validates every file, including yours.
5. Open a PR. One app per PR, please — it keeps reviews fast.

## Rules that keep the data trustworthy

- Real shortcuts only, verified against official docs. Guesses help nobody.
- The useful ones first: 10 shortcuts people actually press beat 100 nobody does.
- No duplicate `keys` inside one file.
- Corrections are welcome — if a shortcut changed in a new app version, fix it and link the new docs in your PR.

## Code contributions

The validator and index builder are zero-dependency Node.js in `scripts/`. Keep them that way, and keep `npm test` passing.
