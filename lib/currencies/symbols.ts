import type { FullyUndefinable } from "@cutticat/types"
import { defaultLocale } from "#/constants.ts"

/** Options for {@link getCurrencySymbol}. */
export type GetCurrencySymbolOptions = FullyUndefinable<{
  /** Locale of the symbol, a BCP 47 tag or `Intl.Locale`. Defaults to `en`. */
  locale: string | Intl.Locale
}>

/**
 * Returns the narrow symbol of a currency in a locale, for currency pickers and input labels.
 *
 * Several currencies share a narrow symbol: `$` is both `USD` and `CAD`. To show an amount use
 * `formatMoney`, which puts the symbol where the locale wants it.
 *
 * @param code - ISO 4217 code (`USD`, `EUR`), in any case.
 * @param options - Locale of the symbol.
 * @returns The symbol; `undefined` when ICU has only the code, as for `CHF`, or rejects the code or
 *   the locale.
 *
 * @example
 * ```typescript
 * getCurrencySymbol("USD") // "$"
 * getCurrencySymbol("GEL", { locale: "ru" }) // "ლ"
 * getCurrencySymbol("CHF") // undefined
 * ```
 */
export function getCurrencySymbol(
  code: string,
  { locale = defaultLocale }: Readonly<GetCurrencySymbolOptions> = {}
): string | undefined {
  try {
    const symbol = new Intl.NumberFormat(locale, {
      style: "currency",
      currency: code,
      currencyDisplay: "narrowSymbol",
    })
      .formatToParts(0)
      .find(part => part.type === "currency")?.value

    return symbol !== code.toUpperCase() ? symbol : undefined
  } catch {
    return undefined
  }
}
