import assert from "node:assert"
import { test } from "node:test"
import {
  getCurrencyDisplayName,
  getLanguageDisplayName,
  getRegionDisplayName,
  getScriptDisplayName,
} from "@/display-names.js"

test("getLanguageDisplayName returns a localized label", () => {
  assert.strictEqual(getLanguageDisplayName("en"), "English")
  assert.strictEqual(getLanguageDisplayName("ru", { locale: "en" }), "Russian")
  assert.strictEqual(getLanguageDisplayName("ru", { locale: "ru" }), "русский")
  assert.strictEqual(getLanguageDisplayName("en-US"), "American English")
})

test("getLanguageDisplayName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(getLanguageDisplayName(""), undefined)
  assert.strictEqual(getLanguageDisplayName("   "), undefined)
  assert.strictEqual(getLanguageDisplayName("en", { locale: "   " }), undefined)
  assert.strictEqual(getLanguageDisplayName("not-a-locale!!!"), undefined)
})

test("getLanguageDisplayName follows ICU for codes outside bundled lists", () => {
  assert.strictEqual(getLanguageDisplayName("zz"), "zz")
})

test("getLanguageDisplayName supports ICU display styles", () => {
  assert.ok(getLanguageDisplayName("en", { style: "short" })?.length)
  assert.ok(getLanguageDisplayName("en", { style: "narrow" })?.length)
})

test("getRegionDisplayName returns a localized country name", () => {
  const name = getRegionDisplayName("US", { locale: "en" })
  assert.ok(name?.includes("United"))
})

test("getRegionDisplayName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(getRegionDisplayName(""), undefined)
  assert.strictEqual(getRegionDisplayName("invalid"), undefined)
})

test("getRegionDisplayName follows ICU for reserved region codes", () => {
  assert.strictEqual(getRegionDisplayName("ZZ", { locale: "en" }), "Unknown Region")
})

test("getScriptDisplayName returns a localized label", () => {
  assert.strictEqual(getScriptDisplayName("Latn", { locale: "en" }), "Latin")
})

test("getScriptDisplayName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(getScriptDisplayName("   "), undefined)
})

test("getCurrencyDisplayName returns a localized label", () => {
  assert.strictEqual(getCurrencyDisplayName("USD", { locale: "en" }), "US Dollar")
  assert.strictEqual(getCurrencyDisplayName("EUR", { locale: "de" }), "Euro")
})

test("getCurrencyDisplayName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(getCurrencyDisplayName("US"), undefined)
  assert.strictEqual(getCurrencyDisplayName(""), undefined)
})

test("getCurrencyDisplayName supports ICU display styles", () => {
  assert.ok(getCurrencyDisplayName("USD", { style: "short" })?.length)
})
