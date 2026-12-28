import { formatPropertyPath, getPropertyPaths } from "@cutticat/properties"
import type { DeepReadonly, FullyUndefinable } from "@cutticat/types"
import { getPluralRules } from "#/locales/index.ts"
import { type PluralKey, parsePluralKey } from "./plural-keys.ts"
import type { MessageTree } from "./trees.ts"

/** A key that a locale lacks or should not have, compared with the source locale. */
export type MessageKeyProblem = {
  /** Whether the key is missing or extra. */
  kind: "missing" | "extra"
  /** Locale with the problem. */
  locale: string
  /** Keys leading to the message. */
  path: string[]
}

/** Options for {@link findMessageKeyProblems}. */
export type FindMessageKeyProblemsOptions = {
  /** Locale the others are compared with; must be one of the compared ones. */
  sourceLocale: string
} & FullyUndefinable<{
  /**
   * Treat keys with plural suffixes, `items_one` and `items_few`, as plural forms of one message.
   * Every locale then needs the forms of its own CLDR rules; `zero` is optional, as i18next uses
   * it for 0 in any language. The suffixes are reserved for numbers: a key such as `gender_other`
   * counts as a plural form too. Defaults to `false`.
   */
  pluralSuffixes: boolean
}>

/**
 * Compares the keys of every locale with those of the source locale.
 *
 * With `pluralSuffixes` the source locale is checked too: its plural messages need its own forms.
 *
 * @param treesByLocale - Messages of every locale, the source one included.
 * @param options - Source locale and how to treat plural suffixes.
 * @returns The problems locale by locale: missing keys in the order of the source, then extra keys
 *   in the order of the locale.
 * @throws {RangeError} When the source locale is not in the map, or when a locale needs plural
 *   forms and `Intl.PluralRules` has no rules for it, such as Payload's `rs`.
 *
 * @example
 * ```typescript
 * findMessageKeyProblems(
 *   new Map([
 *     ["en", { items_one: "item", items_other: "items" }],
 *     ["ru", { items_one: "товар", items_few: "товара", items_other: "товара" }],
 *   ]),
 *   { sourceLocale: "en", pluralSuffixes: true }
 * )
 * // [{ kind: "missing", locale: "ru", path: ["items_many"] }]
 * ```
 */
export function findMessageKeyProblems(
  treesByLocale: ReadonlyMap<string, DeepReadonly<MessageTree>>,
  { sourceLocale, pluralSuffixes = false }: Readonly<FindMessageKeyProblemsOptions>
): MessageKeyProblem[] {
  // Source

  const sourceTree = treesByLocale.get(sourceLocale)
  if (sourceTree == null) {
    throw new RangeError(
      `sourceLocale must be one of the compared locales, got ${JSON.stringify(sourceLocale)}`
    )
  }

  const sourcePaths = listPaths(sourceTree)

  // Compare

  return Array.from(treesByLocale).flatMap(([locale, tree]) => {
    const expected = indexPaths(sourcePaths.flatMap(path => toLocaleForms(path, locale)))
    const actual = indexPaths(listPaths(tree))

    const missing = [...expected].filter(([id]) => !actual.has(id))
    const extra = [...actual].filter(([id, path]) => !expected.has(id) && !isOptionalZero(path))

    return [
      ...missing.map(([, path]) => ({ kind: "missing" as const, locale, path })),
      ...extra.map(([, path]) => ({ kind: "extra" as const, locale, path })),
    ]

    // Helpers

    /** `items_zero` is optional next to `items_other`, the form every language has. */
    function isOptionalZero(path: readonly string[]): boolean {
      const pluralKey = pluralSuffixes ? parsePluralKey(path.at(-1)!) : undefined
      if (pluralKey?.category !== "zero") return false

      return expected.has(
        formatPropertyPath([...path.slice(0, -1), formatPluralKey(pluralKey, "other")])
      )
    }
  })

  // Helpers

  /** The paths a locale needs for a path of the source: every plural form, or the path itself. */
  function toLocaleForms(path: string[], locale: string): string[][] {
    const pluralKey = pluralSuffixes ? parsePluralKey(path.at(-1)!) : undefined
    if (pluralKey == null) return [path]

    if (Intl.PluralRules.supportedLocalesOf(locale).length === 0) {
      throw new RangeError(
        `locale must have plural rules in Intl, got ${JSON.stringify(locale)}; map it to BCP 47`
      )
    }

    return getPluralRules(locale, { ordinal: pluralKey.ordinal })
      .resolvedOptions()
      .pluralCategories.map(category => [
        ...path.slice(0, -1),
        formatPluralKey(pluralKey, category),
      ])
  }

  function listPaths(tree: DeepReadonly<MessageTree>): string[][] {
    return getPropertyPaths(tree) as string[][]
  }

  /** Paths by their text: equal paths, such as the forms of one message, become one entry. */
  function indexPaths(paths: readonly string[][]): Map<string, string[]> {
    return new Map(paths.map(path => [formatPropertyPath(path), path]))
  }

  function formatPluralKey({ base, ordinal }: PluralKey, category: Intl.LDMLPluralRule): string {
    return `${base}_${ordinal ? "ordinal_" : ""}${category}`
  }
}
