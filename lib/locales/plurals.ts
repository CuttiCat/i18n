import type { FullyUndefinable } from "@cutticat/types"

/** Options for {@link getPluralRules}. */
export type GetPluralRulesOptions = FullyUndefinable<{
  /** Rules for ordinal numbers, “1st” and “2nd”, instead of cardinal ones. Defaults to `false`. */
  ordinal: boolean
}>

/** Rules by type and locale. A new `Intl.PluralRules` costs about as much as 25 `select` calls. */
const pluralRulesCache = new Map<string, Intl.PluralRules>()

/** Bound of the cache, so that tags from user input cannot grow it without end. */
const maxCachedPluralRules = 100

/**
 * CLDR plural rules of a locale, created once and shared. The cache keeps 100 rules and drops the
 * oldest first.
 *
 * `Intl` falls back to the rules of the runtime locale for a tag it does not know, such as
 * Payload's `rs`: map such codes to BCP 47 tags first.
 *
 * @param locale - BCP 47 locale tag.
 * @param options - Cardinal or ordinal rules.
 * @returns The rules: `select(3)` and `resolvedOptions().pluralCategories`.
 * @throws {RangeError} When the tag is not well-formed.
 *
 * @example
 * ```typescript
 * getPluralRules("ru").select(3) // "few"
 * getPluralRules("ru").resolvedOptions().pluralCategories // ["one", "few", "many", "other"]
 * getPluralRules("en", { ordinal: true }).select(2) // "two"
 * ```
 */
export function getPluralRules(
  locale: string,
  { ordinal = false }: Readonly<GetPluralRulesOptions> = {}
): Intl.PluralRules {
  const type = ordinal ? "ordinal" : "cardinal"
  const cacheKey = `${type}:${locale}`
  let rules = pluralRulesCache.get(cacheKey)

  if (rules == null) {
    rules = new Intl.PluralRules(locale, { type })

    if (pluralRulesCache.size >= maxCachedPluralRules) {
      pluralRulesCache.delete(pluralRulesCache.keys().next().value!)
    }

    pluralRulesCache.set(cacheKey, rules)
  }

  return rules
}
