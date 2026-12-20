import type { FullyUndefinable } from "@cutticat/types"
import { formatDisplayName } from "#/utils/index.ts"
import { defaultLocale } from "#/constants.ts"
import type { FormatNameOptions } from "#/types.ts"
import { getCurrencySymbol } from "./symbols.ts"

/** Options for {@link formatCurrencyName}. */
export type FormatCurrencyNameOptions = FormatNameOptions &
  FullyUndefinable<{
    /**
     * Put the symbol from {@link getCurrencySymbol} before the name: `$ (US Dollar)`. Defaults to
     * `false`.
     */
    withSymbol: boolean
  }>

/**
 * Formats the localized name of a currency via `Intl.DisplayNames`. It names the currency and does
 * not format amounts: use `formatMoney` for `$1,234.00`.
 *
 * Thin wrapper: no bundled-list validation, behavior follows ICU. A well-formed code ICU does not
 * know comes back as it is.
 *
 * @param code - ISO 4217 code (`USD`, `EUR`).
 * @param options - Locale, style, and whether to add the symbol.
 * @returns The name, with the symbol when asked and known; `undefined` when ICU rejects the code or
 *   the locale.
 *
 * @example
 * ```typescript
 * formatCurrencyName("USD") // "US Dollar"
 * formatCurrencyName("USD", { withSymbol: true }) // "$ (US Dollar)"
 * formatCurrencyName("EUR", { locale: "de", withSymbol: true }) // "€ (Euro)"
 * ```
 */
export function formatCurrencyName(
  code: string,
  {
    withSymbol = false,
    locale = defaultLocale,
    ...nameOptions
  }: Readonly<FormatCurrencyNameOptions> = {}
): string | undefined {
  const name = formatDisplayName("currency", code, { ...nameOptions, locale })
  if (name == null) return undefined

  const symbol = withSymbol ? getCurrencySymbol(code, { locale }) : undefined
  return symbol != null ? `${symbol} (${name})` : name
}
