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
