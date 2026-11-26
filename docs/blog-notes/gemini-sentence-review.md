# One request per finished sentence

Calling a model on every keystroke would repeatedly submit unfinished drafts. We used sentence boundaries, a brief settling delay and a serial request queue. The review belongs to the exact sentence submitted. Typing into a later sentence can continue during the request. Editing the submitted wording invalidates the old suggestion.

Eleven automated tests passed. A Chrome check with simulated provider replies confirmed that an unfinished sentence triggered no request, Tab accepted the corrected sentence while preserving later typing, and an outdated response did not produce a suggestion. We also checked the no-key editor, lint and the production build. Real model quality and latency require a credentialed run.
