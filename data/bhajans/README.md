# Maintaining TATTVA Bhajana lyrics

Each deity has one JavaScript file: `ayyappa.js`, `shiva.js`, `ganesh.js`, `subramanya.js`, `ammavari.js`, and `rama.js.

## Add a song

1. Open the matching category file.
2. Add a new song object inside the `songs` array, separated from the previous object by a comma.
3. Give it a unique `id` within that category and a `title`.
4. Copy the complete lyrics from Notes and paste them directly between the backticks after `lyrics:`.
5. Keep blank lines between stanzas exactly where you want them to appear.
6. Save and commit the file to the `development` branch.

```js
{
  id: 'ayyappa-10',
  title: 'భజన పేరు',
  lyrics: `మొదటి పంక్తి
రెండవ పంక్తి

కొత్త చరణం మొదటి పంక్తి
కొత్త చరణం రెండవ పంక్తి`
}
```

The lyrics are JavaScript template literals, so paste real multiline text without writing `\n` or adding HTML tags. The app preserves line breaks, blank lines and spaces when displaying the song.

Avoid using a backtick character inside lyrics. If one is needed, escape it as `\``. If the text contains `${`, escape the opening as `\${` to prevent JavaScript interpolation.

The collection cards use a generic “Telugu lyrics” label, so adding songs does not require updating a separate song count.
