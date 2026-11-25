import { expect, it } from "vitest"
import { countWriting } from "./count-writing"

it("starts with an empty draft", () => {
  expect(countWriting("")).toEqual({ words: 0, characters: 0 })
})

it("counts words across paragraphs and includes whitespace in character counts", () => {
  expect(countWriting("Hello,\nworld!")).toEqual({ words: 2, characters: 13 })
})

it("counts a family emoji and a combined accent as individual visible characters", () => {
  expect(countWriting("👨‍👩‍👧‍👦 e\u0301")).toEqual({ words: 1, characters: 3 })
})
