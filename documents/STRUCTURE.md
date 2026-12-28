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
  - `countries/` — `codes.ts` (countryCodes, CountryCode), `normalization.ts`
    (normalizeCountryCode, isCountryCode), `flags.ts` (country-code-emoji re-exports),
    `formatting.ts` (formatCountryName)
  - `languages/` — `codes.ts`, `normalization.ts`, `flags.ts` (languageToFlagEmoji),
    `formatting.ts` (formatLanguageName)
  - `currencies/` — `codes.ts`, `normalization.ts`, `symbols.ts` (getCurrencySymbol),
    `formatting.ts` (formatCurrencyName)
  - `money/` — `formatting.ts` (formatMoney)
  - `locales/` — `tags.ts` (parse, check, normalize, maximize, minimize), `matching.ts`
    (getClosestLocale), `likely-subtags.ts` (getLikelyCountryCode,
    getLikelyLanguageCode), `plurals.ts` (getPluralRules), `formatting.ts` (formatScriptName)
  - `messages/` — `trees.ts` (MessageTree, isMessageTree, assertMessageTree, flattenMessageTree),
    `tree-problems.ts` (findMessageTreeProblems), `plural-keys.ts` (parsePluralKey,
    StripPluralSuffix), `key-problems.ts` (findMessageKeyProblems)
  - `types.ts` — FormatNameOptions, shared by the `format*Name` functions
  - `constants.ts` — defaultLocale, not exported from the package
  - `utils/` — `display-names.ts` (formatDisplayName, FormatDisplayNameOptions: the
    `Intl.DisplayNames` call behind `format*Name`)
- `tests/` — mirrors `lib/`: one test file per source file

## Root directory

- `i18n/`
  - `lib/` — Library source code
  - `tests/` — Tests (Node.js test runner, native type stripping)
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
  - `.husky/` — git hooks (`pre-commit`, `pre-push`), installed by `pnpm install`
  - `.vscode/`
    - `settings.json` — shared editor settings
    - `extensions.json` — recommended VS Code extensions
  - `.gitignore`
  - `.gitattributes`
  - `LICENSE.txt`
  - `README.md`

## Configuration

- **package.json** `imports` — subpath import `#/*` → `./lib/*`; tests import the code under
  test through it
- **tsconfig.json** — TypeScript 7 for `lib/` and `tests/`; `.ts` import extensions and erasable
  syntax only, so Node.js runs the sources as is; `lib` matches the `engines.node` floor
- **tsconfig.build.json** — extends tsconfig, `lib/` only for production build, with
  `isolatedDeclarations`
- **tsdown.config.ts** — entry `lib/index.ts`, output `dist/`, ESM + `.d.ts`
- **biome.json** — lint, format and import order (Markdown formatter off); the rules it
  enforces are listed in [STYLE_GUIDE.md](STYLE_GUIDE.md#checked-by-tools)
- **pnpm-workspace.yaml** — pnpm dependency permissions; tsdown agent skills are denied;
  `@cutticat/*` skips the one-day `minimumReleaseAge` delay, since our own CI publishes it
- **.markdownlint.json** — Markdown line length **100** (MD013); see
  [STYLE_GUIDE.md](STYLE_GUIDE.md#markdown)
- **.vscode/settings.json** — shared VS Code settings
- **.vscode/extensions.json** — Biome, markdownlint and TypeScript 7 recommendations
- **gitflic-ci.yaml** — lint → test → build → publish on git tag
