import assert from "node:assert"
import { test } from "node:test"
import {
  normalizeCountryCode,
  normalizeCurrencyCode,
  normalizeLanguageCode,
  normalizeLocaleTag,
} from "@/normalization.js"

test("normalizeCountryCode normalizes known country codes", () => {
  assert.strictEqual(normalizeCountryCode("us"), "US")
  assert.strictEqual(normalizeCountryCode(" Ru "), "RU")
})

test("normalizeCountryCode rejects invalid or unknown codes", () => {
  assert.strictEqual(normalizeCountryCode(""), undefined)
  assert.strictEqual(normalizeCountryCode("USA"), undefined)
  assert.strictEqual(normalizeCountryCode("1A"), undefined)
  assert.strictEqual(normalizeCountryCode("ZZ"), undefined)
})

test("normalizeCountryCode checks membership in default country codes", () => {
  assert.strictEqual(normalizeCountryCode("us"), "US")
  assert.strictEqual(normalizeCountryCode("ZZ"), undefined)
})

test("normalizeCountryCode supports a custom codes list", () => {
  assert.strictEqual(normalizeCountryCode("en", ["en", "ru"]), undefined)
  assert.strictEqual(normalizeCountryCode("US", new Set(["US", "DE"])), "US")
  assert.strictEqual(normalizeCountryCode("US", []), undefined)
  assert.strictEqual(normalizeCountryCode("us", ["US", "DE"]), "US")
})

test("normalizeCountryCode skips membership check when codes is false", () => {
  assert.strictEqual(normalizeCountryCode("ZZ"), undefined)
  assert.strictEqual(normalizeCountryCode("ZZ", false), "ZZ")
  assert.strictEqual(normalizeCountryCode("us", false), "US")
})

test("normalizeLanguageCode normalizes known language codes", () => {
  assert.strictEqual(normalizeLanguageCode("EN"), "en")
  assert.strictEqual(normalizeLanguageCode(" Ru "), "ru")
})

test("normalizeLanguageCode rejects invalid or unknown codes", () => {
  assert.strictEqual(normalizeLanguageCode("eng"), undefined)
  assert.strictEqual(normalizeLanguageCode("zz"), undefined)
})

test("normalizeLanguageCode checks membership in default language codes", () => {
  assert.strictEqual(normalizeLanguageCode("en"), "en")
  assert.strictEqual(normalizeLanguageCode("zz"), undefined)
})

test("normalizeLanguageCode supports a custom codes list", () => {
  assert.strictEqual(normalizeLanguageCode("en", ["en", "ru"]), "en")
  assert.strictEqual(normalizeLanguageCode("de", ["en", "ru"]), undefined)
  assert.strictEqual(normalizeLanguageCode("EN", ["en", "ru"]), "en")
})

test("normalizeLanguageCode skips membership check when codes is false", () => {
  assert.strictEqual(normalizeLanguageCode("zz"), undefined)
  assert.strictEqual(normalizeLanguageCode("zz", false), "zz")
  assert.strictEqual(normalizeLanguageCode("EN", false), "en")
})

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
  assert.strictEqual(normalizeCurrencyCode("EUR", ["USD"]), undefined)
  assert.strictEqual(normalizeCurrencyCode("USD", []), undefined)
})

test("normalizeCurrencyCode skips membership check when codes is false", () => {
  assert.strictEqual(normalizeCurrencyCode("BTC"), undefined)
  assert.strictEqual(normalizeCurrencyCode("BTC", false), "BTC")
  assert.strictEqual(normalizeCurrencyCode("usd", false), "USD")
})

test("normalizeLocaleTag canonicalizes locale tags", () => {
  assert.strictEqual(normalizeLocaleTag("EN-us"), "en-US")
  assert.strictEqual(normalizeLocaleTag("  ru-RU  "), "ru-RU")
  assert.strictEqual(normalizeLocaleTag("en-u-ca-gregory"), "en-u-ca-gregory")
  assert.strictEqual(normalizeLocaleTag(""), undefined)
  assert.strictEqual(normalizeLocaleTag("not-a-locale!!!"), undefined)
})
