import type { FullyUndefinable } from "@cutticat/types"

/** Options shared by the `format*Name` functions. */
export type FormatNameOptions = FullyUndefinable<{
  /**
   * Locale of the name, a BCP 47 tag or `Intl.Locale`. Defaults to `en`. A well-formed tag ICU has
   * no data on falls back to the runtime locale.
   */
  locale: string | Intl.Locale
  /** Length of the name: `long`, `short`, or `narrow`. Defaults to `long`. */
  style: "long" | "short" | "narrow"
}>
