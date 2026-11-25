const characterSegmenter = new Intl.Segmenter("en", { granularity: "grapheme" })
const wordSegmenter = new Intl.Segmenter("en", { granularity: "word" })

export function countWriting(text: string) {
  return {
    words: Array.from(wordSegmenter.segment(text)).filter(segment => segment.isWordLike).length,
    characters: Array.from(characterSegmenter.segment(text)).length,
  }
}
