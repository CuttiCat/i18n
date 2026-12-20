/**
 * Resolves a locale tag to the closest entry in `supportedLocales`, by BCP 47 lookup.
 *
 * Tries the tag as it is, then its canonical form with subtags dropped from the end, then the
 * language with its likely script, then the bare language: `zh-TW` tries `zh-TW`, `zh-Hant`, and
 * `zh`. The first one in `supportedLocales` wins. Write the list in canonical form, `he` rather
 * than `iw`: only the tag as it is matches a deprecated code.
 *
 * @param locale - Locale tag from user input or headers.
 * @param supportedLocales - Allowed locale tags.
 * @returns Closest supported locale, or `undefined` when ICU rejects the tag or nothing matches.
 *
 * @example
 * ```typescript
 * getClosestLocale("EN-us", ["en", "ru"]) // "en"
 * getClosestLocale("en-US", ["en-US", "ru"]) // "en-US"
 * getClosestLocale("zh-TW", ["zh-Hans", "zh-Hant"]) // "zh-Hant"
 * getClosestLocale("de", ["en", "ru"]) // undefined
 * ```
 */
export function getClosestLocale<T extends string>(
  locale: string,
  supportedLocales: readonly T[]
): T | undefined {
  let parsed: Intl.Locale

  try {
    parsed = new Intl.Locale(locale)
  } catch {
    return undefined
  }

  const subtags = parsed.baseName.split("-")
  const truncatedTags = subtags.map((_, index) =>
    subtags.slice(0, subtags.length - index).join("-")
  )
  const { script } = parsed.maximize()

  const candidates = new Set([
    locale,
    ...truncatedTags.slice(0, -1),
    ...(script != null ? [`${parsed.language}-${script}`] : []),
    parsed.language,
  ])

  for (const candidate of candidates) {
    const match = supportedLocales.find(supported => supported === candidate)
    if (match != null) return match
  }

  return undefined
}
