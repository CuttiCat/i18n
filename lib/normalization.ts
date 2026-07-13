import { countryCodeSet, currencyCodeSet, languageCodeSet } from "./constants/codes/index.js"
import { isInSetOrArray, type ReadonlyArrayOrReadOnlySet } from "./internal/index.js"

/**
 * Normalizes a string to a known ISO 3166-1 alpha-2 country code.
 *
 * Trims input, uppercases it, checks the `^[A-Z]{2}$` pattern, then verifies
 * membership in `codes` (default: bundled {@link countryCodes}).
 *
 * Pass a custom array or set for app-specific region whitelists (uppercase alpha-2 entries).
 * Pass `false` to skip the membership check and normalize by format only.
 *
 * @param code - Country code candidate.
 * @param codes - Whitelist after format normalization, or `false` to skip it.
 * @returns Uppercase alpha-2 code, or `undefined` when format is invalid or not in `codes`.
 *
 * @example
 * normalizeCountryCode("us") // "US"
 * normalizeCountryCode("ZZ") // undefined (unknown in bundled list)
 * normalizeCountryCode("ZZ", false) // "ZZ" (membership check disabled)
 * normalizeCountryCode("US", new Set(["US", "DE"])) // "US"
 */
export function normalizeCountryCode(
  code: string,
  codes: ReadonlyArrayOrReadOnlySet<string> | false = countryCodeSet
): string | undefined {
  const normalized = code.trim().toUpperCase()

  if (!/^[A-Z]{2}$/.test(normalized)) return undefined
  if (codes !== false && !isInSetOrArray(normalized, codes)) return undefined

  return normalized
}

/**
 * Normalizes a string to a known ISO 639-1 language code.
 *
 * Trims input, lowercases it, checks the `^[a-z]{2}$` pattern, then verifies
 * membership in `codes` (default: bundled {@link languageCodes}).
 *
 * Pass a custom array or set for app-specific language whitelists (lowercase alpha-2 entries).
 * Pass `false` to skip the membership check and normalize by format only.
 *
 * @param code - Language code candidate.
 * @param codes - Whitelist after format normalization, or `false` to skip it.
 * @returns Lowercase alpha-2 code, or `undefined` when format is invalid or not in `codes`.
 *
 * @example
 * normalizeLanguageCode("EN") // "en"
 * normalizeLanguageCode("zz") // undefined (unknown in bundled list)
 * normalizeLanguageCode("zz", false) // "zz" (membership check disabled)
 * normalizeLanguageCode("en", ["en", "ru"]) // "en"
 */
export function normalizeLanguageCode(
  code: string,
  codes: ReadonlyArrayOrReadOnlySet<string> | false = languageCodeSet
): string | undefined {
  const normalized = code.trim().toLowerCase()

  if (!/^[a-z]{2}$/.test(normalized)) return undefined
  if (codes !== false && !isInSetOrArray(normalized, codes)) return undefined

  return normalized
}

/**
 * Normalizes a string to a known ISO 4217 currency code.
 *
 * Trims input, uppercases it, checks the `^[A-Z]{3}$` pattern, then verifies
 * membership in `codes` (default: bundled {@link currencyCodes}).
 *
 * Pass a custom array or set for app-specific currency whitelists (uppercase alpha-3 entries).
 * Pass `false` to skip the membership check and normalize by format only.
 *
 * @param code - Currency code candidate.
 * @param codes - Whitelist after format normalization, or `false` to skip it.
 * @returns Uppercase alpha-3 code, or `undefined` when format is invalid or not in `codes`.
 *
 * @example
 * normalizeCurrencyCode("usd") // "USD"
 * normalizeCurrencyCode("US") // undefined (invalid format)
 * normalizeCurrencyCode("BTC", false) // "BTC" (membership check disabled)
 * normalizeCurrencyCode("USD", new Set(["USD", "EUR"])) // "USD"
 */
export function normalizeCurrencyCode(
  code: string,
  codes: ReadonlyArrayOrReadOnlySet<string> | false = currencyCodeSet
): string | undefined {
  const normalized = code.trim().toUpperCase()

  if (!/^[A-Z]{3}$/.test(normalized)) return undefined
  if (codes !== false && !isInSetOrArray(normalized, codes)) return undefined

  return normalized
}

/**
 * Canonicalizes a BCP 47 locale tag via `Intl.Locale`.
 *
 * @param tag - Locale tag (e.g. `EN-us`, `ru-RU`, `en-u-ca-gregory`).
 * @returns Canonical tag string from `Intl.Locale#toString()`, or `undefined` when
 *   the input is empty or not a valid locale tag.
 *
 * @example
 * normalizeLocaleTag("EN-us") // "en-US"
 * normalizeLocaleTag("not-a-locale!!!") // undefined
 */
export function normalizeLocaleTag(tag: string): string | undefined {
  const trimmed = tag.trim()
  if (!trimmed) return undefined

  try {
    return new Intl.Locale(trimmed).toString()
  } catch {
    return undefined
  }
}
