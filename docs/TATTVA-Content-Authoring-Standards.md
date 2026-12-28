# TATTVA Content Authoring Standards

> **Mandatory:** Follow the canonical [TATTVA Library Rules](TATTVA-Library-Rules.md) for each Library's Telugu, English and Hybrid behaviour. Any approved rule change must update that document in the same development task/commit. These shared standards supplement, and do not override, Library-specific rules.

## Canonical content and references

- Keep devotional source content separate from reader and application logic.
- When the same mantra, stotram, or other devotional passage is used in multiple places, maintain one canonical source file and reference it by a stable content ID.
- Register shared content in `data/mantras/index.json`; store canonical mantra markup in `data/mantras/<id>.html`.
- Use lowercase kebab-case IDs. IDs are stable identifiers, not display labels.
- Keep context-specific instructions, offerings, sequence numbers, completion notes, and explanatory Bhavam in the consuming Pooja section. Externalize only the reusable devotional passage.
- Do not duplicate canonical mantra text in another Pooja section, reader, or collection.

## Source integrity

- Preserve original Telugu/Sanskrit text, spelling, punctuation, danda marks, order, and authored line breaks exactly.
- Keep mantra markup in its original `<pre class="mantra">` structure unless a separately reviewed reader requirement demands otherwise.
- Do not translate protected Pooja Vidhanam mantras or procedural text as part of multilingual work. Localize only surrounding interface and approved explanatory guidance.
- Do not invent missing meanings or explanations.


## Grouped content files

- Group small, closely related entries that are normally browsed together into one HTML file, for example `data/daily-mantras/daily.html`, `gayatri.html`, and `hanuman.html`.
- Keep stable entry IDs and the existing entry markup when splitting an aggregate collection. The reader maps each entry ID to its group and loads only that group's file.
- Cache each group independently in memory for the current session and through the service worker's versioned content cache.
- Do not split every small mantra into its own file unless its access pattern or measured growth justifies that extra fragmentation.

## Loading and offline behavior

- Keep manifests small; they contain IDs, labels, and file references, not full devotional text.
- Load referenced content only when its consuming reader is opened.
- Cache static devotional content with the service worker's versioned cache-first policy where appropriate.
- Add every new canonical file to the optional install resources and content cache routing.
- Handle a missing reference or unavailable content gracefully without hiding unrelated Pooja instructions.

## Validation checklist

- [ ] Every shared ID resolves to exactly one canonical file.
- [ ] Every reference in a consuming page resolves through the manifest.
- [ ] No duplicate authoritative copy remains in consuming pages.
- [ ] Source text and line order match the approved source.
- [ ] The consuming page retains its own ritual guidance and Bhavam.
- [ ] Online first-load, repeat-load, and offline behavior are checked on a device.
- [ ] Service-worker cache version and app asset version are updated when required.
