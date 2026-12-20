import { capitalize } from "@cutticat/text"
import { defaultLocale } from "#/constants.ts"
import type { FormatNameOptions } from "#/types.ts"

/** Options for {@link formatDisplayName}. */
export type FormatDisplayNameOptions = FormatNameOptions

/**
 * Formats the name of a code with `Intl.DisplayNames`: the call behind every `format*Name`
 * function, open for the types they do not cover, such as `calendar` and `dateTimeField`.
 *
 * No bundled-list validation: a well-formed code ICU does not know comes back as it is. The case of
 * the code follows ECMA-402, which V8 skips: `de` names Germany and `latn` the Latin script.
 *
 * @param type - What the code names: `language`, `region`, `script`, `currency`, `calendar`, or
 *   `dateTimeField`.
 * @param code - Code to name.
 * @param options - Locale and style of the name.
 * @returns The name, or `undefined` when ICU rejects the code or the locale.
 *
 * @example
 * ```typescript
 * formatDisplayName("calendar", "gregory") // "Gregorian Calendar"
 * formatDisplayName("dateTimeField", "month", { locale: "ru" }) // "месяц"
 * formatDisplayName("region", "!!") // undefined
 * ```
 */
export function formatDisplayName(
  type: Intl.DisplayNamesType,
  code: string,
  { locale = defaultLocale, style = "long" }: Readonly<FormatDisplayNameOptions> = {}
): string | undefined {
  try {
    return new Intl.DisplayNames([locale], { type, style }).of(toCanonicalCase(type, code))
  } catch {
    return undefined
  }

  // Helpers

  /** Cases a code the way ECMA-402 asks `Intl.DisplayNames` to: `DE`, `Latn`, `USD`. */
  function toCanonicalCase(type: Intl.DisplayNamesType, code: string): string {
    switch (type) {
      case "region":
      case "currency":
        return code.toUpperCase()

      case "script":
        return capitalize(code.toLowerCase())

      default:
        return code
    }
  }
}
