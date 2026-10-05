import type { FullyUndefinable } from "@cutticat/types"
import { unique } from "./internal/collections.js"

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
 * @returns Parsed fields or `undefined` when invalid.
 */
export function parseLocaleTag(tag: string): ParsedLocaleTag | undefined {
  tag = tag.trim()
  if (!tag) return undefined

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
 * Resolves an arbitrary locale tag to the closest entry in `supportedLocales`.
 *
 * Parses the tag, then tries candidates in order: canonical BCP 47 tag, language
 * subtag, region code. First exact match in `supportedLocales` wins.
 *
 * @param locale - Locale tag from user input or headers.
 * @param supportedLocales - Allowed locale codes.
 * @returns Closest supported locale, or `undefined` when the tag is invalid or unmatched.
 */
export function getClosestLocale<T extends string>(
  locale: string,
  supportedLocales: readonly T[]
): T | undefined {
  const parsedLocale = parseLocaleTag(locale)
  if (parsedLocale == null) return undefined

  const canonicalTag = new Intl.Locale(parsedLocale.language, {
    ...(parsedLocale.script != null ? { script: parsedLocale.script } : {}),
    ...(parsedLocale.region != null ? { region: parsedLocale.region } : {}),
  }).toString()

  const candidates = unique(
    [canonicalTag, parsedLocale.language, parsedLocale.region].filter(value => value != null)
  )

  for (const candidate of candidates)
    if (isLocaleInList(candidate, supportedLocales)) return candidate

  return undefined
}

/**
 * Checks whether a locale tag is included in a supported list (exact match).
 *
 * @param value - Locale or language subtag candidate.
 * @param supportedLocales - Allowed locale codes.
 */
export function isLocaleInList<T extends string>(
  value: string,
  supportedLocales: readonly T[]
): value is T {
  return (supportedLocales as readonly string[]).includes(value)
}

/** Options for {@link maximizeLocale}. */
export type MaximizeLocaleOptions = FullyUndefinable<{
  /** Drop the script subtag. Defaults to `false`. */
  noScript: boolean
  /** Drop the region subtag. Defaults to `false`. */
  noRegion: boolean
  /**
   * Joins language, script and region.
   * A Unicode extension or private-use suffix stays hyphenated.
   * Defaults to `"-"`.
   */
  separator: string
}>

/**
 * Expands a BCP 47 tag with ICU likely subtags via `Intl.Locale#maximize`.
 *
 * Keeps language, script, region, and any Unicode extension or private-use
 * suffix (`hy` → `hy-Armn-AM`). `noScript` and `noRegion` drop those subtags
 * after expansion. `separator` joins language, script and region; the extension
 * suffix stays hyphenated.
 *
 * Added script and region are ICU guesses (`en` → Latn/US, `pt` → Latn/BR).
 * A region already present in the tag is not replaced (`en-GB` stays GB).
 *
 * @param tag - BCP 47 locale tag.
 * @param options - Subtags to drop and the separator between the rest.
 * @returns Canonical tag, or `undefined` when the input is empty or ICU rejects it.
 *
 * @example
 * maximizeLocale("hy") // "hy-Armn-AM"
 * maximizeLocale("hy", { noScript: true }) // "hy-AM"
 * maximizeLocale("en-GB", { noScript: true }) // "en-GB"
 * maximizeLocale("hy", { noScript: true, separator: "_" }) // "hy_AM"
 */
export function maximizeLocale(
  tag: string,
  { noScript = false, noRegion = false, separator = "-" }: Readonly<MaximizeLocaleOptions> = {}
): string | undefined {
  const trimmed = tag.trim()
  if (!trimmed) return undefined

  try {
    const maximized = new Intl.Locale(trimmed).maximize()
    const core = [maximized.language, !noScript && maximized.script, !noRegion && maximized.region]
      .filter(Boolean)
      .join(separator)
    const suffix = maximized.toString().slice(maximized.baseName.length)

    return `${core}${suffix}`
  } catch {
    return undefined
  }
}
