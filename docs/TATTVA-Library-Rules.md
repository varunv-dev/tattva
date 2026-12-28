# TATTVA Library Rules

**Status:** Canonical project standard  
**Applies to:** All current and future Libraries, their content, navigation, labels, readers and future content additions.

This document is the source of truth for Library-specific content and language behaviour. Contributors and future development work must follow it. A Library's language behaviour must never be inferred from another Library.

## 1. Core principles

1. TATTVA supports three app language preferences: Telugu (`te`), English (`en`) and Hybrid (`hybrid`).
2. Telugu preference means all user-facing content in that Library must be Telugu, except immutable source material that is intentionally preserved in its original language (for example, Sanskrit mantras).
3. English preference means all localizable user-facing content must be English. Original/source devotional material may remain in its authored script where the Library's rules require it.
4. Hybrid is Library-specific. It does not automatically mean a 50/50 mixture, and one Library's Hybrid behaviour must not be copied to another.
5. Language behaviour applies to the complete user experience of a Library: navigation labels, category names, page titles, headings, item titles, descriptions, instructions, buttons, empty states and reader UI, as applicable.
6. Do not silently fall back to another language when a required translation is missing. Identify the missing content and complete it deliberately.
7. Preserve original devotional source text. Translation and transliteration are different operations and must never be substituted for one another.

## 2. Current Library specifications

### 2.1 Devalayalu

| App preference | Required presentation |
|---|---|
| Telugu (`te`) | All user-facing Devalayalu content in Telugu |
| English (`en`) | All user-facing Devalayalu content in English |
| Hybrid (`hybrid`) | All user-facing Devalayalu content in English |

This applies throughout the hierarchy, not just the Library entry label. It includes:

- Devalayalu Library entry and landing-page labels.
- Prakhyata Devalayalu and every category/subcategory.
- Temple names, locations and deity names.
- Page titles, section headings and navigation labels.
- History, Sthala Purana, significance, descriptions and other temple information.
- Buttons, explanatory text, empty states and all other visible UI copy.

**Content authoring:** Provide Telugu and English versions for every localizable field. Hybrid uses the English presentation. Do not leave English-only content in a Telugu experience.

### 2.2 Bhajana

| App preference | Collection navigation and list | Song reader UI | Lyrics default |
|---|---|---|---|
| Telugu (`te`) | Telugu | Telugu | Telugu script |
| English (`en`) | English | English | English-script transliteration |
| Hybrid (`hybrid`) | Parent deity-level collection labels in English | Selected deity's song list, song titles and reader labels in Telugu | Telugu script |

Additional rules:

- Keep the original Telugu song title and Telugu lyrics as the authoritative source.
- Store a simple English-script transliteration in `titleEnglish` and `lyricsEnglish`; do not translate the song's meaning.
- Preserve line breaks and blank lines in both scripts.
- The script toggle changes only the displayed lyrics script; it does not change the app language.
- Opening another song starts with the default script for the selected app language.
- Hybrid's English parent-level collection labels are an intentional Library-specific exception. Inside the selected deity's collection and reader, Hybrid uses Telugu UI.
- Do not generate transliteration dynamically at runtime; maintain reviewed transliteration in the source data.

See `data/bhajans/README.md` for the song data format and authoring example.

### 2.3 Mantras and Pooja Vidhanam

- Preserve original Sanskrit/Telugu mantra text, transliteration, punctuation, order and authored line breaks as source material.
- Never translate, transliterate over, rewrite or otherwise alter protected mantra/procedure text unless a separate, explicit content decision authorizes it.
- Localize surrounding interface labels, instructions and approved explanatory content according to the applicable Library's language specification.
- Bhavam, significance and explanatory material may be localized; keep it distinct from the immutable source mantra.
- Reuse canonical shared mantra content rather than maintaining duplicate authoritative copies.
- Every Pooja Vidhanam must follow the shared overview-page template documented in `docs/TATTVA-Content-Authoring-Standards.md` (section **Pooja Vidhanam overview-page template**). Future Pooja Vidhanam additions must use that template rather than introducing a separate page layout.
- The overview-page invocation, usage-guidance disclosure, Reset control, ordered section list and completion checkboxes are part of the reusable presentation standard. Reset must clear only that Pooja's completion progress and must not toggle the usage-guidance disclosure.

### 2.4 Other Libraries and future Libraries

A Library not yet specified in this document must receive an explicit specification before its language behaviour is implemented or new localized content is authored. Do not assume its Hybrid behaviour.

For each new Library, add a subsection defining:
- Telugu, English and Hybrid behaviour.
- Which content fields are localized and which are immutable source material.
- Translation, transliteration and script-display requirements.
- Required source-data fields and content format.
- Any intentional exceptions, with their exact scope.

## 3. New content workflow

Before adding content to any Library:

1. Read this document and the relevant Library-specific authoring guide.
2. Identify every user-facing field and classify it as localized or immutable/source.
3. Supply all language versions required by that Library's specification.
4. Follow the Library's translation, transliteration, script and formatting rules.
5. Preserve source devotional text exactly where required.
6. Check the complete navigation path and reader, not just the new content card or page.
7. Validate Telugu, English and Hybrid experiences for the affected Library.
8. Confirm that other Libraries and shared UI have not regressed.

A content item is not complete merely because its primary text has been added. Its required localized labels, headings, descriptions and reader experience must also be present.

## 4. Runtime and localization implementation

- Keep Library-specific behaviour explicit in the relevant data and rendering logic.
- Shared UI dictionary entries may be used for common application interface strings; they do not replace Library content translations.
- Use the structured localization model where applicable. See `docs/localization-content-model.md`.
- Do not add a global Hybrid fallback or global language rule that overrides a Library specification.
- Missing required translations must be surfaced during validation rather than hidden by fallback behaviour.
- Language switching should update visible content without an app restart where the existing application architecture supports it.

## 5. Required validation before completion

For every Library content or language change, verify:

- [ ] Telugu preference follows that Library's Telugu specification.
- [ ] English preference follows that Library's English specification.
- [ ] Hybrid preference follows that Library's exact Hybrid specification.
- [ ] Navigation, categories, headings, titles, descriptions and reader UI are covered.
- [ ] Immutable/source devotional text remains unchanged.
- [ ] No silent cross-language fallback hides missing content.
- [ ] Existing content and other Libraries remain unaffected.
- [ ] The change has been checked at the relevant screen levels, not only the landing page.

Record any untested device/browser checks honestly; code-level validation is not a substitute for device testing.

## 6. Governance: changing these rules

This document is the canonical record of agreed Library rules.

- Any approved change to a language rule, content rule, exception or authoring format must be reflected here in the same development task/commit as the corresponding implementation change.
- Update the affected Library subsection and any linked Library-specific authoring guide. If a shared rule changes, update the core principles and every affected Library specification.
- Do not implement a rule change while leaving this document stale.
- When adding a new Library, add its specification here before or alongside its first content implementation.
- In reviews and handoffs, refer to this document rather than relying only on chat history.
- Keep the change history in Git commit history; this file records the current approved rules.

## 7. Related documentation

- `docs/TATTVA-Content-Authoring-Standards.md` — shared content integrity, reuse and loading standards.
- `docs/localization-content-model.md` — structured localization data model and runtime resolver.
- `data/bhajans/README.md` — Bhajana song data format and authoring instructions.
