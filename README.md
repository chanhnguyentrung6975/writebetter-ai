# WriteBetter AI

An English writing assistant developed alongside the series *Building an AI-Powered Writing Assistant from Scratch*. Type English text and suggestions appear automatically after a short pause. The local reviewer checks spelling and a small set of grammar and punctuation patterns. Apply or dismiss a suggestion, or click its original wording to select it in the draft. Reloading clears the draft.

## Run locally

Use Node.js 24 and npm. Run `npm ci` and `npm run dev`, then open http://localhost:3000. The foundation requires no credentials. Run `npm test` for unit tests, `npm run lint` for static analysis, and `npm run build` for the production build.

## Enable Gemini sentence review

Create a Gemini API key in [Google AI Studio](https://aistudio.google.com/apikey) using a project on the free tier. Copy `.env.example` to `.env.local` if needed, then set `GEMINI_API_KEY` in that file. Reload the page after the development server picks up the change. Restart the server if it is already running in production mode. The key stays on the server.

Finish an English sentence with punctuation or Enter. The app sends that sentence to Gemini 3.1 Flash-Lite after a short delay and shows a whole-sentence correction if the wording changes. Tab in the editor accepts the first visible suggestion. Escape dismisses it. New typing in another sentence is preserved. Reviews run one at a time and pause on provider errors. Use Retry once the quota or connection is available again.

Free usage depends on your Google project and quota. Review [Google’s pricing and data-use information](https://ai.google.dev/gemini-api/docs/pricing) before sending drafts. This configuration is intended for local use.

## Project guide

- [Product requirements](docs/PRODUCT_REQUIREMENTS.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Decisions](docs/DECISIONS.md)
- [Live suggestions blog notes](docs/blog-notes/live-suggestions.md)
- [Foundation blog notes](docs/blog-notes/foundation.md)
