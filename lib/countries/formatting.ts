import { countryCodeToFlagEmoji } from "@cutticat/country-code-emoji"
import type { FullyUndefinable } from "@cutticat/types"
import { formatDisplayName } from "#/utils/index.ts"
import type { FormatNameOptions } from "#/types.ts"

/** Options for {@link formatCountryName}. */
export type FormatCountryNameOptions = FormatNameOptions &
  FullyUndefinable<{
    /** Put the flag before the name: `🇩🇪 Germany`. Defaults to `false`. */
    withFlag: boolean
  }>

/**
 * Formats the localized name of a country via `Intl.DisplayNames`.
 *
 * Thin wrapper: no bundled-list validation, behavior follows ICU. A well-formed code ICU does not
 * know comes back as it is.
 *
 * @param code - ISO 3166-1 alpha-2 code (`DE`, `US`).
 * @param options - Locale, style, and whether to add the flag.
 * @returns The name, with the flag when asked and known; `undefined` when ICU rejects the code or
 *   the locale.
 *
 * @example
 * ```typescript
 * formatCountryName("DE") // "Germany"
 * formatCountryName("DE", { locale: "ru", withFlag: true }) // "🇩🇪 Германия"
 * ```
 */
export function formatCountryName(
  code: string,
  { withFlag = false, ...nameOptions }: Readonly<FormatCountryNameOptions> = {}
): string | undefined {
  const name = formatDisplayName("region", code, nameOptions)
  if (name == null) return undefined

  const flag = withFlag ? countryCodeToFlagEmoji(code) : undefined
  return flag != null ? `${flag} ${name}` : name
}
