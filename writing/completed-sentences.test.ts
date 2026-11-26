import { expect, it } from "vitest"
import { completedSentences } from "./completed-sentences"

it("queues completed sentences and keeps unfinished words local", () => {
  expect(completedSentences("Hello! “Are you sure?” Still typing").map(item => item.text)).toEqual(["Hello!", "“Are you sure?”"])
  expect(completedSentences("It costs 3.50")).toEqual([])
})
it("recognizes Enter and locates repeated sentences after emoji", () => {
  const draft = "🙂 unfinished\nSame. Same."
  const sentences = completedSentences(draft)
  expect(sentences.map(item => item.text)).toEqual(["🙂 unfinished", "Same.", "Same."])
  expect(new Set(sentences.map(item => item.identity)).size).toBe(3)
  for (const item of sentences) expect(draft.slice(item.start, item.start + item.text.length)).toBe(item.text)
})
