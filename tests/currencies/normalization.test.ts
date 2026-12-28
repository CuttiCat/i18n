import assert from "node:assert/strict"
import { test } from "node:test"
import { type CurrencyCode, isCurrencyCode, normalizeCurrencyCode } from "#/currencies/index.ts"

test("normalizeCurrencyCode normalizes known currency codes", () => {
  assert.strictEqual(normalizeCurrencyCode("usd"), "USD")
  assert.strictEqual(normalizeCurrencyCode(" Eur "), "EUR")
})

test("normalizeCurrencyCode rejects invalid or unknown codes", () => {
  assert.strictEqual(normalizeCurrencyCode(""), undefined)
  assert.strictEqual(normalizeCurrencyCode("US"), undefined)
  assert.strictEqual(normalizeCurrencyCode("USDD"), undefined)
  assert.strictEqual(normalizeCurrencyCode("BTC"), undefined)
})

test("normalizeCurrencyCode checks membership in default currency codes", () => {
  assert.strictEqual(normalizeCurrencyCode("USD"), "USD")
  assert.strictEqual(normalizeCurrencyCode("BTC"), undefined)
})

test("normalizeCurrencyCode supports a custom codes list", () => {
  assert.strictEqual(normalizeCurrencyCode("USD", new Set(["USD", "EUR"])), "USD")
  assert.strictEqual(normalizeCurrencyCode("EUR", new Set(["USD"])), undefined)
  assert.strictEqual(normalizeCurrencyCode("USD", new Set([])), undefined)
})

test("normalizeCurrencyCode skips membership check when codes is false", () => {
  assert.strictEqual(normalizeCurrencyCode("BTC"), undefined)
  assert.strictEqual(normalizeCurrencyCode("BTC", false), "BTC")
  assert.strictEqual(normalizeCurrencyCode("usd", false), "USD")
})

test("isCurrencyCode accepts listed codes exactly as listed", () => {
  assert.strictEqual(isCurrencyCode("USD"), true)
  assert.strictEqual(isCurrencyCode("usd"), false)
  assert.strictEqual(isCurrencyCode("ZZZ"), false)
  assert.strictEqual(isCurrencyCode(" USD"), false)
})

test("isCurrencyCode takes any value", () => {
  for (const value of [null, undefined, 1, {}, ["USD"]]) {
    assert.strictEqual(isCurrencyCode(value), false)
  }
})

test("normalizeCurrencyCode types the result by the bundled list only without codes", () => {
  const listed: CurrencyCode | undefined = normalizeCurrencyCode("usd")
  // @ts-expect-error Any code may pass a custom set.
  const custom: CurrencyCode | undefined = normalizeCurrencyCode("usd", false)

  assert.strictEqual(listed, custom)
})
