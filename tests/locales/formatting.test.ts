import assert from "node:assert/strict"
import { test } from "node:test"
import { formatScriptName } from "#/locales/index.ts"

test("formatScriptName returns a localized script name", () => {
  assert.strictEqual(formatScriptName("Latn"), "Latin")
  assert.strictEqual(formatScriptName("Cyrl", { locale: "ru" }), "кириллица")
})

test("formatScriptName returns undefined for ICU-rejected input", () => {
  assert.strictEqual(formatScriptName("   "), undefined)
})

test("formatScriptName takes a code in any case", () => {
  assert.strictEqual(formatScriptName("latn"), "Latin")
  assert.strictEqual(formatScriptName("CYRL"), "Cyrillic")
})
