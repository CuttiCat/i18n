import assert from "node:assert/strict"
import { test } from "node:test"
import { formatCurrencyName } from "#/currencies/index.ts"

test("formatCurrencyName returns a localized currency name", () => {
  assert.strictEqual(formatCurrencyName("USD"), "US Dollar")
  assert.strictEqual(formatCurrencyName("EUR", { locale: "de" }), "Euro")
  assert.ok(formatCurrencyName("USD", { style: "short" })?.length)
})

test("formatCurrencyName puts the symbol before the name when asked", () => {
  assert.strictEqual(formatCurrencyName("USD", { withSymbol: true }), "$ (US Dollar)")
  assert.strictEqual(formatCurrencyName("usd", { withSymbol: true }), "$ (US Dollar)")
  assert.strictEqual(formatCurrencyName("XTS", { withSymbol: true }), "Testing Currency Code")
})

test("formatCurrencyName takes the symbol of the locale, the one formatMoney shows", () => {
  assert.strictEqual(formatCurrencyName("BOB", { withSymbol: true }), "Bs (Bolivian Boliviano)")
  assert.strictEqual(
    formatCurrencyName("AMD", { locale: "ru", withSymbol: true }),
    "֏ (армянский драм)"
  )
})

test("formatCurrencyName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(formatCurrencyName("US"), undefined)
  assert.strictEqual(formatCurrencyName(""), undefined)
})
