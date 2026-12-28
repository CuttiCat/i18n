import assert from "node:assert/strict"
import { test } from "node:test"
import type { AssertEqual } from "@cutticat/types"
import { parsePluralKey, type StripPluralSuffix } from "#/messages/index.ts"

export type StripPluralSuffixCases = [
  AssertEqual<StripPluralSuffix<"items_few">, "items">,
  AssertEqual<StripPluralSuffix<"ram_usage_other">, "ram_usage">,
  AssertEqual<StripPluralSuffix<"place_ordinal_two">, "place">,
  AssertEqual<StripPluralSuffix<"user_name">, "user_name">,
  AssertEqual<StripPluralSuffix<"title">, "title">,
  AssertEqual<StripPluralSuffix<"_one">, "_one">,
  AssertEqual<StripPluralSuffix<"_ordinal_one">, "_ordinal">,
]

test("parsePluralKey splits cardinal and ordinal keys", () => {
  assert.deepStrictEqual(parsePluralKey("items_few"), {
    base: "items",
    category: "few",
    ordinal: false,
  })
  assert.deepStrictEqual(parsePluralKey("ram_usage_other"), {
    base: "ram_usage",
    category: "other",
    ordinal: false,
  })
  assert.deepStrictEqual(parsePluralKey("place_ordinal_two"), {
    base: "place",
    category: "two",
    ordinal: true,
  })
})

test("parsePluralKey returns undefined for keys without a plural suffix", () => {
  for (const key of ["items", "user_name", "someone", "_one", "items_one.title", "items_One"]) {
    assert.strictEqual(parsePluralKey(key), undefined, key)
  }
})
