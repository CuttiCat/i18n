import { countryCodeToFlagEmoji } from "@cutticat/country-code-emoji"
import { getLikelyCountryCode } from "#/locales/index.ts"

/**
 * Maps a language tag to the flag of its likely country.
 *
 * The country comes from {@link getLikelyCountryCode}: an ICU guess, not a claim that the language
 * belongs to that country. Prefer tags with an explicit region (`en-GB`, `pt-BR`) when the UI
 * should show a specific flag.
 *
 * @param language - BCP 47 language tag.
 * @returns Flag emoji, or `undefined` when ICU rejects the tag or cannot infer a country.
 *
 * @example
 * ```typescript
 * languageToFlagEmoji("en") // "🇺🇸"
 * languageToFlagEmoji("en-GB") // "🇬🇧"
 * ```
 */
export function languageToFlagEmoji(language: string): string | undefined {
  const countryCode = getLikelyCountryCode(language)
  return countryCode != null ? countryCodeToFlagEmoji(countryCode) : undefined
}
