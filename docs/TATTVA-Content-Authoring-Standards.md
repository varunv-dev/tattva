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

## Pooja Vidhanam overview-page template

All current and future Pooja Vidhanam collections must use the same overview-page structure and interaction pattern. The Ayyappa Pooja Vidhanam overview is the reference implementation.

### Header and invocation

- Show the Pooja Vidhanam's main title as the page heading.
- Place the invocation (for example, `స్వామియే శరణం అయ్యప్ప`) immediately below the main title as a small, visually subordinate subtitle.
- The invocation must be plain text: no separate label, badge, card, border, background container or independent heading treatment.
- Use the established gold accent (`var(--gold)`) for the invocation.

### Usage guidance and Reset row

- Place the usage-guidance heading (for example, `ఈ పుస్తకాన్ని ఎలా ఉపయోగించాలి`) in a compact, unboxed disclosure row, following the established `ప్రాముఖ్యత & భావం` accordion treatment.
- The disclosure uses a plus/minus indicator. It starts collapsed unless a specific, approved Pooja requirement says otherwise.
- Keep the guidance body directly beneath its heading and reveal it inline; do not wrap the disclosure in a prominent card or separate label container.
- Place the Pooja-specific **Reset** action on the same header row as the usage-guidance disclosure.
- Style the usage-guidance heading and Reset label with the same gold accent as the plus/minus indicator.
- Reset and disclosure are independent controls. Reset clears only the completion state for the current Pooja Vidhanam; it must never expand or collapse the guidance panel. The plus/minus control changes only the guidance panel and must never reset progress.
- Reset must not clear unrelated app data, other Pooja progress, reader preferences or settings.

### Ordered Pooja section list

- Do not add a separate `పూజా క్రమం` toolbar/label row above the list. The ordered list itself communicates the sequence.
- Present the Pooja sections in their approved ritual order, with stable section identifiers and clear section titles.
- Retain a completion checkbox for each section when progress tracking is supported. Checking or unchecking one section must affect only that section.
- Keep the list compact and consistent with the existing TATTVA Library visual language. Do not introduce a new card, badge or toolbar treatment without an explicit design decision.
- Preserve the full approved section set and its order when making visual changes; do not silently omit, merge or reorder ritual steps.

### Reuse and adaptation

- Treat this as a shared template, not Ayyappa-only copy. Adapt the main title, invocation, usage guidance, section names/order and progress key to the specific Pooja while retaining the same hierarchy, spacing, disclosure behaviour and control placement.
- Use the correct Pooja-specific progress key so Reset cannot affect another Pooja Vidhanam.
- Keep protected mantras and ritual procedure text unchanged. Only the surrounding labels and approved explanatory guidance may be localized or revised under the Library rules.
- Any deliberate deviation from this template requires explicit approval and must be recorded in the canonical `docs/TATTVA-Library-Rules.md` document.

## Validation checklist

- [ ] Every shared ID resolves to exactly one canonical file.
- [ ] Every reference in a consuming page resolves through the manifest.
- [ ] No duplicate authoritative copy remains in consuming pages.
- [ ] Source text and line order match the approved source.
- [ ] The consuming page retains its own ritual guidance and Bhavam.
- [ ] Online first-load, repeat-load, and offline behavior are checked on a device.
- [ ] Service-worker cache version and app asset version are updated when required.
