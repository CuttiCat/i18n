import assert from "node:assert/strict"
import { test } from "node:test"
import { formatLanguageName } from "#/languages/index.ts"

test("formatLanguageName returns a localized language name", () => {
  assert.strictEqual(formatLanguageName("en"), "English")
  assert.strictEqual(formatLanguageName("ru", { locale: "ru" }), "русский")
  assert.strictEqual(formatLanguageName("en-US"), "American English")
  assert.strictEqual(formatLanguageName("zz"), "zz")
})

test("formatLanguageName capitalizes by the rules of the locale when asked", () => {
  assert.strictEqual(formatLanguageName("ru", { locale: "ru", capitalize: true }), "Русский")
  assert.strictEqual(formatLanguageName("hy", { locale: "hy", capitalize: true }), "Հայերեն")
  assert.strictEqual(formatLanguageName("en", { locale: "tr", capitalize: true }), "İngilizce")
  assert.strictEqual(formatLanguageName("en", { locale: "az", capitalize: true }), "İngilis")
})

test("formatLanguageName puts the flag of the likely country before the name when asked", () => {
  assert.strictEqual(formatLanguageName("en-GB", { withFlag: true }), "🇬🇧 British English")
  assert.strictEqual(
    formatLanguageName("ru", { locale: "ru", withFlag: true, capitalize: true }),
    "🇷🇺 Русский"
  )
})

test("formatLanguageName capitalizes by an Intl.Locale too", () => {
  assert.strictEqual(
    formatLanguageName("ru", { locale: new Intl.Locale("ru"), capitalize: true }),
    "Русский"
  )
})

test("formatLanguageName supports ICU display styles", () => {
  assert.ok(formatLanguageName("en", { style: "short" })?.length)
  assert.ok(formatLanguageName("en", { style: "narrow" })?.length)
})

test("formatLanguageName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(formatLanguageName(""), undefined)
  assert.strictEqual(formatLanguageName("not-a-locale!!!"), undefined)
  assert.strictEqual(formatLanguageName("en", { locale: "   " }), undefined)
})
