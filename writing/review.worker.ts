import createSpellChecker from "nspell"
import { reviewWriting } from "./review-writing"

async function loadDictionaryFile(filename: string) {
  const response = await fetch("/english-dictionary/" + filename)
  if (!response.ok) throw new Error("Dictionary unavailable")
  return response.text()
}

const dictionary = Promise.all([loadDictionaryFile("index.aff"), loadDictionaryFile("index.dic")])
  .then(([affixes, words]) => createSpellChecker(affixes, words))

self.onmessage = async (event: MessageEvent<string>) => {
  const text = event.data
  try {
    self.postMessage({ text, suggestions: reviewWriting(text, await dictionary) })
  } catch {
    self.postMessage({ text, error: true, suggestions: [] })
  }
}
