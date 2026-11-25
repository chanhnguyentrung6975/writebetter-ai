export type WritingSuggestion = {
  start: number
  original: string
  replacement: string
  category: "Grammar" | "Punctuation" | "Spelling"
  explanation: string
}

export function reviewWriting(text: string, spelling: { correct(word: string): boolean, suggest(word: string): string[] }) {
  const suggestions: WritingSuggestion[] = []
  function add(start: number, original: string, replacement: string, category: WritingSuggestion["category"], explanation: string) {
    if (suggestions.some(item => start < item.start + item.original.length && item.start < start + original.length)) return
    suggestions.push({ start, original, replacement, category, explanation })
  }

  for (const match of text.matchAll(/\b(he|she|it)\s+(are|have|do)(?!['’])\b/gi)) {
    const verb = match[2]
    const replacement = { are: "is", have: "has", do: "does" }[verb.toLowerCase()]
    add(match.index + match[0].length - verb.length, verb, replacement, "Grammar", "Use the singular verb with this subject.")
  }
  for (const match of text.matchAll(/\b([a-z]+)[ \t]+\1\b/gi)) {
    add(match.index, match[0], match[1], "Grammar", "This word appears twice. Keep one if the repetition was accidental.")
  }
  for (const match of text.matchAll(/[ \t]+([,.!?])/g)) {
    add(match.index, match[0], match[1], "Punctuation", "Remove the space before this punctuation mark.")
  }
  for (const match of text.matchAll(/\b[A-Za-z]+(?:['’][A-Za-z]+)*\b/g)) {
    const word = match[0]
    if (word.length > 32 || spelling.correct(word.replaceAll("’", "'"))) continue
    const replacement = spelling.suggest(word)[0]
    if (replacement) add(match.index, word, replacement, "Spelling", "The English dictionary suggests this spelling.")
  }
  return suggestions.sort((first, second) => first.start - second.start)
}
