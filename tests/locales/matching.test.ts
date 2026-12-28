import assert from "node:assert/strict"
import { test } from "node:test"
import { getClosestLocale } from "#/locales/index.ts"

const supportedLocales = ["en", "ru"] as const
const supportedRegionalLocales = ["en-US", "ru"] as const

test("getClosestLocale resolves supported locale tags", () => {
  assert.strictEqual(getClosestLocale("EN", supportedLocales), "en")
  assert.strictEqual(getClosestLocale("RU", supportedLocales), "ru")
  assert.strictEqual(getClosestLocale("en-US", supportedLocales), "en")
  assert.strictEqual(getClosestLocale("de", supportedLocales), undefined)
  assert.strictEqual(getClosestLocale("", supportedLocales), undefined)
  assert.strictEqual(getClosestLocale("   ", supportedLocales), undefined)
})

test("getClosestLocale matches regional locales when listed", () => {
  assert.strictEqual(getClosestLocale("EN-US", supportedRegionalLocales), "en-US")
})

test("getClosestLocale never returns the country of the tag", () => {
  assert.strictEqual(getClosestLocale("en-US", ["US", "ru"]), undefined)
})

test("getClosestLocale tries the language with its script before the bare language", () => {
  assert.strictEqual(getClosestLocale("zh-TW", ["zh-Hans", "zh-Hant", "zh"]), "zh-Hant")
  assert.strictEqual(getClosestLocale("zh-Hant-TW", ["zh-Hant", "zh"]), "zh-Hant")
  assert.strictEqual(getClosestLocale("sr-Latn-RS", ["sr-Latn", "sr"]), "sr-Latn")
  assert.strictEqual(getClosestLocale("sr", ["sr-Latn", "sr-Cyrl"]), "sr-Cyrl")
})

test("getClosestLocale drops subtags from the end", () => {
  assert.strictEqual(getClosestLocale("de-CH-1996", ["de-CH-1996", "de"]), "de-CH-1996")
  assert.strictEqual(getClosestLocale("de-CH-1996", ["de-CH", "de"]), "de-CH")
  assert.strictEqual(getClosestLocale("en-US-u-ca-gregory", ["en-US"]), "en-US")
})

test("getClosestLocale matches a deprecated code only as it is", () => {
  assert.strictEqual(getClosestLocale("iw", ["iw", "en"]), "iw")
  assert.strictEqual(getClosestLocale("iw", ["he", "en"]), "he")
  assert.strictEqual(getClosestLocale("sh", ["sr-Latn", "sr"]), "sr-Latn")
})
