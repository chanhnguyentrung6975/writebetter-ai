# Architecture

The foundation runs as one Next.js application. The page owns a plain-text draft in React state. The pure countWriting function segments text with Intl.Segmenter. Whitespace contributes to the character count. The draft exists only in page memory.

## Sentence review

At request time the server selects the local editor or Gemini editor based on the presence of GEMINI_API_KEY. The browser segments the draft into completed sentences and sends one eligible sentence at a time to POST /api/review-sentence. The server validates the input, calls Gemini generateContent with a response schema and validates the completed reply. Only the sentence is transmitted. The browser reuses results for identical text in the current session and derives each occurrence’s position from the current draft before applying a change.

Provider failures pause the queue until the writer retries. Without a configured key the existing local dictionary worker handles word-level feedback.
