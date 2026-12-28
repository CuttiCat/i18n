import assert from "node:assert/strict"
import { test } from "node:test"
import { type CountryCode, isCountryCode, normalizeCountryCode } from "#/countries/index.ts"

test("normalizeCountryCode normalizes known country codes", () => {
  assert.strictEqual(normalizeCountryCode("us"), "US")
  assert.strictEqual(normalizeCountryCode(" Ru "), "RU")
})

test("normalizeCountryCode rejects invalid or unknown codes", () => {
  assert.strictEqual(normalizeCountryCode(""), undefined)
  assert.strictEqual(normalizeCountryCode("USA"), undefined)
  assert.strictEqual(normalizeCountryCode("1A"), undefined)
  assert.strictEqual(normalizeCountryCode("ZZ"), undefined)
})

test("normalizeCountryCode checks membership in default country codes", () => {
  assert.strictEqual(normalizeCountryCode("us"), "US")
  assert.strictEqual(normalizeCountryCode("ZZ"), undefined)
})

test("normalizeCountryCode supports a custom codes list", () => {
  assert.strictEqual(normalizeCountryCode("en", new Set(["en", "ru"])), undefined)
  assert.strictEqual(normalizeCountryCode("US", new Set(["US", "DE"])), "US")
  assert.strictEqual(normalizeCountryCode("US", new Set([])), undefined)
  assert.strictEqual(normalizeCountryCode("us", new Set(["US", "DE"])), "US")
})

test("normalizeCountryCode skips membership check when codes is false", () => {
  assert.strictEqual(normalizeCountryCode("ZZ"), undefined)
  assert.strictEqual(normalizeCountryCode("ZZ", false), "ZZ")
  assert.strictEqual(normalizeCountryCode("us", false), "US")
})

test("isCountryCode accepts listed codes exactly as listed", () => {
  assert.strictEqual(isCountryCode("US"), true)
  assert.strictEqual(isCountryCode("us"), false)
  assert.strictEqual(isCountryCode("ZZ"), false)
  assert.strictEqual(isCountryCode(" US"), false)
})

test("isCountryCode takes any value", () => {
  for (const value of [null, undefined, 1, {}, ["US"]]) {
    assert.strictEqual(isCountryCode(value), false)
  }
})

test("normalizeCountryCode types the result by the bundled list only without codes", () => {
  const listed: CountryCode | undefined = normalizeCountryCode("us")
  // @ts-expect-error Any code may pass a custom set.
  const custom: CountryCode | undefined = normalizeCountryCode("us", false)

  assert.strictEqual(listed, custom)
})
