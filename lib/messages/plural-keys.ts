/** A message key with a plural suffix, the way i18next keeps plural forms: `items_few`. */
export type PluralKey = {
  /** The key without the suffix: `items`. */
  base: string
  /** CLDR plural category from the suffix: `few`. */
  category: Intl.LDMLPluralRule
  /** Whether the form is ordinal, `place_ordinal_two` for “2nd”, rather than cardinal. */
  ordinal: boolean
}

/** Matches `items_few` and `place_ordinal_two`; the base is as short as possible. */
const pluralKeyPattern = /^(.+?)_(ordinal_)?(zero|one|two|few|many|other)$/

/**
 * Splits a message key into its base and plural suffix.
 *
 * @param key - One key of a message tree, not a path.
 * @returns The parts, or `undefined` for a key without a plural suffix.
 *
 * @example
 * ```typescript
 * parsePluralKey("items_few") // { base: "items", category: "few", ordinal: false }
 * parsePluralKey("place_ordinal_two") // { base: "place", category: "two", ordinal: true }
 * parsePluralKey("user_name") // undefined: "name" is not a plural category
 * ```
 */
export function parsePluralKey(key: string): PluralKey | undefined {
  const match = pluralKeyPattern.exec(key)
  if (match == null) return undefined

  const [, base, ordinal, category] = match
  return { base: base!, category: category as Intl.LDMLPluralRule, ordinal: ordinal != null }
}

/**
 * Message key without its plural suffix: the type counterpart of {@link parsePluralKey}.
 *
 * @typeParam Key - Message key, with or without a suffix.
 *
 * @example
 * ```typescript
 * StripPluralSuffix<"items_few"> // "items"
 * StripPluralSuffix<"place_ordinal_two"> // "place"
 * StripPluralSuffix<"title"> // "title"
 * ```
 */
export type StripPluralSuffix<Key extends string> =
  Key extends `${infer Base}_ordinal_${Intl.LDMLPluralRule}`
    ? Base extends ""
      ? StripCardinalSuffix<Key>
      : Base
    : StripCardinalSuffix<Key>

/** {@link StripPluralSuffix} for a cardinal suffix; an empty base is not a plural key. */
type StripCardinalSuffix<Key extends string> = Key extends `${infer Base}_${Intl.LDMLPluralRule}`
  ? Base extends ""
    ? Key
    : Base
  : Key
