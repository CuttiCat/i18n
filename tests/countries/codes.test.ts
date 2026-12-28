import assert from "node:assert/strict"
import { test } from "node:test"
import { countryCodeSet, countryCodes } from "#/countries/index.ts"

test("countryCodes is a non-empty list with unique entries", () => {
  assert.ok(countryCodes.length > 200)
  assert.strictEqual(countryCodeSet.size, countryCodes.length)
  assert.ok(countryCodeSet.has("US"))
  assert.ok(countryCodeSet.has("RU"))
})
