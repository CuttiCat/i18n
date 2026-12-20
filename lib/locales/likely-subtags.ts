/**
 * Finds the likely country of a language tag via `Intl.Locale#maximize`.
 *
 * Thin wrapper: no bundled-list validation, behavior follows ICU. For a tag without a region,
 * `en` or `ru`, the country is an ICU guess: `US` and `RU`. `und`, the undetermined language, gets
 * `US`.
 *
 * @param language - BCP 47 language tag (`en`, `en-US`, `pt-BR`).
 * @returns ISO 3166-1 alpha-2 code; `undefined` when ICU rejects the tag, does not know the
 *   language, or gives a numeric area such as `419` for Latin America.
 *
 * @example
 * ```typescript
 * getLikelyCountryCode("en-GB") // "GB"
 * getLikelyCountryCode("en") // "US", an ICU guess
 * getLikelyCountryCode("pt") // "BR"
 * ```
 */
export function getLikelyCountryCode(language: string): string | undefined {
  try {
    const { region } = new Intl.Locale(language).maximize()
    return region != null && /^[A-Z]{2}$/.test(region) ? region : undefined
  } catch {
    return undefined
  }
}

/**
 * Finds the likely language of a country via `Intl.Locale#maximize`: the inverse of
 * {@link getLikelyCountryCode}.
 *
 * Thin wrapper: no bundled-list validation, behavior follows ICU. A country ICU has no data on,
 * such as `AQ` or `ZZ`, gets ICU's default language, `en`.
 *
 * @param code - ISO 3166-1 alpha-2 code (`US`, `DE`), in any case.
 * @returns BCP 47 language subtag, two or three letters (`fil` for `PH`); `undefined` when the code
 *   is not two letters.
 *
 * @example
 * ```typescript
 * getLikelyLanguageCode("US") // "en"
 * getLikelyLanguageCode("AM") // "hy"
 * ```
 */
export function getLikelyLanguageCode(code: string): string | undefined {
  if (!/^[a-z]{2}$/i.test(code)) return undefined

  return new Intl.Locale("und", { region: code }).maximize().language
}
