import assert from "node:assert/strict"
import { test } from "node:test"
import {
  isWellFormedLocaleTag,
  maximizeLocale,
  minimizeLocale,
  normalizeLocaleTag,
  parseLocaleTag,
} from "#/locales/index.ts"

test("parseLocaleTag parses valid locale tags", () => {
  assert.deepStrictEqual(parseLocaleTag("en-US"), { language: "en", region: "US" })
  assert.deepStrictEqual(parseLocaleTag("zh-Hans-CN"), {
    language: "zh",
    script: "Hans",
    region: "CN",
  })
})

test("parseLocaleTag parses language-only tags without optional fields", () => {
  const parsed = parseLocaleTag("en")
  assert.deepStrictEqual(parsed, { language: "en" })
  assert.deepStrictEqual(Object.keys(parsed ?? {}), ["language"])
})

test("parseLocaleTag parses script without region", () => {
  const parsed = parseLocaleTag("zh-Hans")
  assert.deepStrictEqual(parsed, { language: "zh", script: "Hans" })
  assert.deepStrictEqual(Object.keys(parsed ?? {}).sort(), ["language", "script"])
})

test("parseLocaleTag omits absent optional fields", () => {
  const parsed = parseLocaleTag("en-US")
  assert.deepStrictEqual(Object.keys(parsed ?? {}).sort(), ["language", "region"])
})

test("parseLocaleTag ignores unicode extension subtags", () => {
  const parsed = parseLocaleTag("en-u-ca-gregory")
  assert.deepStrictEqual(parsed, { language: "en" })
  assert.deepStrictEqual(Object.keys(parsed ?? {}), ["language"])
})

test("parseLocaleTag returns undefined for invalid input", () => {
  assert.strictEqual(parseLocaleTag(""), undefined)
  assert.strictEqual(parseLocaleTag("   "), undefined)
  assert.strictEqual(parseLocaleTag("  ru-RU  "), undefined)
  assert.strictEqual(parseLocaleTag("not-a-locale!!!"), undefined)
})

test("maximizeLocale adds likely script and region", () => {
  assert.strictEqual(maximizeLocale("hy"), "hy-Armn-AM")
  assert.strictEqual(maximizeLocale("EN"), "en-Latn-US")
  assert.strictEqual(maximizeLocale("pt"), "pt-Latn-BR")
  assert.strictEqual(maximizeLocale("zh-Hant"), "zh-Hant-TW")
})

test("maximizeLocale drops script or region after expansion", () => {
  assert.strictEqual(maximizeLocale("hy", { noScript: true }), "hy-AM")
  assert.strictEqual(maximizeLocale("en-GB", { noScript: true }), "en-GB")
  assert.strictEqual(maximizeLocale("zh", { noRegion: true }), "zh-Hans")
  assert.strictEqual(maximizeLocale("hy", { noScript: true, noRegion: true }), "hy")
  assert.strictEqual(maximizeLocale("zh-Hant", { noScript: true }), "zh-TW")
})

test("maximizeLocale joins subtags with a custom separator", () => {
  assert.strictEqual(maximizeLocale("hy", { noScript: true, separator: "_" }), "hy_AM")
  assert.strictEqual(maximizeLocale("en", { separator: "_" }), "en_Latn_US")
})

test("maximizeLocale keeps extension suffixes", () => {
  assert.strictEqual(
    maximizeLocale("en-US-u-ca-gregory", { noScript: true, separator: "_" }),
    "en_US-u-ca-gregory"
  )
  assert.strictEqual(maximizeLocale("en-x-foo", { noScript: true, separator: "_" }), "en_US-x-foo")
})

test("maximizeLocale rejects invalid tags, surrounding spaces included", () => {
  assert.strictEqual(maximizeLocale(""), undefined)
  assert.strictEqual(maximizeLocale("  hy  "), undefined)
  assert.strictEqual(maximizeLocale("not-a-locale!!!"), undefined)
})

test("minimizeLocale removes the subtags that maximizeLocale adds", () => {
  assert.strictEqual(minimizeLocale("hy-Armn-AM"), "hy")
  assert.strictEqual(minimizeLocale("en-Latn-GB"), "en-GB")
  assert.strictEqual(minimizeLocale("zh-Hant-TW"), "zh-TW")
  assert.strictEqual(minimizeLocale(maximizeLocale("ru")!), "ru")
  assert.strictEqual(minimizeLocale("not-a-locale!!!"), undefined)
})

test("normalizeLocaleTag canonicalizes locale tags", () => {
  assert.strictEqual(normalizeLocaleTag("EN-us"), "en-US")
  assert.strictEqual(normalizeLocaleTag("  ru-RU  "), "ru-RU")
  assert.strictEqual(normalizeLocaleTag("en-u-ca-gregory"), "en-u-ca-gregory")
  assert.strictEqual(normalizeLocaleTag(""), undefined)
  assert.strictEqual(normalizeLocaleTag("not-a-locale!!!"), undefined)
})

test("maximizeLocale keeps variants", () => {
  assert.strictEqual(maximizeLocale("ca-ES-valencia"), "ca-Latn-ES-valencia")
  assert.strictEqual(maximizeLocale("de-DE-1996", { noScript: true }), "de-DE-1996")
  assert.strictEqual(maximizeLocale("ca-ES-valencia", { separator: "_" }), "ca_Latn_ES_valencia")
})

test("isWellFormedLocaleTag checks the syntax of a tag", () => {
  for (const tag of ["en", "EN-us", "zh-Hant-TW", "en-u-ca-gregory", "abcdefgh"]) {
    assert.strictEqual(isWellFormedLocaleTag(tag), true, tag)
  }
  for (const tag of ["", "   ", " en", "en_US", "en-", "*"]) {
    assert.strictEqual(isWellFormedLocaleTag(tag), false, tag)
  }
})

test("isWellFormedLocaleTag takes any value", () => {
  for (const value of [null, undefined, 1, {}, ["en"]]) {
    assert.strictEqual(isWellFormedLocaleTag(value), false)
  }
})
