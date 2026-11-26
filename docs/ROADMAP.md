# Roadmap

1. Foundation. Local writing surface, tooling, tests and engineering notes.
2. Interactive prototype. Demonstrate sample text, inline highlights and accept, dismiss and accept-all actions using fixture suggestions.
3. Model integration. Validate requests and responses, version the prompt, and call the model on the server.
4. Reliable edits. Test repeated phrases, overlaps, Unicode, concurrent edits and stale requests.
5. Reliability and performance. Measure latency, usage and correction quality. Bound timeouts and public usage.
6. Public demo. Prepare deployment, screenshots, reproducible examples, licensing and release documentation.

Version 0.2.0 brings live checking into the interactive prototype. Local dictionary and rule checks, individual apply and dismiss actions, and selecting an occurrence are implemented. Persistent inline decorations and bulk acceptance are pending.

Version 0.3.0 integrates Gemini sentence review for local use. Credentialed latency and quality measurements and public deployment checks remain pending.
