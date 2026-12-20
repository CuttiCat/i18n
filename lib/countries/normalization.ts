import { type CountryCode, countryCodeSet } from "./codes.ts"

/**
 * Normalizes a string to a known ISO 3166-1 alpha-2 country code.
 *
 * Trims input, uppercases it, checks the `^[A-Z]{2}$` pattern, then verifies
 * membership in `codes` (default: bundled {@link countryCodes}).
 *
 * Pass your own set for app-specific country allowlists (uppercase alpha-2 entries).
 * Pass `false` to skip the membership check and normalize by format only.
 *
 * @param code - Country code candidate.
 * @param codes - Allowlist after format normalization, or `false` to skip it.
 * @returns Uppercase alpha-2 code, or `undefined` when format is invalid or not in `codes`.
 *   Without `codes` the result has the type of the bundled list.
 *
 * @example
 * ```typescript
 * normalizeCountryCode("us") // "US"
 * normalizeCountryCode("ZZ") // undefined (unknown in bundled list)
 * normalizeCountryCode("ZZ", false) // "ZZ" (membership check disabled)
 * normalizeCountryCode("US", new Set(["US", "DE"])) // "US"
 * ```
 */
export function normalizeCountryCode(code: string): CountryCode | undefined
export function normalizeCountryCode(
  code: string,
  codes: ReadonlySet<string> | false
): string | undefined
export function normalizeCountryCode(
  code: string,
  codes: ReadonlySet<string> | false = countryCodeSet
): string | undefined {
  const normalized = code.trim().toUpperCase()

  if (!/^[A-Z]{2}$/.test(normalized)) return undefined
  if (codes !== false && !codes.has(normalized)) return undefined

  return normalized
}

/**
 * Tells whether a value is a code from {@link countryCodes}, exactly as listed: no trimming or case
 * changes. Use {@link normalizeCountryCode} for user input.
 *
 * @param value - Any value, such as a field of parsed JSON.
 * @returns `true` for a listed code.
 *
 * @example
 * ```typescript
 * isCountryCode("US") // true
 * isCountryCode("us") // false
 * ```
 */
export function isCountryCode(value: unknown): value is CountryCode {
  return typeof value === "string" && countryCodeSet.has(value)
}
