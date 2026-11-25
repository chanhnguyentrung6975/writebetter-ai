"use client"

import { useState } from "react"
import { countWriting } from "../writing/count-writing"

export default function WritingPage() {
  const [draft, setDraft] = useState("")
  const { words, characters } = countWriting(draft)

  return <main>
    <header>WriteBetter <span>AI</span></header>
    <section>
      <h1><label htmlFor="draft">Your draft</label></h1>
      <textarea id="draft" placeholder="Start writing in English…" value={draft}
        onChange={event => setDraft(event.target.value)} />
      <footer>{words} {words === 1 ? "word" : "words"} · {characters} {characters === 1 ? "character" : "characters"}</footer>
    </section>
  </main>
}
