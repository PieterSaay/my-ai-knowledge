# Understanding AI (repo: my-ai-knowledge)

Website that explains AI in plain language, in English and Afrikaans, for people without a technical background.

## Stack
Plain HTML, CSS and JavaScript. No build step and no packages.
- `index.html`: the English content
- `translations.js`: the Afrikaans content (`TRANS_AF`)
- `script.js`: tabs, language switch, FAQ and buzz word filter

## Commands
- Open `index.html` in a browser.
- There are no automated tests.

## Rules
- A change to the English text in `index.html` needs the same change in `translations.js`.
- Switching language replaces a tab's HTML. Keep element ids and classes the same in both languages, and connect click handlers again afterwards (see `reInitFaq` and `reInitBuzzWords`).
- Use everyday words and explain any technical term.

## Current focus
Afrikaans translation. Last work (2026-07-27): the third section, "Hoe KI Leer". Some menu items are still in English.
