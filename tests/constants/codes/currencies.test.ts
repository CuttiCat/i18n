import assert from "node:assert"
import { test } from "node:test"
import { currencyCodeSet, currencyCodes } from "#/constants/codes/currencies.ts"

test("currencyCodes is a non-empty list with unique entries", () => {
  assert.ok(currencyCodes.length > 100)
  assert.strictEqual(currencyCodeSet.size, currencyCodes.length)
  assert.ok(currencyCodeSet.has("USD"))
  assert.ok(currencyCodeSet.has("EUR"))
  assert.ok(currencyCodeSet.has("RUB"))
})
