const segmenter = new Intl.Segmenter("en", { granularity: "sentence" })
const ending = /[.!?…]+["'”’»)}\]]*$/u
export const maximumSentenceLength = 2400

export function completedSentences(draft: string) {
  const sentences: { text: string, start: number, identity: string }[] = []
  const occurrences = new Map<string, number>()
  for (const { segment, index } of segmenter.segment(draft)) {
    const text = segment.trim()
    if (!text || (!ending.test(text) && !/[\r\n]/.test(segment.trimStart()))) continue
    if (!/[\p{L}\p{N}]/u.test(text)) continue
    const occurrence = occurrences.get(text) ?? 0
    occurrences.set(text, occurrence + 1)
    sentences.push({ text, start: index + segment.indexOf(text), identity: JSON.stringify([text, occurrence]) })
  }
  return sentences
}
