# Maintaining TATTVA Bhajana lyrics

> **Language behaviour:** Follow [TATTVA Library Rules](../../docs/TATTVA-Library-Rules.md#22-bhajana) for Telugu, English and Hybrid presentation. If the approved Bhajana rules change, update the canonical rules document in the same development task/commit.

Each deity has one JavaScript file: `ayyappa.js`, `shiva.js`, `ganesh.js`, `subramanya.js`, `ammavari.js`, `rama.js`, and `venkanna.js`.

## Add a song

1. Open the matching category file.
2. Add a new song object inside the `songs` array, separated from the previous object by a comma.
3. Give it a unique `id` within that category and the original Telugu `title`.
4. Add `titleEnglish` with a simple English-script transliteration of the title (do not translate the title's meaning).
5. Paste the original Telugu lyrics between the backticks after `lyrics:`.
6. Add `lyricsEnglish` with the complete English-script transliteration of those lyrics. Preserve the same line breaks and blank lines.
7. Save and commit the file to the `development` branch.

Example:

```js
{
  id: 'ayyappa-10',
  title: 'చల్లండి బంతిపూలు అయ్యప్ప పై',
  titleEnglish: 'Challandi Bantipoolu Ayyappa Pai',
  lyrics: `చల్లండి బంతిపూలు అయ్యప్ప పై
చల్లండి సన్నజాజులు

స్వామియే శరణం అయ్యప్ప`,
  lyricsEnglish: `Challandi Bantipoolu Ayyappa Pai
Challandi Sannajaajulu

swaamiye sharanam ayyappa`
}
```

The English fields are stored in the source data and loaded directly by the app. The app does not generate transliteration at runtime. Keep both Telugu fields unchanged; transliteration is not a replacement for the original lyrics.

The lyrics are JavaScript template literals, so paste real multiline text without writing `\\n` or adding HTML tags. The app preserves line breaks, blank lines and spaces when displaying the song.

Avoid using a backtick character inside lyrics. If one is needed, escape it as `\\``. If the text contains `${`, escape the opening as `\\${` to prevent JavaScript interpolation.
