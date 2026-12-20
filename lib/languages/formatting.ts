import { capitalize } from "@cutticat/text"
import type { FullyUndefinable } from "@cutticat/types"
import { formatDisplayName } from "#/utils/index.ts"
import { defaultLocale } from "#/constants.ts"
import type { FormatNameOptions } from "#/types.ts"
import { languageToFlagEmoji } from "./flags.ts"

/** Options for {@link formatLanguageName}. */
export type FormatLanguageNameOptions = FormatNameOptions &
  FullyUndefinable<{
    /**
     * Put the flag of the likely country before the name: `🇷🇺 русский`. Defaults to `false`.
     * The flag is an ICU guess, see {@link languageToFlagEmoji}.
     */
    withFlag: boolean
    /**
     * Start with a capital letter, for a menu or a list: `Русский`. `Intl` gives names the way
     * they look inside a sentence, and many languages write them in lowercase there. Defaults to
     * `false`.
     */
    capitalize: boolean
  }>

/**
 * Formats the localized name of a language via `Intl.DisplayNames`.
 *
 * Thin wrapper: no bundled-list validation, behavior follows ICU. A well-formed code ICU does not
 * know comes back as it is.
 *
 * @param language - BCP 47 language tag (`ru`, `en-US`).
 * @param options - Locale, style, the flag, and the capital letter.
 * @returns The name, with the flag when asked and known; `undefined` when ICU rejects the tag or
 *   the locale.
 *
 * @example
 * ```typescript
 * formatLanguageName("ru") // "Russian"
 * formatLanguageName("ru", { locale: "ru", capitalize: true }) // "Русский"
 * formatLanguageName("en-US", { withFlag: true }) // "🇺🇸 American English"
 * ```
 */
export function formatLanguageName(
  language: string,
  {
    withFlag = false,
    capitalize: capitalized = false,
    locale = defaultLocale,
    ...nameOptions
  }: Readonly<FormatLanguageNameOptions> = {}
): string | undefined {
  const displayName = formatDisplayName("language", language, { ...nameOptions, locale })
  if (displayName == null) return undefined

  const name = capitalized ? capitalize(displayName, { locale }) : displayName
  const flag = withFlag ? languageToFlagEmoji(language) : undefined

  return flag != null ? `${flag} ${name}` : name
}
