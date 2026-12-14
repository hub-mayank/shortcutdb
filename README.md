# ShortcutDB — every keyboard shortcut, for every app, in one place

> Stop Googling "VS Code shortcut for..." for the tenth time.

ShortcutDB is an open, structured database of keyboard shortcuts. One JSON file per app, contributed by the people who use that app every day, validated by a zero-dependency checker so every entry is real and consistent.

No code needed to contribute. If you know an app's shortcuts, you can add them in about 5 minutes.

## How it works

1. **Pick an app** that isn't in `shortcuts/` yet — or improve one that is.
2. **Add one file** — copy `shortcuts/TEMPLATE.json`, fill in the app name, platform, source, and its shortcuts.
3. **We validate it** — `npm test` checks every file: required fields, a real source, no duplicate keys inside an app.
4. **The index updates** — `npm run index` rebuilds `INDEX.md`, the searchable list of every app.

Search from the terminal too: `node scripts/search.js "command palette"` finds matching shortcuts across every app.

That's it. One file, one PR, one contributor.

## A shortcut file, in full

```json
{
  "app": "Visual Studio Code",
  "platform": "Windows/Linux",
  "source": "https://code.visualstudio.com/shortcuts/keyboard-shortcuts-windows.pdf",
  "shortcuts": [
    { "keys": "Ctrl+Shift+P", "action": "Show Command Palette" },
    { "keys": "Ctrl+P", "action": "Quick Open, go to file" },
    { "keys": "Ctrl+`", "action": "Toggle integrated terminal" }
  ]
}
```

- `source` is a link to the app's official shortcut documentation. No source, no merge — guessed shortcuts help nobody.
- `keys` is written the way the app's own docs write it, e.g. `Ctrl+Shift+P`, `Cmd+Option+I`.
- One app + one platform per file. VS Code on macOS is a separate file from VS Code on Windows.

## What counts as a good contribution

- Shortcuts you verified against the official docs, or that you use daily and checked.
- The useful ones first — 10 shortcuts people actually press beat 100 nobody does.
- Corrections welcome: if a shortcut changed in a new version, fix it and link the new docs.

## Contribute

See `CONTRIBUTING.md`. Good first issues are labelled `good first issue` — most of them are just "add shortcuts for this app".

## Why this exists

Every app hides its shortcuts in a different PDF, help page or settings screen. There is no single open, structured, machine-readable place to look them up — or to build tools on top of. ShortcutDB is that place, built by the people who press the keys.

Built by [Aitzaz Khan](https://zazideveloper.com).

## Licence

MIT — see `LICENSE`.
