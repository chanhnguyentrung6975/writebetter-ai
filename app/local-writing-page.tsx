"use client"

import { useEffect, useRef, useState } from "react"
import { countWriting } from "../writing/count-writing"
import type { WritingSuggestion } from "../writing/review-writing"

type Review = { text: string, suggestions: WritingSuggestion[], error?: boolean }

export default function WritingPage() {
  const [draft, setDraft] = useState("")
  const [review, setReview] = useState<Review | null>(null)
  const worker = useRef<Worker | null>(null)
  const editor = useRef<HTMLTextAreaElement>(null)
  const { words, characters } = countWriting(draft)

  useEffect(() => {
    const reviewer = new Worker(new URL("../writing/review.worker.ts", import.meta.url))
    worker.current = reviewer
    reviewer.onmessage = (event: MessageEvent<Review>) => setReview(event.data)
    return () => reviewer.terminate()
  }, [])

  useEffect(() => {
    if (!draft.trim()) return
    const timer = setTimeout(() => worker.current?.postMessage(draft), 350)
    return () => clearTimeout(timer)
  }, [draft])

  const current = review?.text === draft ? review : null
  const suggestions = current?.suggestions ?? []

  function apply(item: WritingSuggestion) {
    const end = item.start + item.original.length
    if (!current || draft.slice(item.start, end) !== item.original) return
    setDraft(draft.slice(0, item.start) + item.replacement + draft.slice(end))
    editor.current?.focus()
    requestAnimationFrame(() => editor.current?.setSelectionRange(item.start + item.replacement.length, item.start + item.replacement.length))
  }

  return <main>
    <header>WriteBetter <span>AI</span></header>
    <div className="workspace">
      <section>
        <h1><label htmlFor="draft">Your draft</label></h1>
        <textarea ref={editor} id="draft" spellCheck={false} placeholder="Start writing in English…" value={draft}
          onChange={event => setDraft(event.target.value)} />
        <footer>{words} {words === 1 ? "word" : "words"} · {characters} {characters === 1 ? "character" : "characters"}</footer>
      </section>
      <aside>
        <h2>Local suggestions</h2>
        <p>Add GEMINI_API_KEY to .env.local to enable Gemini sentence review.</p>
        <p role="status">{!draft.trim() ? "Start typing to check your English." : !current ? "Checking…" : current.error ? "Could not check this draft. Reload to retry." : suggestions.length ? suggestions.length + (suggestions.length === 1 ? " suggestion" : " suggestions") : "No suggestions."}</p>
        {suggestions.map(item => <article key={item.start}>
          <small>{item.category}</small>
          <p><button className="locate" aria-label={"Show " + item.original + " in draft"} onClick={() => {
            editor.current?.focus()
            editor.current?.setSelectionRange(item.start, item.start + item.original.length)
          }}>{item.original}</button> → <strong>{item.replacement}</strong></p>
          <p>{item.explanation}</p>
          <button onClick={() => apply(item)}>Apply</button>
          <button onClick={() => setReview({ ...current!, suggestions: suggestions.filter(other => other !== item) })}>Dismiss</button>
        </article>)}
      </aside>
    </div>
  </main>
}
