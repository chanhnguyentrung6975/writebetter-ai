# Engineering decisions

1. Keep the application in its own repository. Its release, public examples and eventual license belong to the writing project.
2. Use Next.js, React and TypeScript in one package. A server-side analysis route can share types with the editor while keeping credentials on the server. A separate service would add a second deployment before there is an independent workload.
3. Start with a native textarea and plain CSS. It supports typing, pasting and counting with little code. Inline decorations require another representation or a synchronized rendering layer. Revisit this in milestone 2.
4. Define a character as a grapheme cluster. A family emoji occupies several JavaScript string units but appears as one symbol to the writer. Future edit positions must use an explicitly documented coordinate system independent of display counts.
