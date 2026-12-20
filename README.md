# @cutticat/i18n

Countries, languages, currencies, money, and locale tags on the built-in `Intl` API, plus checks of
translation files.

> **Not a translation framework.** Message loading, routing, and framework integration stay in your
> app.

## Table of Contents

- [Installation](#installation)
- [Quick Start](#quick-start)
- [Contract](#contract)
- [API](#api)
- [Migrating from 1.x](#migrating-from-1x)
- [Documentation](#documentation)
- [Requirements](#requirements)

## Installation

```bash
pnpm i @cutticat/i18n
```

## Quick Start

```typescript
import {
  formatCountryName,
  formatLanguageName,
  formatMoney,
  getClosestLocale,
  languageToFlagEmoji,
  maximizeLocale,
  normalizeCountryCode,
} from "@cutticat/i18n"

normalizeCountryCode(" us ") // "US"
formatCountryName("DE", { withFlag: true }) // "🇩🇪 Germany"
formatLanguageName("ru", { locale: "ru", capitalize: true }) // "Русский"
languageToFlagEmoji("en-GB") // "🇬🇧"
formatMoney(1234.5, "USD") // "$1,234.50"
getClosestLocale("en-US", ["en", "ru"]) // "en"
maximizeLocale("hy", { noScript: true, separator: "_" }) // "hy_AM"
```

## Contract

- Bad data gives `undefined`, and the fallback is yours: `formatCountryName(code) ?? code`
- Broken options throw a `RangeError`
- `is*` take any value and compare exactly; `normalize*` take user input: they trim it and fix the
  case. Other functions do not trim codes and tags
- Names and amounts are in English unless `locale` says otherwise, whatever the machine

## API

### Countries, languages, currencies

| | Countries | Languages | Currencies |
| --- | --- | --- | --- |
| Codes | `countryCodes` | `languageCodes` | `currencyCodes` |
| The same as a `Set` | `countryCodeSet` | `languageCodeSet` | `currencyCodeSet` |
| Type | `CountryCode` | `LanguageCode` | `CurrencyCode` |
| Check | `isCountryCode` | `isLanguageCode` | `isCurrencyCode` |
| User input | `normalizeCountryCode` | `normalizeLanguageCode` | `normalizeCurrencyCode` |
| Name | `formatCountryName` | `formatLanguageName` | `formatCurrencyName` |

The codes are ISO 3166-1 alpha-2 with `XK` for Kosovo, ISO 639-1, and the ISO 4217 codes ICU knows.
`currencyCodes` **has currencies out of use**, such as `HRK`: give a currency picker its own list.

- `normalize*Code(code, codes?)` — checks the bundled list, your own `Set`, or only the format with
  `false`
- `format*Name(code, options?)` — options are `locale`, `style` (`long`, `short`, `narrow`), and
  - `withFlag` for countries and languages: `🇩🇪 Germany`
  - `withSymbol` for currencies: `$ (US Dollar)`
  - `capitalize` for languages: `Русский` for a menu, as `Intl` gives `русский`
- `countryCodeToFlagEmoji(code)`, `flagEmojiToCountryCode(emoji)`
- `languageToFlagEmoji(language)` — the flag of the likely country: an ICU guess, so prefer `en-GB`
  to `en`
- `getCurrencySymbol(code, { locale }?)` — the narrow symbol, `$` for both `USD` and `CAD`;
  `undefined` when there is none, as for `CHF`
- `formatDisplayName(type, code, options?)` — names of other `Intl.DisplayNames` types, such as
  `calendar`

### Money

`formatMoney(amount, currency, options?)` takes a number, a bigint, or a string in whole units:
`12.5` is twelve and a half. A string keeps every digit, so pass a decimal type as a string.

- `locale` — defaults to `en`
- `display` — `symbol` (`CA$`, default), `narrowSymbol` (`$`), `code`, or `name`
- any other `Intl.NumberFormat` option: `trailingZeroDisplay: "stripIfInteger"` drops `.00`

The spaces in the result are often no-break ones, `U+00A0` or `U+202F`: mind them in tests.

### Locales

- `parseLocaleTag(tag)` — `{ language, region?, script? }`
- `isWellFormedLocaleTag(value)` — checks the syntax, not that the language exists
- `normalizeLocaleTag(tag)` — `EN-us` → `en-US`
- `maximizeLocale(tag, options?)` — `hy` → `hy-Armn-AM`; `noScript`, `noRegion`, `separator`
- `minimizeLocale(tag)` — `hy-Armn-AM` → `hy`
- `getClosestLocale(locale, supportedLocales)` — BCP 47 lookup: `en-US` finds `en`, `zh-TW` finds
  `zh-Hant`
- `getLikelyCountryCode(language)`, `getLikelyLanguageCode(country)` — ICU guesses: `en` → `US`,
  `AM` → `hy`
- `formatScriptName(script, options?)` — `Cyrl` → `Cyrillic`
- `getPluralRules(locale, { ordinal }?)` — cached `Intl.PluralRules`. A locale `Intl` does not know
  gets the rules of the runtime locale

### Translation files

A `MessageTree` is the content of a translation file: strings nested in groups.

- `isMessageTree(value)`, `assertMessageTree(value)` — the latter throws a `TypeError` listing every
  wrong value
- `findMessageTreeProblems(value)` — the same list as data
- `flattenMessageTree(tree)` — `[["form", "submit"], "Send"]` pairs
- `parsePluralKey(key)` — `items_few` → `{ base: "items", category: "few", ordinal: false }`
- `StripPluralSuffix<Key>` — `items_few` → `items` on types
- `findMessageKeyProblems(treesByLocale, options)` — keys that are missing or extra compared with
  `sourceLocale`

With `pluralSuffixes: true`, as in i18next and Payload, every locale needs its own plural forms:

```typescript
findMessageKeyProblems(
  new Map([
    ["en", { items_one: "item", items_other: "items" }],
    ["ru", { items_one: "товар", items_few: "товара", items_other: "товара" }],
  ]),
  { sourceLocale: "en", pluralSuffixes: true }
)
// [{ kind: "missing", locale: "ru", path: ["items_many"] }]
```

The suffixes are then reserved for numbers: `gender_other` counts as a plural form too. A locale
`Intl` does not know, such as Payload's `rs`, throws: map it to BCP 47 first.

## Migrating from 1.x

| 1.x | 2.0 |
| --- | --- |
| `getRegionDisplayName` | `formatCountryName` |
| `getLanguageDisplayName` | `formatLanguageName` |
| `getCurrencyDisplayName` | `formatCurrencyName` |
| `getScriptDisplayName` | `formatScriptName` |
| `formatCurrencyWithSymbol(code, options)` | `formatCurrencyName(code, { ...options, withSymbol: true })` |
| `GetDisplayNameOptions` | `FormatNameOptions` |
| `regionCodeToFlagEmoji` | `countryCodeToFlagEmoji` |
| `languageToLikelyRegionCode` | `getLikelyCountryCode` |
| `countryCodeToMainLanguageCode` | `getLikelyLanguageCode` |
| `isLocaleInList(value, list)` | `list.includes(value)` |
| `normalize*Code(code, array)` | `normalize*Code(code, new Set(array))` |

- `getClosestLocale` no longer matches the country of a tag, and tries its script: `zh-TW` finds
  `zh-Hant` before `zh`
- Only `normalize*` trim the input: pass a tag from the user through `normalizeLocaleTag`
- `languageToFlagEmoji` no longer takes `null` or `undefined`
- Currency symbols come from `Intl` and follow the locale; a currency outside the list gives its ICU
  name
- `maximizeLocale` keeps variants: `ca-ES-valencia` → `ca-Latn-ES-valencia`
- `defaultGetDisplayNameOptions` is gone

## Documentation

- [STRUCTURE.md](./documents/STRUCTURE.md) — project layout
- [SCRIPTS.md](./documents/SCRIPTS.md) — npm scripts
- [STYLE_GUIDE.md](./documents/STYLE_GUIDE.md) — code style
- [CONTRIBUTING.md](./documents/CONTRIBUTING.md) — how to contribute

## Requirements

- Node.js >= 24.14.0
- Modern ICU/`Intl` support (language/region/currency/script display names)
