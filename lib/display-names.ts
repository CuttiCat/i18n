import type { FullyUndefinable } from "@cutticat/types"

/** Default options for {@link getCurrencyDisplayName}, {@link getLanguageDisplayName}, {@link getRegionDisplayName}, and {@link getScriptDisplayName}. */
export const defaultGetDisplayNameOptions: {
  readonly locale: "en"
  readonly style: "long"
} = {
  locale: "en",
  style: "long",
} as const satisfies GetDisplayNameOptions

/** Options for `Intl.DisplayNames` wrappers in this module. */
export type GetDisplayNameOptions = FullyUndefinable<{
  /** Locale used for formatting (BCP 47 tag or `Intl.Locale`). */
  locale: string | Intl.Locale
  /** ICU display style (`long`, `short`, or `narrow`). */
  style: "long" | "short" | "narrow"
}>

/**
 * Returns a localized currency display name via `Intl.DisplayNames`.
 *
 * Thin wrapper: no bundled-list validation — behavior follows ICU for the
 * given ISO 4217 code.
 *
 * Malformed codes that ICU rejects return `undefined`.
 *
 * @param code - Currency code (e.g. `USD`, `EUR`).
 * @param options - Formatting locale and ICU style (defaults to {@link defaultGetDisplayNameOptions}).
 * @returns Localized name from ICU, or `undefined` when ICU rejects the code.
 *
 * @example
 * getCurrencyDisplayName("USD") // "US Dollar"
 * getCurrencyDisplayName("EUR", { locale: "de" }) // "Euro"
 * getCurrencyDisplayName("USD", { style: "short" }) // depends on ICU
 */
export function getCurrencyDisplayName(
  code: string,
  {
    locale = defaultGetDisplayNameOptions.locale,
    style = defaultGetDisplayNameOptions.style,
  }: Readonly<GetDisplayNameOptions> = {}
): string | undefined {
  try {
    return new Intl.DisplayNames([locale], { type: "currency", style }).of(code) ?? undefined
  } catch {
    return undefined
  }
}

/**
 * Returns a localized language display name via `Intl.DisplayNames`.
 *
 * Thin wrapper: no bundled-list validation — behavior follows ICU for the
 * given BCP 47 language subtag or tag (e.g. `en`, `en-US` when ICU accepts it).
 *
 * Malformed codes that ICU rejects return `undefined`.
 *
 * @param language - BCP 47 language subtag or tag.
 * @param options - Formatting locale and ICU style (defaults to {@link defaultGetDisplayNameOptions}).
 * @returns Localized name from ICU, or `undefined` when ICU rejects the code.
 *
 * @example
 * getLanguageDisplayName("en") // "English"
 * getLanguageDisplayName("ru", { locale: "en" }) // "Russian"
 * getLanguageDisplayName("ru", { locale: "ru" }) // "русский"
 */
export function getLanguageDisplayName(
  language: string,
  {
    locale = defaultGetDisplayNameOptions.locale,
    style = defaultGetDisplayNameOptions.style,
  }: Readonly<GetDisplayNameOptions> = {}
): string | undefined {
  try {
    return new Intl.DisplayNames([locale], { type: "language", style }).of(language) ?? undefined
  } catch {
    return undefined
  }
}

/**
 * Returns a localized region (country) display name via `Intl.DisplayNames`.
 *
 * Thin wrapper: no bundled-list validation — behavior follows ICU for the
 * given ISO 3166-1 alpha-2 region code.
 *
 * Malformed codes that ICU rejects return `undefined`.
 *
 * @param code - Region code (e.g. `US`, `DE`).
 * @param options - Formatting locale and ICU style (defaults to {@link defaultGetDisplayNameOptions}).
 * @returns Localized name from ICU, or `undefined` when ICU rejects the code.
 *
 * @example
 * getRegionDisplayName("DE") // "Germany"
 * getRegionDisplayName("US", { locale: "ru" }) // localized country name in Russian
 */
export function getRegionDisplayName(
  code: string,
  {
    locale = defaultGetDisplayNameOptions.locale,
    style = defaultGetDisplayNameOptions.style,
  }: Readonly<GetDisplayNameOptions> = {}
): string | undefined {
  try {
    return new Intl.DisplayNames([locale], { type: "region", style }).of(code) ?? undefined
  } catch {
    return undefined
  }
}

/**
 * Returns a localized script display name via `Intl.DisplayNames`.
 *
 * Thin wrapper: behavior follows ICU for the given ISO 15924 script code.
 *
 * Malformed codes that ICU rejects return `undefined`.
 *
 * @param script - Script code (e.g. `Latn`, `Cyrl`).
 * @param options - Formatting locale and ICU style (defaults to {@link defaultGetDisplayNameOptions}).
 * @returns Localized name from ICU, or `undefined` when ICU rejects the code.
 *
 * @example
 * getScriptDisplayName("Cyrl") // "Cyrillic"
 * getScriptDisplayName("Latn", { locale: "ru" }) // localized script name in Russian
 */
export function getScriptDisplayName(
  script: string,
  {
    locale = defaultGetDisplayNameOptions.locale,
    style = defaultGetDisplayNameOptions.style,
  }: Readonly<GetDisplayNameOptions> = {}
): string | undefined {
  try {
    return new Intl.DisplayNames([locale], { type: "script", style }).of(script) ?? undefined
  } catch {
    return undefined
  }
}
