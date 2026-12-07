# ReadEasy

A browser tool that makes any pasted text easier to read for learners with dyslexia or low reading confidence.

- Short-line layout (display only, wording is never changed), adjustable size, line and letter spacing
- Hard words (3+ syllables) marked, optional syllable split
- Read aloud with the browser's built-in speech (Web Speech API), current sentence highlighted
- Reading ruler, dark mode
- Flesch-Kincaid grade level and a list of sentences over 20 words
- Runs fully offline in the browser. No tracking, no network calls, no AI model.

Run: open `index.html`. Tests: `node test.js`. The syllable counter is a heuristic and can be off on unusual words.

License: MIT.
