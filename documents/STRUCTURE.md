# @cutticat/i18n Structure

> File and directory organization of the CuttiCat i18n utilities library

## Contents

- [Overview](#overview)
- [Source layout](#source-layout)
- [Root directory](#root-directory)
- [Configuration](#configuration)

## Overview

`@cutticat/i18n` is an ESM TypeScript library built with [tsdown](https://tsdown.dev/). Source lives
in `lib/`, tests mirror `lib/` in `tests/`, build output in `dist/`.

## Source layout

- `lib/`
  - `index.ts` — Public exports
  - `constants/`
    - `index.ts`
    - `codes/`
  - `├── countries.ts` — ISO 3166-1 alpha-2 list + Set
  - `├── languages.ts` — ISO 639-1 list + Set
  - `├── currencies.ts` — ISO 4217 list + Set (ICU)
  - `└── index.ts`
  - `internal/`
    - `collections.ts` — isInSetOrArray, unique
    - `types.ts`
    - `index.ts`
  - `normalization.ts` — normalizeCountry/Language/Currency/LocaleTag
  - `locales.ts` — parseLocaleTag, getClosestLocale, isLocaleInList, maximizeLocale
  - `conversions.ts` — maximize mappings + flag emoji helpers
  - `display-names.ts` — Intl.DisplayNames wrappers
  - `formatting.ts` — formatCurrencyWithSymbol
- `tests/`
  - `constants/`
    - `codes/`
  - `├── countries.test.ts`
  - `├── languages.test.ts`
  - `└── currencies.test.ts`
  - `normalization.test.ts`
  - `locales.test.ts`
  - `conversions.test.ts`
  - `display-names.test.ts`
  - `formatting.test.ts`

## Root directory

- `i18n/`
  - `lib/` — Library source code
  - `tests/` — Tests (Node.js test runner + tsx)
  - `documents/` — Documentation
  - `dist/` — Build artifacts (generated, not committed)
  - `package.json`
  - `tsconfig.json`
  - `tsconfig.build.json`
  - `tsdown.config.ts`
  - `biome.json`
  - `.markdownlint.json`
  - `gitflic-ci.yaml`
  - `pnpm-workspace.yaml`
  - `.editorconfig`
  - `.vscode/`
    - `settings.json` — shared editor settings
    - `extensions.json` — recommended VS Code / Cursor extensions
  - `.gitignore`
  - `.cursorignore`
  - `.gitattributes`
  - `LICENSE.txt`
  - `README.md`

## Configuration

- **tsconfig.json** — TypeScript for `lib/` and `tests/`; path alias `@/*` → `./lib/*`
- **tsconfig.build.json** — extends tsconfig, `lib/` only for production build
- **tsdown.config.ts** — entry `lib/index.ts`, output `dist/`, ESM + `.d.ts`
- **biome.json** — lint and format
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **.vscode/settings.json** — shared VS Code / Cursor settings
- **.vscode/extensions.json** — Biome + markdownlint recommendations
- **gitflic-ci.yaml** — lint → test → build → publish on git tag
