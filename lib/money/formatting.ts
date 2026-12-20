import type { FullyUndefinable } from "@cutticat/types"
import { normalizeCurrencyCode } from "#/currencies/index.ts"
import { isWellFormedLocaleTag } from "#/locales/index.ts"
import { defaultLocale } from "#/constants.ts"

/**
 * Options for {@link formatMoney}: the locale and how to show the currency, plus any
 * `Intl.NumberFormatOptions` but those the currency style fixes.
 */
export type FormatMoneyOptions = FullyUndefinable<{
  /** Locale of the amount, a BCP 47 tag or `Intl.Locale`. Defaults to `en`. */
  locale: string | Intl.Locale
  /**
   * How to show the currency: `symbol` (`CA$`), `narrowSymbol` (`$`), `code` (`CAD`), or `name`
   * (`Canadian dollars`). Defaults to `symbol`.
   */
  display: "symbol" | "narrowSymbol" | "code" | "name"
}> &
  Omit<Intl.NumberFormatOptions, "style" | "currency" | "currencyDisplay" | "unit" | "unitDisplay">

/**
 * Formats an amount of money with `Intl.NumberFormat` in the currency style.
 *
 * A string amount keeps every digit, so pass a decimal type through its `toString()`. A negative
 * amount that rounds to zero has no minus: `signDisplay` defaults to `negative`.
 *
 * A well-formed currency code ICU does not know, such as `BTC`, is shown as it is and with two
 * fraction digits, so a small amount turns into `BTC 0.00`: set `maximumFractionDigits` for it.
 *
 * @param amount - The amount, in whole units of the currency: `12.5` is twelve and a half dollars.
 *   A string is read the way `Number` reads it, but an empty one is not zero.
 * @param currency - ISO 4217 code (`USD`, `EUR`), in any case.
 * @param options - Locale, currency display, and other `Intl.NumberFormat` options.
 * @returns The formatted amount; `undefined` when the amount is not a finite number, the code is not
 *   three letters, or ICU rejects the locale.
 * @throws {RangeError} When `Intl.NumberFormat` rejects the other options, such as
 *   `minimumFractionDigits` above `maximumFractionDigits`.
 *
 * @example
 * ```typescript
 * formatMoney(1234.5, "USD") // "$1,234.50"
 * formatMoney(1234.5, "RUB", { locale: "ru" }) // "1 234,50 ₽"
 * formatMoney(2, "RUB", { locale: "ru", display: "name", maximumFractionDigits: 0 })
 * // "2 российских рубля"
 * formatMoney(15000, "AMD", { display: "narrowSymbol", trailingZeroDisplay: "stripIfInteger" })
 * // "֏15,000"
 * formatMoney("12345678901234567.89", "USD") // "$12,345,678,901,234,567.89"
 * formatMoney("", "USD") // undefined
 * ```
 */
export function formatMoney(
  amount: number | bigint | string,
  currency: string,
  {
    locale = defaultLocale,
    display = "symbol",
    signDisplay = "negative",
    ...numberOptions
  }: Readonly<FormatMoneyOptions> = {}
): string | undefined {
  // Number and Intl read a blank string as zero
  if (typeof amount === "string" && amount.trim() === "") return undefined
  // A bigint is always finite, though a large one turns into Infinity as a number
  if (typeof amount !== "bigint" && !Number.isFinite(Number(amount))) return undefined

  const currencyCode = normalizeCurrencyCode(currency, false)
  if (currencyCode == null) return undefined

  if (typeof locale === "string" && !isWellFormedLocaleTag(locale)) return undefined

  return new Intl.NumberFormat(locale, {
    ...numberOptions,
    signDisplay,
    style: "currency",
    currency: currencyCode,
    currencyDisplay: display,
  }).format(amount as Intl.StringNumericLiteral)
}
