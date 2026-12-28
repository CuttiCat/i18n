import assert from "node:assert/strict"
import { test } from "node:test"
import { getPluralRules } from "#/locales/index.ts"

test("getPluralRules returns cached cardinal and ordinal rules", () => {
  assert.strictEqual(getPluralRules("ru").select(3), "few")
  assert.strictEqual(getPluralRules("ru").select(21), "one")
  assert.strictEqual(getPluralRules("en", { ordinal: true }).select(2), "two")
  assert.strictEqual(getPluralRules("ru"), getPluralRules("ru"))
  assert.notStrictEqual(getPluralRules("en"), getPluralRules("en", { ordinal: true }))
  assert.throws(() => getPluralRules("not a tag"), RangeError)
})

test("getPluralRules keeps at most 100 rules", () => {
  const first = getPluralRules("hy")
  for (let index = 0; index < 100; index++) getPluralRules(`en-x-cache${index}`)

  assert.notStrictEqual(getPluralRules("hy"), first)
})
