# Fabula Ultima — Character & Party Companion

An interactive tabletop RPG companion web app for **Fabula Ultima** (Core Rulebook v1.1 + High Fantasy Atlas).

**Live Site (GitHub Pages):** https://breeze4.github.io/fabula-ultima-character-tool/

## Features

- **Overview & Combat** — Full character sheet with live attribute die stepping (`d6`–`d12`), status effect tracking, Defense / Magic Defense / Initiative calculations, Crisis alerts, Bonds, and an integrated 2-die Fabula Ultima check & attack roller (including Critical Successes, Fumbles, Fabula Point rerolls, and Bond invocations).
- **Classes & Skills** — 15 Core classes + High Fantasy Atlas classes (Chanter, Commander, Dancer, Symbolist), automatic class benefits, Heroic Skills, and class-specific trackers (Verses, Dances, Symbols).
- **Gear & High Fantasy Weapon Forge** — Equipment management, backpack, Zenit shop, and a custom Weapon Forge with modules and transforming weapon forms.
- **Grimoire & Spells** — Built-in spell database plus custom spell creation and quick-cast MP/roll tracking.
- **Zero Power & Quirk** — Zero Power trigger/effect builder with visual pie-clock progress and High Fantasy Quirks.
- **Party & Clocks** — Multi-hero roster switcher (preloaded with sample heroes), session XP awards, interactive progress clocks, `localStorage` persistence, single-character compressed URL sharing (`#hero=...` + **Copy Hero URL** button for Obsidian/cross-device sync), and full-party JSON export/import.

## Project Structure

```text
├── .github/workflows/deploy.yml   # GitHub Pages test, build & deploy workflow
├── public/favicon.svg             # App favicon
├── src/
│   ├── data/
│   │   ├── classes.js             # Core + High Fantasy classes, heroic skills & trackers
│   │   ├── equipment.js           # Weapons, armor, shields, categories & elements
│   │   ├── presets.js             # Preloaded sample heroes & default state
│   │   ├── rules.js               # Core constants, statuses, Zero Powers & Quirks
│   │   └── spells.js              # Core spell database
│   ├── actions/
│   │   ├── classes.js             # Class, skill, heroic & Atlas tracker actions
│   │   ├── dice.js                # Dice roller, attacks, rerolls & Bond invocation
│   │   ├── gear.js                # Equipment, backpack, shop & Weapon Forge actions
│   │   ├── hero.js                # Hero fields, vitals, FP, statuses & Bonds
│   │   ├── party.js               # Zero Power & campaign clock actions
│   │   ├── spells.js              # Spell learning & casting actions
│   │   └── index.js               # Barrel export
│   ├── ui/
│   │   ├── tabs/                  # One focused view module per tab (6 files)
│   │   ├── modals.js              # Modal dialogs & submit handlers
│   │   ├── render.js              # Header, vital resource strip & tab router
│   │   └── utils.js               # Escaping, toasts, modal overlay & SVG pie clocks
│   ├── engine.js                  # Pure Fabula Ultima rules & stat math engine
│   ├── state.js                   # State container & localStorage persistence
│   ├── storage.js                 # JSON party export/import
│   ├── styles.css                 # Tailwind CSS + custom theme styles
│   └── main.js                    # Application entrypoint
├── tests/
│   └── engine.test.js             # Node built-in unit tests for rules math
├── index.html
├── tailwind.config.js
└── vite.config.js
```

## Local Development

```bash
npm install
npm run dev
```

Run tests, build, and preview the production bundle:

```bash
npm test
npm run build
npm run preview
```

## Deployment

Pushing to `main` triggers the `.github/workflows/deploy.yml` GitHub Actions workflow, which builds `dist/` with Vite and publishes it to GitHub Pages.
