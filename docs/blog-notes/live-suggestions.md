# Reviewing a draft while the writer types

The interaction changed when the writer clarified that feedback should appear as they type. Version 0.2.0 schedules a review after 350 milliseconds of inactivity. This delay is a scheduling choice. Total response time also includes dictionary loading and review.

A browser worker runs dictionary lookups and a few grammar and punctuation rules. Its response includes the text it checked. The page displays suggestions only while that text matches the current draft. Each Apply action verifies the original substring, edits that occurrence and triggers another review.

Six unit tests passed with lint and the production build. In Chrome, typing “She are ready .” produced two suggestions. Applying the first yielded “She is ready .” and dismissing the other cleared the list. Typing “I made a mistkae” produced “mistake” as a dictionary suggestion. These examples exercise the interaction. Broader grammar coverage and latency under long drafts remain open questions.
