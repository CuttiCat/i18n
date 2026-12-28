import assert from "node:assert/strict"
import { test } from "node:test"
import { getLikelyCountryCode, getLikelyLanguageCode } from "#/locales/index.ts"

test("getLikelyCountryCode resolves the country of language tags", () => {
  assert.strictEqual(getLikelyCountryCode("en-US"), "US")
  assert.strictEqual(getLikelyCountryCode("en"), "US")
  assert.strictEqual(getLikelyCountryCode("ru"), "RU")
  assert.strictEqual(getLikelyCountryCode("pt-BR"), "BR")
  assert.strictEqual(getLikelyCountryCode("zh"), "CN")
})

test("getLikelyCountryCode skips numeric areas", () => {
  assert.strictEqual(getLikelyCountryCode("es-419"), undefined)
  assert.strictEqual(getLikelyCountryCode("en-001"), undefined)
})

test("getLikelyCountryCode returns undefined for a language ICU does not know", () => {
  assert.strictEqual(getLikelyCountryCode("xx"), undefined)
  assert.strictEqual(getLikelyCountryCode("und"), "US")
})

test("getLikelyCountryCode returns undefined for ICU-rejected input", () => {
  assert.strictEqual(getLikelyCountryCode(""), undefined)
  assert.strictEqual(getLikelyCountryCode("   "), undefined)
  assert.strictEqual(getLikelyCountryCode("not-a-locale!!!"), undefined)
})

test("getLikelyLanguageCode maps countries to likely languages", () => {
  assert.strictEqual(getLikelyLanguageCode("US"), "en")
  assert.strictEqual(getLikelyLanguageCode("RU"), "ru")
  assert.strictEqual(getLikelyLanguageCode("DE"), "de")
  assert.strictEqual(getLikelyLanguageCode("FR"), "fr")
})

test("getLikelyLanguageCode accepts ICU-supported country code casings", () => {
  assert.strictEqual(getLikelyLanguageCode("us"), "en")
  assert.strictEqual(getLikelyLanguageCode("Us"), "en")
})

test("getLikelyLanguageCode returns undefined for anything but two letters", () => {
  for (const code of ["invalid", "419", "", "U"]) {
    assert.strictEqual(getLikelyLanguageCode(code), undefined, code)
  }
})

test("getLikelyLanguageCode may give a three-letter language", () => {
  assert.strictEqual(getLikelyLanguageCode("PH"), "fil")
})

test("getLikelyLanguageCode gives ICU's default for countries without data", () => {
  assert.strictEqual(getLikelyLanguageCode("ZZ"), "en")
  assert.strictEqual(getLikelyLanguageCode("AQ"), "en")
})
