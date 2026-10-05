import assert from "node:assert"
import { test } from "node:test"
import { getClosestLocale, isLocaleInList, maximizeLocale, parseLocaleTag } from "@/locales.js"

const supportedLocales = ["en", "ru"] as const
const supportedRegionalLocales = ["en-US", "ru"] as const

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

test("parseLocaleTag trims input", () => {
  assert.deepStrictEqual(parseLocaleTag("  ru-RU  "), { language: "ru", region: "RU" })
})

test("parseLocaleTag ignores unicode extension subtags", () => {
  const parsed = parseLocaleTag("en-u-ca-gregory")
  assert.deepStrictEqual(parsed, { language: "en" })
  assert.deepStrictEqual(Object.keys(parsed ?? {}), ["language"])
})

test("parseLocaleTag returns undefined for invalid input", () => {
  assert.strictEqual(parseLocaleTag(""), undefined)
  assert.strictEqual(parseLocaleTag("   "), undefined)
  assert.strictEqual(parseLocaleTag("not-a-locale!!!"), undefined)
})

test("isLocaleInList checks exact membership", () => {
  assert.strictEqual(isLocaleInList("en", supportedLocales), true)
  assert.strictEqual(isLocaleInList("de", supportedLocales), false)
})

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

test("maximizeLocale trims input and rejects invalid tags", () => {
  assert.strictEqual(maximizeLocale("  hy  ", { noScript: true }), "hy-AM")
  assert.strictEqual(maximizeLocale(""), undefined)
  assert.strictEqual(maximizeLocale("   "), undefined)
  assert.strictEqual(maximizeLocale("not-a-locale!!!"), undefined)
})
