# What counts as a character in a writing assistant?

Series: Building an AI-Powered Writing Assistant from Scratch

The first working interaction is typing a draft and seeing its length. This surfaces a product decision before any model call. A writer sees a family emoji as one symbol. JavaScript string length counts eleven UTF-16 code units for the family emoji in our test.

## Reproducible example

    const family = "👨‍👩‍👧‍👦"
    family.length
    Array.from(new Intl.Segmenter("en", { granularity: "grapheme" }).segment(family)).length

The expressions return 11 and 1 respectively. The implementation in [count-writing.ts](../../writing/count-writing.ts) uses grapheme segmentation for characters and word segmentation for words. Whitespace belongs in the character count.

## Observed in milestone 1

Three automated tests passed, covering an empty draft, punctuation and a paragraph break, and combined Unicode characters. Lint and the production build passed. A browser check at a 390 by 844 viewport entered two words separated by a paragraph break and confirmed the displayed count of 2 words and 13 characters.

## Thread for the article

Open with the emoji example. Show the test that defines what the writer sees. Then introduce a separate engineering question for the next prototype: when two identical phrases appear in a draft, what evidence lets the editor underline just one? Capture that experiment before writing the follow-up. Model quality, latency and cost have not been measured.
