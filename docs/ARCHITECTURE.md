# Architecture

The foundation runs as one Next.js application. The page owns a plain-text draft in React state. The pure countWriting function segments text with Intl.Segmenter. Whitespace contributes to the character count. The draft exists only in page memory.

## Planned analysis flow

Future model integration must preserve the live typing interaction and associate each response with a draft snapshot. The route will validate input, call the provider, and validate structured suggestions containing the original text, replacement, category, explanation and adjacent context. Application code will resolve each suggestion against the snapshot. The editor will discard results for a superseded draft and apply only verified, unambiguous ranges.

The mock prototype will exercise the same suggestion shape before provider integration. Choose the editor representation after testing repeated text and paragraph boundaries.
