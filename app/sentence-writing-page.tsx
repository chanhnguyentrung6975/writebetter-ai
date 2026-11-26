"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { completedSentences, maximumSentenceLength } from "../writing/completed-sentences"
import { countWriting } from "../writing/count-writing"

export default function SentenceWritingPage() {
  const [draft, setDraft] = useState("")
  const [reviews, setReviews] = useState(new Map<string, string>())
  const [dismissed, setDismissed] = useState(new Set<string>())
  const [error, setError] = useState("")
  const editor = useRef<HTMLTextAreaElement>(null)
  const sentences = useMemo(() => completedSentences(draft), [draft])
  const { words, characters } = countWriting(draft)
  const next = sentences.find(item => item.text.length <= maximumSentenceLength && !reviews.has(item.text))?.text
  const suggestions = sentences.filter(item => reviews.has(item.text) && reviews.get(item.text) !== item.text && !dismissed.has(item.identity))
  const active = suggestions[0]

  useEffect(() => {
    if (!next || error) return
    const controller = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const response = await fetch("/api/review-sentence", {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sentence: next }), signal: controller.signal
        })
        const result = await response.json()
        if (!response.ok || typeof result.replacement !== "string") throw new Error(result.error || "Review failed.")
        if (!controller.signal.aborted) setReviews(previous => new Map(previous).set(next, result.replacement))
      } catch (cause) {
        if (!controller.signal.aborted) setError(cause instanceof Error ? cause.message : "Review failed.")
      }
    }, 500)
    return () => { clearTimeout(timer); controller.abort() }
  }, [next, error])

  function apply(item: typeof active) {
    const replacement = reviews.get(item.text)
    if (!replacement || draft.slice(item.start, item.start + item.text.length) !== item.text) return
    const end = item.start + item.text.length
    const caret = editor.current?.selectionEnd ?? end
    const position = caret < item.start ? caret : caret <= end ? item.start + replacement.length : caret + replacement.length - item.text.length
    setReviews(previous => new Map(previous).set(replacement, replacement))
    setDraft(draft.slice(0, item.start) + replacement + draft.slice(end))
    requestAnimationFrame(() => {
      editor.current?.focus()
      editor.current?.setSelectionRange(position, position)
    })
  }
  function dismiss(identity: string) {
    setDismissed(previous => new Set(previous).add(identity))
  }

  return <main>
    <header>WriteBetter <span>AI</span></header>
    <div className="workspace">
      <section>
        <h1><label htmlFor="draft">Your draft</label></h1>
        <textarea ref={editor} id="draft" spellCheck={false} placeholder="Write a sentence in English…" value={draft}
          onChange={event => setDraft(event.target.value)} onKeyDown={event => {
            if (!active || event.shiftKey || event.ctrlKey || event.altKey || event.metaKey || event.nativeEvent.isComposing) return
            if (event.key === "Tab") { event.preventDefault(); apply(active) }
            if (event.key === "Escape") dismiss(active.identity)
          }} />
        <footer>{words} {words === 1 ? "word" : "words"} · {characters} {characters === 1 ? "character" : "characters"}</footer>
      </section>
      <aside>
        <h2>Sentence suggestions</h2>
        <p>Gemini reviews each finished sentence. End it with punctuation or press Enter.</p>
        <p role="status">{error || (next ? "Checking a sentence…" : sentences.length && !active ? "No pending suggestions." : "")}</p>
        {error && <button onClick={() => setError("")}>Retry</button>}
        {sentences.some(item => item.text.length > maximumSentenceLength) && <p>Split sentences longer than {maximumSentenceLength} characters to review them.</p>}
        {suggestions.map(item => <article key={item.identity}>
          <small>Sentence correction</small>
          <p><del>{item.text}</del></p>
          <p><strong>{reviews.get(item.text)}</strong></p>
          <button onClick={() => apply(item)}>Apply{item === active ? " (Tab)" : ""}</button>
          <button onClick={() => dismiss(item.identity)}>Dismiss</button>
        </article>)}
      </aside>
    </div>
  </main>
}
