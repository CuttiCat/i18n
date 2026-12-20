import { type LanguageCode, languageCodeSet } from "./codes.ts"

/**
 * Normalizes a string to a known ISO 639-1 language code.
 *
 * Trims input, lowercases it, checks the `^[a-z]{2}$` pattern, then verifies
 * membership in `codes` (default: bundled {@link languageCodes}).
 *
 * Pass your own set for app-specific language allowlists (lowercase alpha-2 entries).
 * Pass `false` to skip the membership check and normalize by format only.
 *
 * @param code - Language code candidate.
 * @param codes - Allowlist after format normalization, or `false` to skip it.
 * @returns Lowercase alpha-2 code, or `undefined` when format is invalid or not in `codes`.
 *   Without `codes` the result has the type of the bundled list.
 *
 * @example
 * ```typescript
 * normalizeLanguageCode("EN") // "en"
 * normalizeLanguageCode("zz") // undefined (unknown in bundled list)
 * normalizeLanguageCode("zz", false) // "zz" (membership check disabled)
 * normalizeLanguageCode("en", new Set(["en", "ru"])) // "en"
 * ```
 */
export function normalizeLanguageCode(code: string): LanguageCode | undefined
export function normalizeLanguageCode(
  code: string,
  codes: ReadonlySet<string> | false
): string | undefined
export function normalizeLanguageCode(
  code: string,
  codes: ReadonlySet<string> | false = languageCodeSet
): string | undefined {
  const normalized = code.trim().toLowerCase()

  if (!/^[a-z]{2}$/.test(normalized)) return undefined
  if (codes !== false && !codes.has(normalized)) return undefined

  return normalized
}

/**
 * Tells whether a value is a code from {@link languageCodes}, exactly as listed: no trimming or
 * case changes. Use {@link normalizeLanguageCode} for user input.
 *
 * @param value - Any value, such as a field of parsed JSON.
 * @returns `true` for a listed code.
 *
 * @example
 * ```typescript
 * isLanguageCode("en") // true
 * isLanguageCode("EN") // false
 * ```
 */
export function isLanguageCode(value: unknown): value is LanguageCode {
  return typeof value === "string" && languageCodeSet.has(value)
}
