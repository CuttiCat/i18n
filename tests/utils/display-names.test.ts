import assert from "node:assert/strict"
import { test } from "node:test"
import { formatDisplayName } from "#/utils/index.ts"

test("formatDisplayName names a code of any Intl.DisplayNames type", () => {
  assert.strictEqual(formatDisplayName("calendar", "gregory"), "Gregorian Calendar")
  assert.strictEqual(formatDisplayName("dateTimeField", "month", { locale: "ru" }), "месяц")
  assert.strictEqual(formatDisplayName("region", "DE", { style: "short" }), "Germany")
})

test("formatDisplayName returns undefined when ICU rejects the code or the locale", () => {
  assert.strictEqual(formatDisplayName("region", "!!"), undefined)
  assert.strictEqual(formatDisplayName("region", "DE", { locale: "   " }), undefined)
})
