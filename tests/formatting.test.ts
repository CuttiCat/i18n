import assert from "node:assert"
import { test } from "node:test"
import { formatCurrencyWithSymbol } from "#/formatting.ts"

test("formatCurrencyWithSymbol includes symbol and name when known", () => {
  const formatted = formatCurrencyWithSymbol("USD", { locale: "en" })
  assert.match(formatted ?? "", /^\$ \(.+\)$/)
})

test("formatCurrencyWithSymbol returns undefined for invalid currency codes", () => {
  assert.strictEqual(formatCurrencyWithSymbol("US"), undefined)
  assert.strictEqual(formatCurrencyWithSymbol(""), undefined)
})
