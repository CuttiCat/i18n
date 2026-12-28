import assert from "node:assert/strict"
import { test } from "node:test"
import { findMessageKeyProblems, type MessageTree } from "#/messages/index.ts"

test("findMessageKeyProblems reports missing and extra keys of every locale", () => {
  const trees = toMap({
    en: { title: "Hi", form: { submit: "Send", cancel: "Cancel" } },
    ru: { title: "Привет", form: { submit: "Отправить", reset: "Сброс" } },
    hy: { title: "Բարև", form: { submit: "Ուղարկել", cancel: "Չեղարկել" } },
  })

  assert.deepStrictEqual(findMessageKeyProblems(trees, { sourceLocale: "en" }), [
    { kind: "missing", locale: "ru", path: ["form", "cancel"] },
    { kind: "extra", locale: "ru", path: ["form", "reset"] },
  ])
})

test("findMessageKeyProblems treats plural suffixes as ordinary keys by default", () => {
  const trees = toMap({
    en: { items_one: "item", items_other: "items" },
    ru: { items_one: "товар", items_few: "товара", items_many: "товаров", items_other: "товара" },
  })

  assert.deepStrictEqual(findMessageKeyProblems(trees, { sourceLocale: "en" }), [
    { kind: "extra", locale: "ru", path: ["items_few"] },
    { kind: "extra", locale: "ru", path: ["items_many"] },
  ])
})

test("findMessageKeyProblems wants the plural forms of every locale with pluralSuffixes", () => {
  const trees = toMap({
    en: {
      items_one: "item",
      items_other: "items",
      users_one: "user",
      form: { place_ordinal_one: "st" },
    },
    ru: {
      items_one: "товар",
      items_few: "товара",
      items_other: "товара",
      users_one: "пользователь",
      users_few: "пользователя",
      users_many: "пользователей",
      users_other: "пользователя",
      form: { place_ordinal_other: "-й" },
    },
  })

  assert.deepStrictEqual(
    findMessageKeyProblems(trees, { sourceLocale: "en", pluralSuffixes: true }),
    [
      { kind: "missing", locale: "en", path: ["users_other"] },
      { kind: "missing", locale: "en", path: ["form", "place_ordinal_two"] },
      { kind: "missing", locale: "en", path: ["form", "place_ordinal_few"] },
      { kind: "missing", locale: "en", path: ["form", "place_ordinal_other"] },
      { kind: "missing", locale: "ru", path: ["items_many"] },
    ]
  )
})

test("findMessageKeyProblems reports forms a locale does not have, but allows zero", () => {
  const trees = toMap({
    ru: { items_one: "", items_few: "", items_many: "", items_other: "" },
    en: { items_zero: "", items_one: "", items_few: "", items_other: "" },
  })

  assert.deepStrictEqual(
    findMessageKeyProblems(trees, { sourceLocale: "ru", pluralSuffixes: true }),
    [{ kind: "extra", locale: "en", path: ["items_few"] }]
  )
})

test("findMessageKeyProblems rejects a source locale it does not compare", () => {
  assert.throws(() => findMessageKeyProblems(toMap({ en: {} }), { sourceLocale: "ru" }), {
    name: "RangeError",
    message: 'sourceLocale must be one of the compared locales, got "ru"',
  })
})

test("findMessageKeyProblems lists missing keys in the order of the source", () => {
  const trees = toMap({ en: { a_one: "", a_other: "", b: "" }, ru: {} })

  assert.deepStrictEqual(
    findMessageKeyProblems(trees, { sourceLocale: "en", pluralSuffixes: true }).map(({ path }) =>
      path.join(".")
    ),
    ["a_one", "a_few", "a_many", "a_other", "b"]
  )
})

test("findMessageKeyProblems rejects a locale without plural rules only when it needs them", () => {
  const trees = toMap({ en: { items_one: "", items_other: "" }, rs: {} })
  const plain = toMap({ en: { title: "" }, rs: { title: "" } })

  assert.throws(() => findMessageKeyProblems(trees, { sourceLocale: "en", pluralSuffixes: true }), {
    name: "RangeError",
    message: 'locale must have plural rules in Intl, got "rs"; map it to BCP 47',
  })
  assert.deepStrictEqual(
    findMessageKeyProblems(plain, { sourceLocale: "en", pluralSuffixes: true }),
    []
  )
  assert.deepStrictEqual(
    findMessageKeyProblems(trees, { sourceLocale: "en" }).map(({ kind }) => kind),
    ["missing", "missing"]
  )
})

test("findMessageKeyProblems accepts plural forms only the target locale has", () => {
  const trees = toMap({ en: { title: "" }, ru: { title: "", items_one: "" } })

  assert.deepStrictEqual(
    findMessageKeyProblems(trees, { sourceLocale: "en", pluralSuffixes: true }),
    [{ kind: "extra", locale: "ru", path: ["items_one"] }]
  )
})

// Helpers

function toMap(trees: Record<string, MessageTree>): Map<string, MessageTree> {
  return new Map(Object.entries(trees))
}
