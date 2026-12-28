import assert from "node:assert/strict"
import { test } from "node:test"
import { isLanguageCode, type LanguageCode, normalizeLanguageCode } from "#/languages/index.ts"

test("normalizeLanguageCode normalizes known language codes", () => {
  assert.strictEqual(normalizeLanguageCode("EN"), "en")
  assert.strictEqual(normalizeLanguageCode(" Ru "), "ru")
})

test("normalizeLanguageCode rejects invalid or unknown codes", () => {
  assert.strictEqual(normalizeLanguageCode("eng"), undefined)
  assert.strictEqual(normalizeLanguageCode("zz"), undefined)
})

test("normalizeLanguageCode checks membership in default language codes", () => {
  assert.strictEqual(normalizeLanguageCode("en"), "en")
  assert.strictEqual(normalizeLanguageCode("zz"), undefined)
})

test("normalizeLanguageCode supports a custom codes list", () => {
  assert.strictEqual(normalizeLanguageCode("en", new Set(["en", "ru"])), "en")
  assert.strictEqual(normalizeLanguageCode("de", new Set(["en", "ru"])), undefined)
  assert.strictEqual(normalizeLanguageCode("EN", new Set(["en", "ru"])), "en")
})

test("normalizeLanguageCode skips membership check when codes is false", () => {
  assert.strictEqual(normalizeLanguageCode("zz"), undefined)
  assert.strictEqual(normalizeLanguageCode("zz", false), "zz")
  assert.strictEqual(normalizeLanguageCode("EN", false), "en")
})

test("isLanguageCode accepts listed codes exactly as listed", () => {
  assert.strictEqual(isLanguageCode("en"), true)
  assert.strictEqual(isLanguageCode("EN"), false)
  assert.strictEqual(isLanguageCode("zz"), false)
  assert.strictEqual(isLanguageCode(" en"), false)
})

test("isLanguageCode takes any value", () => {
  for (const value of [null, undefined, 1, {}, ["en"]]) {
    assert.strictEqual(isLanguageCode(value), false)
  }
})

test("normalizeLanguageCode types the result by the bundled list only without codes", () => {
  const listed: LanguageCode | undefined = normalizeLanguageCode("EN")
  // @ts-expect-error Any code may pass a custom set.
  const custom: LanguageCode | undefined = normalizeLanguageCode("EN", false)

  assert.strictEqual(listed, custom)
})
