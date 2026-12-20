import { type CurrencyCode, currencyCodeSet } from "./codes.ts"

/**
 * Normalizes a string to a known ISO 4217 currency code.
 *
 * Trims input, uppercases it, checks the `^[A-Z]{3}$` pattern, then verifies
 * membership in `codes` (default: bundled {@link currencyCodes}).
 *
 * Pass your own set for app-specific currency allowlists (uppercase alpha-3 entries).
 * Pass `false` to skip the membership check and normalize by format only.
 *
 * @param code - Currency code candidate.
 * @param codes - Allowlist after format normalization, or `false` to skip it.
 * @returns Uppercase alpha-3 code, or `undefined` when format is invalid or not in `codes`.
 *   Without `codes` the result has the type of the bundled list.
 *
 * @example
 * ```typescript
 * normalizeCurrencyCode("usd") // "USD"
 * normalizeCurrencyCode("US") // undefined (invalid format)
 * normalizeCurrencyCode("BTC", false) // "BTC" (membership check disabled)
 * normalizeCurrencyCode("USD", new Set(["USD", "EUR"])) // "USD"
 * ```
 */
export function normalizeCurrencyCode(code: string): CurrencyCode | undefined
export function normalizeCurrencyCode(
  code: string,
  codes: ReadonlySet<string> | false
): string | undefined
export function normalizeCurrencyCode(
  code: string,
  codes: ReadonlySet<string> | false = currencyCodeSet
): string | undefined {
  const normalized = code.trim().toUpperCase()

  if (!/^[A-Z]{3}$/.test(normalized)) return undefined
  if (codes !== false && !codes.has(normalized)) return undefined

  return normalized
}

/**
 * Tells whether a value is a code from {@link currencyCodes}, exactly as listed: no trimming or
 * case changes. Use {@link normalizeCurrencyCode} for user input.
 *
 * @param value - Any value, such as a field of parsed JSON.
 * @returns `true` for a listed code.
 *
 * @example
 * ```typescript
 * isCurrencyCode("USD") // true
 * isCurrencyCode("usd") // false
 * ```
 */
export function isCurrencyCode(value: unknown): value is CurrencyCode {
  return typeof value === "string" && currencyCodeSet.has(value)
}
