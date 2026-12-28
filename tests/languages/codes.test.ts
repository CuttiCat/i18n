import assert from "node:assert/strict"
import { test } from "node:test"
import { languageCodeSet, languageCodes } from "#/languages/index.ts"

test("languageCodes is a non-empty list with unique entries", () => {
  assert.ok(languageCodes.length > 150)
  assert.strictEqual(languageCodeSet.size, languageCodes.length)
  assert.ok(languageCodeSet.has("en"))
  assert.ok(languageCodeSet.has("ru"))
})
