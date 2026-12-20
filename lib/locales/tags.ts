import type { FullyUndefinable } from "@cutticat/types"

/** Parsed BCP 47 locale tag fields from {@link parseLocaleTag}. */
export type ParsedLocaleTag = {
  language: string
} & FullyUndefinable<{
  region: string
  script: string
}>

/**
 * Parses a BCP 47 locale tag.
 *
 * @param tag - Locale tag.
 * @returns Parsed fields, or `undefined` when ICU rejects the tag.
 *
 * @example
 * ```typescript
 * parseLocaleTag("zh-Hans-CN") // { language: "zh", script: "Hans", region: "CN" }
 * parseLocaleTag("en") // { language: "en" }
 * ```
 */
export function parseLocaleTag(tag: string): ParsedLocaleTag | undefined {
  try {
    const locale = new Intl.Locale(tag)
    const parsed: ParsedLocaleTag = { language: locale.language }

    if (locale.region != null) parsed.region = locale.region
    if (locale.script != null) parsed.script = locale.script

    return parsed
  } catch {
    return undefined
  }
}

/**
 * Tells whether a value is a well-formed BCP 47 locale tag: the syntax only, not whether the
 * language exists. No trimming; use {@link normalizeLocaleTag} for user input.
 *
 * @param value - Any value, such as a field of parsed JSON.
 * @returns `true` for a string ICU accepts as a tag.
 *
 * @example
 * ```typescript
 * isWellFormedLocaleTag("en-US") // true
 * isWellFormedLocaleTag("en_US") // false
 * isWellFormedLocaleTag("abcdefgh") // true, though there is no such language
 * ```
 */
export function isWellFormedLocaleTag(value: unknown): value is string {
  return typeof value === "string" && parseLocaleTag(value) != null
}

/** Options for {@link maximizeLocale}. */
export type MaximizeLocaleOptions = FullyUndefinable<{
  /** Drop the script subtag. Defaults to `false`. */
  noScript: boolean
  /** Drop the region subtag. Defaults to `false`. */
  noRegion: boolean
  /**
   * Joins language, script, region, and variants. A Unicode extension or private-use suffix stays
   * hyphenated. Defaults to `"-"`.
   */
  separator: string
}>

/**
 * Expands a BCP 47 tag with ICU likely subtags via `Intl.Locale#maximize`.
 *
 * Keeps language, script, region, variants, and any Unicode extension or private-use suffix
 * (`hy` → `hy-Armn-AM`). `noScript` and `noRegion` drop those subtags after expansion.
 * `separator` joins the subtags before the extension; the extension stays hyphenated.
 *
 * Added script and region are ICU guesses (`en` → Latn/US, `pt` → Latn/BR).
 * A region already present in the tag is not replaced (`en-GB` stays GB).
 *
 * @param tag - BCP 47 locale tag.
 * @param options - Subtags to drop and the separator between the rest.
 * @returns The expanded tag, canonical with the default separator; `undefined` when ICU rejects the
 *   tag.
 *
 * @example
 * ```typescript
 * maximizeLocale("hy") // "hy-Armn-AM"
 * maximizeLocale("ca-ES-valencia") // "ca-Latn-ES-valencia"
 * maximizeLocale("hy", { noScript: true }) // "hy-AM"
 * maximizeLocale("en-GB", { noScript: true }) // "en-GB"
 * maximizeLocale("hy", { noScript: true, separator: "_" }) // "hy_AM"
 * ```
 */
export function maximizeLocale(
  tag: string,
  { noScript = false, noRegion = false, separator = "-" }: Readonly<MaximizeLocaleOptions> = {}
): string | undefined {
  try {
    const maximized = new Intl.Locale(tag).maximize()
    const subtags = maximized.baseName
      .split("-")
      .filter(
        subtag =>
          !(noScript && subtag === maximized.script) && !(noRegion && subtag === maximized.region)
      )
    const suffix = maximized.toString().slice(maximized.baseName.length)

    return `${subtags.join(separator)}${suffix}`
  } catch {
    return undefined
  }
}

/**
 * Canonicalizes a BCP 47 locale tag via `Intl.Locale`.
 *
 * @param tag - Locale tag (e.g. `EN-us`, `ru-RU`, `en-u-ca-gregory`).
 * @returns Canonical tag from `Intl.Locale#toString()`, or `undefined` when the input is empty
 *   or not a valid locale tag.
 *
 * @example
 * ```typescript
 * normalizeLocaleTag("EN-us") // "en-US"
 * normalizeLocaleTag("not-a-locale!!!") // undefined
 * ```
 */
export function normalizeLocaleTag(tag: string): string | undefined {
  try {
    return new Intl.Locale(tag.trim()).toString()
  } catch {
    return undefined
  }
}

/**
 * Removes the subtags that ICU would add back with {@link maximizeLocale}: the inverse of it.
 *
 * @param tag - BCP 47 locale tag.
 * @returns The shortest tag with the same meaning, or `undefined` when ICU rejects the tag.
 *
 * @example
 * ```typescript
 * minimizeLocale("hy-Armn-AM") // "hy"
 * minimizeLocale("en-Latn-GB") // "en-GB"
 * minimizeLocale("zh-Hant-TW") // "zh-TW"
 * ```
 */
export function minimizeLocale(tag: string): string | undefined {
  try {
    return new Intl.Locale(tag).minimize().toString()
  } catch {
    return undefined
  }
}
