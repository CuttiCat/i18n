import assert from "node:assert/strict"
import { test } from "node:test"
import { formatCountryName } from "#/countries/index.ts"

test("formatCountryName returns a localized country name", () => {
  assert.strictEqual(formatCountryName("DE"), "Germany")
  assert.strictEqual(formatCountryName("DE", { locale: "ru" }), "Германия")
  assert.strictEqual(formatCountryName("ZZ"), "Unknown Region")
})

test("formatCountryName puts the flag before the name when asked", () => {
  assert.strictEqual(formatCountryName("DE", { withFlag: true }), "🇩🇪 Germany")
  assert.strictEqual(formatCountryName("001", { withFlag: true }), "world")
})

test("formatCountryName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(formatCountryName(""), undefined)
  assert.strictEqual(formatCountryName("invalid"), undefined)
  assert.strictEqual(formatCountryName("DE", { locale: "   " }), undefined)
})

test("formatCountryName takes a code in any case", () => {
  assert.strictEqual(formatCountryName("de"), "Germany")
  assert.strictEqual(formatCountryName("de", { withFlag: true }), "🇩🇪 Germany")
})
