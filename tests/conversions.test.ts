import assert from "node:assert"
import { test } from "node:test"
import {
  countryCodeToMainLanguageCode,
  languageToFlagEmoji,
  languageToLikelyRegionCode,
  regionCodeToFlagEmoji,
} from "#/conversions.ts"

test("languageToLikelyRegionCode resolves region from language tags", () => {
  assert.strictEqual(languageToLikelyRegionCode("en-US"), "US")
  assert.strictEqual(languageToLikelyRegionCode("en"), "US")
  assert.strictEqual(languageToLikelyRegionCode("ru"), "RU")
  assert.strictEqual(languageToLikelyRegionCode("pt-BR"), "BR")
  assert.strictEqual(languageToLikelyRegionCode("zh"), "CN")
})

test("languageToLikelyRegionCode returns undefined for ICU-rejected input", () => {
  assert.strictEqual(languageToLikelyRegionCode(""), undefined)
  assert.strictEqual(languageToLikelyRegionCode("   "), undefined)
  assert.strictEqual(languageToLikelyRegionCode("not-a-locale!!!"), undefined)
})

test("countryCodeToMainLanguageCode maps regions to likely main languages", () => {
  assert.strictEqual(countryCodeToMainLanguageCode("US"), "en")
  assert.strictEqual(countryCodeToMainLanguageCode("RU"), "ru")
  assert.strictEqual(countryCodeToMainLanguageCode("DE"), "de")
  assert.strictEqual(countryCodeToMainLanguageCode("FR"), "fr")
})

test("countryCodeToMainLanguageCode accepts ICU-supported region casings", () => {
  assert.strictEqual(countryCodeToMainLanguageCode("us"), "en")
  assert.strictEqual(countryCodeToMainLanguageCode("Us"), "en")
})

test("countryCodeToMainLanguageCode returns undefined for ICU-rejected input", () => {
  assert.strictEqual(countryCodeToMainLanguageCode("invalid"), undefined)
})

test("countryCodeToMainLanguageCode follows ICU for reserved region codes", () => {
  assert.strictEqual(countryCodeToMainLanguageCode("ZZ"), "en")
})

test("regionCodeToFlagEmoji returns flag emoji for valid codes", () => {
  assert.strictEqual(regionCodeToFlagEmoji("US"), "🇺🇸")
  assert.strictEqual(regionCodeToFlagEmoji("RU"), "🇷🇺")
})

test("regionCodeToFlagEmoji returns undefined for invalid codes", () => {
  assert.strictEqual(regionCodeToFlagEmoji("ABC"), undefined)
})

test("languageToFlagEmoji returns emoji for valid language tags", () => {
  assert.strictEqual(languageToFlagEmoji("en-US"), "🇺🇸")
  assert.strictEqual(languageToFlagEmoji("en"), "🇺🇸")
})

test("languageToFlagEmoji returns undefined for invalid input", () => {
  assert.strictEqual(languageToFlagEmoji(null), undefined)
  assert.strictEqual(languageToFlagEmoji("not-a-locale!!!"), undefined)
})
