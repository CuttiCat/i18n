import assert from "node:assert"
import { test } from "node:test"
import { countryCodeSet, countryCodes } from "#/constants/codes/countries.ts"

test("countryCodes is a non-empty list with unique entries", () => {
  assert.ok(countryCodes.length > 200)
  assert.strictEqual(countryCodeSet.size, countryCodes.length)
  assert.ok(countryCodeSet.has("US"))
  assert.ok(countryCodeSet.has("RU"))
})
