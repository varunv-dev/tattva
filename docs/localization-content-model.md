# TATTVA structured content localization model

Status: Step 1 foundation, introduced on the `development` branch.

## 1. Language profiles

Every localizable content field uses exactly these profiles:

- `te`: Telugu presentation.
- `en`: English presentation.
- `hybrid`: the exact pre-localization/source presentation for that field.

Hybrid is not a fallback language. It must be authored explicitly and must preserve the existing mixed-language wording and script.

## 2. Canonical field shape

A field that must change with the selected language is represented as:

```js
{
  id: 'stable-content-id',
  title: {
    te: 'తెలుగు శీర్షిక',
    en: 'English title',
    hybrid: 'Original title as it appeared before localization'
  },
  description: {
    te: 'తెలుగు వివరణ',
    en: 'English explanation',
    hybrid: 'Original description, including its original language mix'
  }
}
```

Use the same shape for headings, subtitles, labels, instructions, explanations, benefits, reflections, empty states and navigation text that belongs to a content module.

Do not store translated values in parallel ad-hoc fields such as `titleTe`, `descriptionEn`, or `reflectionEn` in newly migrated content. Migrate existing fields deliberately and keep source data intact.

## 3. Immutable/source fields

Fields that are not meant to be localized remain plain values and are not passed to the localization resolver. Examples include:

- Sanskrit source verses and mantras.
- IAST/transliteration where the source presentation is intentionally shared.
- Original Telugu Bhajana lyrics.
- Original Pooja Vidhanam procedure/mantras and protected `data/daily-mantras.html` material.
- Stable IDs, source references, chapter/verse numbers, durations, symbols and media paths.

A field is either explicitly localizable (profile object) or source/structural (plain value). Do not infer its type from its script.

## 4. Runtime rules

Use `window.TattvaLanguage.resolveContent(value, language)` or `resolveContentField(record, field, language)` for structured content.

- The resolver returns the exact selected profile value.
- A missing/blank profile value returns `null`.
- It never silently substitutes Telugu for English, English for Telugu, or either for Hybrid.
- Renderers must handle missing values deliberately and must not claim the section is localized while any required field is missing.

The shared `UI_DICTIONARY` remains appropriate for common interface strings. It is not a substitute for content-module translations.

## 5. Validation

Use `validateContentRecords(records, fields)` to check every required profile for every declared localizable field. It returns:

- `valid`: whether all requested fields have all required profile values.
- `totalRecords` and `checkedFields`.
- `missing`: record ID, field path and missing profile for each gap.

The default required profiles are `te`, `en` and `hybrid`. Validation should be run against the complete content inventory before a module is marked ready.

## 6. Migration rules for Scriptures and Daily Sadhana

1. Give every content record a stable `id`.
2. Identify each field as either localized or immutable/source.
3. Move localizable values into the canonical `{te, en, hybrid}` shape.
4. Populate Hybrid from the exact pre-localization presentation, not from an approximation.
5. Preserve Sanskrit, source references and protected devotional material byte-for-byte where required.
6. Update renderers to use the resolver; do not add fallback expressions such as `te || en || original`.
7. Run validation and report missing fields before visual QA.

## 7. Scope and safety

This model does not authorize translation or rewriting of protected Pooja Vidhanam source procedures/mantras, daily mantra source material, or Bhajana lyrics. Explanatory content may be localized only where explicitly approved. No saved progress, bookmarks, selections, or user preferences should be changed during content migration.
