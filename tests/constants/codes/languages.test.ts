import assert from "node:assert"
import { test } from "node:test"
import { languageCodeSet, languageCodes } from "@/constants/codes/languages.js"

test("languageCodes is a non-empty list with unique entries", () => {
  assert.ok(languageCodes.length > 150)
  assert.strictEqual(languageCodeSet.size, languageCodes.length)
  assert.ok(languageCodeSet.has("en"))
  assert.ok(languageCodeSet.has("ru"))
})
