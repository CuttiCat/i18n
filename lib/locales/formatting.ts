import { formatDisplayName } from "#/utils/index.ts"
import type { FormatNameOptions } from "#/types.ts"

/** Options for {@link formatScriptName}. */
export type FormatScriptNameOptions = FormatNameOptions

/**
 * Formats the localized name of a script via `Intl.DisplayNames`.
 *
 * Thin wrapper: behavior follows ICU. A well-formed code ICU does not know comes back as it is.
 *
 * @param script - ISO 15924 code, the script subtag of a locale (`Latn`, `Cyrl`).
 * @param options - Locale and style.
 * @returns The name, or `undefined` when ICU rejects the code or the locale.
 *
 * @example
 * ```typescript
 * formatScriptName("Cyrl") // "Cyrillic"
 * formatScriptName("Latn", { locale: "ru" }) // "латиница"
 * formatScriptName("cyrl") // "Cyrillic"
 * ```
 */
export function formatScriptName(
  script: string,
  options: Readonly<FormatScriptNameOptions> = {}
): string | undefined {
  return formatDisplayName("script", script, options)
}
