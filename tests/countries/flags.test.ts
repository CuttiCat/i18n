import assert from "node:assert/strict"
import { test } from "node:test"
import { countryCodeToFlagEmoji, flagEmojiToCountryCode } from "#/countries/index.ts"

test("countryCodeToFlagEmoji returns flag emoji for valid codes", () => {
  assert.strictEqual(countryCodeToFlagEmoji("US"), "🇺🇸")
  assert.strictEqual(countryCodeToFlagEmoji("RU"), "🇷🇺")
})

test("countryCodeToFlagEmoji returns undefined for invalid codes", () => {
  assert.strictEqual(countryCodeToFlagEmoji("ABC"), undefined)
})

test("flagEmojiToCountryCode reverses countryCodeToFlagEmoji", () => {
  assert.strictEqual(flagEmojiToCountryCode("🇦🇲"), "AM")
})
