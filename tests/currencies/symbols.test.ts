import assert from "node:assert/strict"
import { test } from "node:test"
import { getCurrencySymbol } from "#/currencies/index.ts"

test("getCurrencySymbol returns the narrow symbol", () => {
  assert.strictEqual(getCurrencySymbol("USD"), "$")
  assert.strictEqual(getCurrencySymbol("CAD"), "$")
  assert.strictEqual(getCurrencySymbol("RUB"), "₽")
  assert.strictEqual(getCurrencySymbol("usd"), "$")
})

test("getCurrencySymbol takes the symbol of the locale", () => {
  assert.strictEqual(getCurrencySymbol("GEL"), "₾")
  assert.strictEqual(getCurrencySymbol("GEL", { locale: "ru" }), "ლ")
  assert.strictEqual(getCurrencySymbol("GEL", { locale: new Intl.Locale("ru") }), "ლ")
})

test("getCurrencySymbol returns undefined when ICU has only the code", () => {
  assert.strictEqual(getCurrencySymbol("CHF"), undefined)
  assert.strictEqual(getCurrencySymbol("chf"), undefined)
  assert.strictEqual(getCurrencySymbol("ZZZ"), undefined)
})

test("getCurrencySymbol returns undefined for ICU-rejected input", () => {
  assert.strictEqual(getCurrencySymbol("US"), undefined)
  assert.strictEqual(getCurrencySymbol(""), undefined)
  assert.strictEqual(getCurrencySymbol("USD", { locale: "   " }), undefined)
})
