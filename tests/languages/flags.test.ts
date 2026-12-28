import assert from "node:assert/strict"
import { test } from "node:test"
import { languageToFlagEmoji } from "#/languages/index.ts"

test("languageToFlagEmoji returns emoji for valid language tags", () => {
  assert.strictEqual(languageToFlagEmoji("en-US"), "🇺🇸")
  assert.strictEqual(languageToFlagEmoji("en"), "🇺🇸")
  assert.strictEqual(languageToFlagEmoji("en-GB"), "🇬🇧")
})

test("languageToFlagEmoji returns undefined for invalid input", () => {
  assert.strictEqual(languageToFlagEmoji("not-a-locale!!!"), undefined)
})
