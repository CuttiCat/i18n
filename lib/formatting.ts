import getSymbolFromCurrency from "currency-symbol-map"
import {
  defaultGetDisplayNameOptions,
  getCurrencyDisplayName,
  type GetDisplayNameOptions,
} from "./display-names.js"
import { normalizeCurrencyCode } from "./normalization.js"

/**
 * Formats a currency code with its symbol and localized display name.
 *
 * @param code - Currency code (ISO 4217).
 * @param options - Formatting locale and ICU style (defaults to {@link defaultGetDisplayNameOptions}).
 * @returns Formatted string such as `$ (US Dollar)` when a symbol is known.
 */
export function formatCurrencyWithSymbol(
  code: string,
  {
    locale = defaultGetDisplayNameOptions.locale,
    style = defaultGetDisplayNameOptions.style,
  }: Readonly<GetDisplayNameOptions> = {}
): string | undefined {
  const normalized = normalizeCurrencyCode(code)
  if (normalized == null) return undefined

  const displayName = getCurrencyDisplayName(normalized, { locale, style })
  if (displayName == null) return undefined

  const symbol = getSymbolFromCurrency(normalized)
  return symbol != null ? `${symbol} (${displayName})` : displayName
}
