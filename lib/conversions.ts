export {
  countryCodeToFlagEmoji as regionCodeToFlagEmoji,
  flagEmojiToCountryCode,
} from "@cutticat/country-code-emoji"
import { countryCodeToFlagEmoji } from "@cutticat/country-code-emoji"

/**
 * Maps a language tag to a flag emoji for its likely region.
 *
 * Uses `Intl.Locale.maximize()` to infer a region from the language subtag alone
 * (e.g. `en` → `US`, `ru` → `RU`). That mapping is ICU-specific and is **not**
 * a claim that the language belongs to that country — prefer tags with an explicit
 * region (`en-GB`, `pt-BR`) when the UI should show a specific flag.
 *
 * @param language - BCP 47 language tag.
 */
export function languageToFlagEmoji(language: string | undefined | null): string | undefined {
  if (language == null) return undefined

  const countryCode = languageToLikelyRegionCode(language)
  if (countryCode == null) return undefined

  return countryCodeToFlagEmoji(countryCode)
}

/**
 * Maps a BCP 47 language tag to a likely ISO 3166-1 alpha-2 region via `Intl.Locale#maximize`.
 *
 * Thin wrapper: no bundled-list validation — behavior follows ICU.
 * For language-only tags (`en`, `ru`), the region is **inferred** by ICU (e.g. `en` → `US`, `ru` → `RU`).
 *
 * @param language - BCP 47 language tag (e.g. `en`, `en-US`, `pt-BR`).
 * @returns Region code, or `undefined` when ICU rejects the tag or cannot infer a region.
 *
 * @example
 * languageToLikelyRegionCode("en-US") // "US"
 * languageToLikelyRegionCode("en") // "US" (ICU default)
 * languageToLikelyRegionCode("pt-BR") // "BR"
 */
export function languageToLikelyRegionCode(language: string): string | undefined {
  try {
    return new Intl.Locale(language).maximize().region
  } catch {
    return undefined
  }
}

/**
 * Maps an ISO 3166-1 alpha-2 region code to a likely main language subtag via `Intl.Locale#maximize`.
 *
 * Thin wrapper: no bundled-list validation — behavior follows ICU.
 *
 * @param code - Region code (e.g. `US`, `DE`; ICU accepts various casings).
 * @returns Language subtag, or `undefined` when ICU rejects the code or cannot infer a language.
 *
 * @example
 * countryCodeToMainLanguageCode("US") // "en"
 * countryCodeToMainLanguageCode("RU") // "ru"
 * countryCodeToMainLanguageCode("DE") // "de"
 */
export function countryCodeToMainLanguageCode(code: string): string | undefined {
  try {
    const locale = new Intl.Locale("und", { region: code })
    const language = locale.maximize().language
    return language || undefined
  } catch {
    return undefined
  }
}
