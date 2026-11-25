import { expect, it } from "vitest"
import { reviewWriting } from "./review-writing"

const dictionary = { correct: (word: string) => word !== "teh", suggest: () => ["the"] }

it("locates each correction in a multiline draft containing emoji and repeated misspellings", () => {
  const text = "🙂 teh dog\nShe are at teh park ."
  const items = reviewWriting(text, dictionary)
  expect(items.map(item => item.replacement)).toEqual(["the", "is", "the", "."])
  for (const item of items) expect(text.slice(item.start, item.start + item.original.length)).toBe(item.original)
})

it("suggests one change per overlapping range", () => {
  expect(reviewWriting("teh teh", dictionary)).toHaveLength(1)
})

it("leaves ordinary sentences alone", () => {
  expect(reviewWriting("She is ready.", dictionary)).toEqual([])
})
