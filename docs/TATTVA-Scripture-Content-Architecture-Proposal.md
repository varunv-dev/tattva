# TATTVA Scripture Content Architecture — CONTENT-02C Proposal

**Status:** Design proposal only; implementation not yet approved  
**Branch reviewed:** `development`  
**Scope:** Scripture reader runtime, collection metadata, passage data, chapter data, shared passage reuse, loading and offline behavior.

## 1. Current-state findings

The current `scriptures.js` is approximately 121,226 source characters across 544 lines (GitHub reports about 198 KB). It is included as a normal script by `index.html`, so it is downloaded and evaluated during application startup even when the user never opens Scriptures.

The file combines:

- Scripture reader rendering, route dispatch, event handling, bookmarks and reading-progress logic.
- Metadata for six collections and the 18 Bhagavad Gita chapter titles.
- Six selected passage records: four Bhagavad Gita passages and two Upanishad passages.
- The complete currently authored Bhagavad Gita Chapter 1 content: 47 Sanskrit verses, speaker labels, Telugu study material, and English study material.
- Topic links, glossary entries, story summaries, collection descriptions and Telugu descriptions.
- Scripture-specific interface localization strings and transliteration helpers.

The four Gita verses shared with Home Daily Wisdom have already been canonicalized in `data/scriptures/shared-passages.js`. The Scripture records currently keep their context-specific meanings and reflections, while verse text, IAST and Telugu transliteration resolve from that shared source.

Existing user state is stored under these keys:

- `tattva-scripture-progress`
- `tattva-scripture-bookmarks`

Existing route hashes include `#category/scripture`, `#scripture-text/<collection-id>`, `#scripture-chapter/<number>`, `#scripture-gita1/<verse-number>`, `#scripture-selected-verses/<number-or-all>`, `#scripture-passage/<passage-id>`, `#scripture-topic/<topic-id>`, `#scripture-story/<story-id>`, `#scripture-bookmarks`, and `#scripture-glossary`.

These keys, IDs and routes should remain stable during the refactor.

## 2. Goals

1. Do not download or evaluate the Scripture reader when the user is using unrelated app sections.
2. Load only the selected Scripture collection's content when that collection is opened.
3. Keep substantial chapters independently retrievable, but group small related passages where that is simpler.
4. Maintain one canonical source for shared verses.
5. Preserve every authored Sanskrit/Telugu/English text, explanation, speaker attribution, source reference and line order.
6. Preserve Telugu, English and Hybrid presentation, bookmarks, progress, route navigation and the existing reader design.
7. Keep the current static PWA and Cloudflare hosting model; no database or CMS.

## 3. Recommended target structure

```text
scriptures.js                         # small Scripture reader runtime; loaded on first Scripture visit
data/scriptures/
  index.json                          # small collection/chapter catalogue and data paths
  library-reference.json              # topics, glossary and story summaries
  shared-passages.js                  # existing canonical shared Gita verse source (retain for now)
  bhagavad-gita/
    passages.json                     # Gita-specific meaning/reflection/source records, keyed by stable passage ID
    chapter-01.json                   # 47 full Chapter 1 verse/study records
  upanishads/
    passages.json                     # currently selected Isha and Katha passages
```

This is a proposed initial structure, not a commitment to create empty files for collections without content.

### File responsibilities

**`index.json`**
- Collection ID, title, subtitle, symbol, description and availability state.
- Bhagavad Gita's 18 chapter numbers and bilingual chapter titles.
- Data paths for each collection's selected-passage file and any independently loaded chapters.
- No verse text or long explanations.

**`library-reference.json`**
- Shared topic metadata and links to stable passage IDs.
- Glossary entries.
- Story summaries and source labels.
- Telugu descriptions associated with this shared library metadata.
- Loaded when the Scripture landing page needs these sections, not at general app startup.

**`shared-passages.js`**
- Retain the four canonical shared Gita verse records already used by Home Daily Wisdom.
- Do not duplicate their Sanskrit, IAST or Telugu transliteration in collection files.
- A future conversion to JSON may be considered separately, but it is not required for this architecture step.

**`bhagavad-gita/passages.json`**
- Keep the Scripture-specific Telugu/English meaning, reflection, reference and source fields for the four selected Gita passages.
- Refer to the canonical verse record using the same stable ID.
- Chapter/topic/bookmark views resolve the verse from the canonical source and the explanation from this collection record.

**`bhagavad-gita/chapter-01.json`**
- Store all 47 existing Chapter 1 verse records together because a user normally browses this chapter as a unit.
- Each record includes stable chapter/verse identity, Sanskrit source, speaker, Telugu title/label, word meanings, simple meaning, detailed explanation, practical reflection and reviewed English equivalents where present.
- Preserve the current state of incomplete English explanations; do not manufacture translations to fill missing fields.
- Keep the existing Telugu transliteration helper as reader logic unless a separately reviewed source-quality decision requires authored transliterations.

**`upanishads/passages.json`**
- Group the two currently selected Upanishad passages because this is a small related set.
- Retain their individual IDs, Sanskrit, IAST, Telugu transliteration, meaning, reflection and source reference.
- If one Upanishad later grows into a substantial chapter collection, it can gain its own independently loaded files without changing the stable passage IDs.

## 4. Runtime and loading model

### A. Lazy-load the Scripture reader itself

Remove the normal startup script inclusion for `scriptures.js`. Add an explicit loader owned by the app navigation layer:

- First entry into the Scripture category, a Scripture deep link, or a Home Daily Wisdom “Read in Scriptures” link loads the reader runtime once.
- Concurrent route requests share one in-flight promise.
- A failed script load clears the promise so a later attempt can retry.
- After the runtime loads, the original route is rendered; do not silently fall back to the Scripture landing page.
- Language changes and browser back/forward navigation continue to resolve the current route through the loaded reader.
- Use an explicit public interface such as `window.TattvaScriptures.init({ navigate, main, language })` rather than relying on the current implicit global-function wrapping and monkey-patching of `navigate`, `renderCategory` and `renderItem`.

The reader runtime owns rendering, presentation, route interpretation, bookmark actions, progress updates and language-aware UI. It does not own the verse or chapter content.

### B. Lazy-load data by access pattern

- Opening the Scripture landing page loads the small collection index and shared library-reference data.
- Opening Bhagavad Gita loads its small collection passage catalogue; Chapter 1 data is fetched only when Chapter 1 is opened.
- Opening Upanishads loads its small grouped passage file.
- Opening a selected passage loads only the owning collection data plus the shared canonical verse record when applicable.
- Topic and bookmark views resolve only the passage records they need. If a bookmarked record belongs to a collection not yet loaded, load that collection on demand.
- A per-file Promise cache prevents duplicate requests and allows retry after failure.
- Do not fetch all 18 future Gita chapter files in advance.

### C. Offline and service-worker behavior

- Keep the reader runtime out of mandatory app-shell files; cache it after its first successful load.
- Keep the small Scripture index, the small shared library-reference file, and the canonical shared-passage source as optional installation pre-cache resources. The reference file is required to render the Scripture landing page offline on first entry; selected collection and chapter passage files remain first-use cached.
- Do not pre-cache all chapter and collection content at install, because that would undermine collection/chapter-level first-use loading.
- Route `/data/scriptures/` content through the service worker's cache-first-with-network-fallback strategy. A collection/chapter file becomes available offline after it has been successfully fetched and cached.
- Clearly distinguish “previously opened content works offline” from “every Scripture is available offline before first opening.”
- Advance the service-worker cache version and update asset references when implementation is approved.

## 5. Stable data contract

Use stable IDs, not display titles, as keys. A collection passage record should conceptually follow this shape:

```json
{
  "id": "gita-2-47",
  "canonicalPassageId": "gita-2-47",
  "reference": "Bhagavad Gita · 2.47",
  "chapter": 2,
  "meaning": {
    "te": "Existing approved Telugu meaning",
    "en": "Existing approved English meaning"
  },
  "reflection": {
    "te": "Existing Scripture-specific Telugu reflection",
    "en": "Existing Scripture-specific English reflection"
  },
  "source": "Existing source reference"
}
```

This is an illustrative shape only. Actual migration must preserve existing content and can use the current field names if that reduces risk. Missing language fields remain explicitly missing rather than being filled with guessed translations.

For Chapter 1, use a chapter-level object with a stable chapter ID and an ordered `verses` array. Each verse record must have a stable verse number and preserve all existing authored fields.

## 6. Migration sequence

**CONTENT-02C-1 — Contract and baseline**
- Approve file boundaries, runtime interface, route behavior and offline policy.
- Capture the current route list, localStorage keys, passage IDs, chapter-one verse count and language behavior.

**CONTENT-02C-2 — Extract data without changing the reader**
- Create the index, library-reference file, Gita selected-passage data, Chapter 1 data and Upanishad grouped data.
- Compare every extracted record against the existing source.
- Keep the old reader behavior in place during this stage; no visual redesign.

**CONTENT-02C-3 — Introduce collection data loading**
- Add the per-file loader/cache and migrate renderers to consume the new records.
- Preserve shared passage resolution and context-specific reflections.
- Validate topic, glossary, story, bookmark and continue-reading references.

**CONTENT-02C-4 — Lazy-load the reader runtime**
- Integrate the explicit Scripture runtime interface with app navigation.
- Support category entry, direct deep links, Daily Wisdom links, language changes and browser back/forward.
- Remove the eager `scriptures.js` startup inclusion only after all entry paths work.

**CONTENT-02C-5 — Cache, regression and close-out**
- Add the data directory to cache-first routing and only the approved small files to optional pre-cache.
- Validate online first-load, repeat-load, offline access to previously opened content, cache update behavior and iPhone navigation.
- Remove superseded embedded data only after source comparisons and device regression checks pass.

## 7. Risks and safeguards

| Risk | Safeguard |
|---|---|
| Direct Scripture links fail before the runtime loads | Centralize route interception and test cold-start deep links. |
| Browser back/forward or language switching renders stale content | Keep one route resolver and re-render the current hash after data/runtime readiness. |
| Bookmarks/progress are lost | Preserve both existing localStorage keys and all passage IDs. |
| Shared Gita verses become duplicated again | Keep canonical verse text in the shared source; collection records carry only explanations and references. |
| Telugu/English/Hybrid content changes accidentally | Structural extraction only; compare exact source fields and keep missing translations missing. |
| Chapter 1 study material is incomplete in English | Preserve the current incompleteness and existing notice; do not generate unreviewed translations. |
| Offline behavior is overstated | Promise offline access only for files already cached, unless an explicit pre-cache policy is approved. |
| One large migration makes regression difficult | Migrate in the five stages above, with independent validation and commits. |

## 8. Explicit decisions requested before implementation

Recommended defaults:

1. **Reader runtime:** Load `scriptures.js` on first Scripture visit, not app startup.
2. **Data format:** JSON for collection/chapter data; retain the existing shared-passage JS file in the first migration.
3. **Gita boundary:** One selected-passage file plus one Chapter 1 file; future chapters added as independent files when authored.
4. **Upanishad boundary:** One grouped selected-passages file for the current two entries.
5. **Reference material:** One small shared file for topics, glossary and stories.
6. **Offline policy:** Cache small index/shared records during install; cache collection/chapter data on first successful access, not all at install.
7. **Migration style:** Data extraction first, runtime integration later; preserve all current route hashes, IDs, UI and local state.

No application code or devotional content was changed for this proposal.


## 9. Approval and CONTENT-02C-1 baseline (24-Dec-2026)

The seven recommended architecture defaults in section 8 were approved by the project owner. They are the working implementation baseline and may be revised later if implementation or device testing reveals a better approach. Work remains on the `development` branch; `main` is not to be changed without explicit approval.

### Approved defaults

1. Lazy-load the Scripture reader runtime on first Scripture entry, including direct Scripture deep links and Home Daily Wisdom passage links.
2. Use JSON for collection and chapter content; retain `data/scriptures/shared-passages.js` as the canonical source for the four shared Gita passages in the first migration.
3. Separate Bhagavad Gita selected passages from Chapter 1's 47-verse study content. Future chapter content should be added as independently loadable chapter files when authored.
4. Keep the current two selected Upanishad passages together in one collection file.
5. Keep the current topics, glossary and stories in one shared reference-data file.
6. Cache the small Scripture index and canonical shared-passage source as approved install resources; cache collection/chapter files on first successful access rather than pre-caching every future chapter.
7. Extract and validate data before changing reader runtime loading or navigation.

### Captured source baseline

| Baseline item | Observed value |
|---|---|
| Branch | `development` |
| Scripture reader/data source | `scriptures.js` — 121,226 characters at baseline |
| Main app source | `app.js` — 195,499 characters at baseline |
| Collection records | 6 |
| Bhagavad Gita chapter metadata records | 18 |
| Selected Scripture passage records | 6 (4 Gita passages + 2 Upanishad passages) |
| Bhagavad Gita Chapter 1 study verses | 47 |
| Topic records | 8 |
| Glossary records | 8 |
| Story records | 4 |
| Persistent Scripture state keys | `tattva-scripture-progress`, `tattva-scripture-bookmarks` |
| Canonical shared passage source | `data/scriptures/shared-passages.js` (Gita 2.47, 2.48, 6.5, 2.14) |

### Existing route contract

The current reader recognizes these route patterns and aliases; preserve them during migration:

- `#category/scripture` — Scripture landing page.
- `#item/{collectionId}` — legacy collection-entry alias.
- `#scripture-text/{collectionId}` — collection overview.
- `#scripture-chapter/{chapterNumber}` — Gita chapter page.
- `#scripture-gita1/{verseNumber}` — individual Chapter 1 verse.
- `#scripture-selected-verses/{chapterNumber|all}` — selected Gita passages.
- `#scripture-passage/{passageId}` — individual selected passage.
- `#scripture-topic/{topicId}` — topic view.
- `#scripture-story/{storyId}` — story view.
- `#scripture-bookmarks` — saved passages.
- `#scripture-glossary` — glossary.

### Integration and language baseline

- `index.html` currently loads `language.js`, then the canonical shared passage source, then `app.js`, then `scriptures.js`. The reader is therefore currently eager-loaded after the main app.
- The Scripture module currently wraps/overrides app navigation and category/item renderers. CONTENT-02C-4 should replace this implicit integration with the approved explicit runtime interface only after data extraction and loader validation.
- Existing language profiles are Telugu (`te`), English (`en`) and Hybrid (`hybrid`). Preserve the current content-language resolution, interface localization, and intentional gaps in English Chapter 1 commentary; do not invent translations during extraction.
- The reader's progress and bookmark keys must remain unchanged, and existing passage IDs must remain stable.
- Upanishad passage content appears in both the Scripture reader and Home Daily Wisdom with context-specific meanings/reflections. Keep those context-specific explanations distinct; do not collapse them merely because the passage ID or source verse is shared.

### CONTENT-02C-1 status

Baseline capture and contract definition are complete. This stage changed documentation only; no application code, reader behavior, routes, or devotional content were modified. The next stage is CONTENT-02C-2: extract the approved data files and perform exact source-to-output comparisons before changing the reader.


## 10. CONTENT-02C-2 — Data extraction (24-Dec-2026)

The approved data boundaries have been extracted into five JSON files on `development` without changing the current reader or app loading behavior:

| New file | Extracted content | Size |
|---|---|---:|
| `data/scriptures/index.json` | 6 collection records, 18 Gita chapter metadata records, and Telugu collection descriptions | 3,693 chars |
| `data/scriptures/library-reference.json` | 8 topics, 8 glossary entries, 4 story summaries, and their Telugu descriptions | 5,946 chars |
| `data/scriptures/bhagavad-gita/passages.json` | 4 selected Gita passage records (context-specific meanings/reflections; canonical verse text remains in shared source) | 3,448 chars |
| `data/scriptures/bhagavad-gita/chapter-01.json` | All 47 Chapter 1 verses, labels, speakers, Sanskrit text, Telugu study material and existing English study material | 49,187 chars |
| `data/scriptures/upanishads/passages.json` | Both selected Upanishad passage records, including their Telugu transliterations | 2,406 chars |

### Extraction integrity checks

- Parsed the existing JavaScript literal data declarations and generated the JSON files from those values; no explanatory text was rewritten or translated.
- Re-fetched all five committed JSON files and compared their parsed structures against the original source declarations. All 10 comparisons passed: collection metadata, chapter metadata, collection descriptions, topics, glossary, stories, shared reference descriptions, Gita selected passages, all Chapter 1 verse records, and Upanishad selected passages.
- Confirmed all 47 Chapter 1 records are aligned across verse numbers, labels, Sanskrit and Telugu study arrays.
- Confirmed the existing English Chapter 1 study content is present for 10 verses only. The remaining entries are represented as missing/null data; no translations were invented.
- Confirmed all four selected Gita passage IDs still match the canonical shared-passage IDs in `data/scriptures/shared-passages.js`.
- The current `scriptures.js`, `app.js`, `index.html`, and `service-worker.js` loading paths remain unchanged. The new JSON files are not yet consumed by the application; runtime integration belongs to CONTENT-02C-3 and CONTENT-02C-4.

### Scope and status

CONTENT-02C-2 extraction and exact structural comparisons are complete. This stage adds data files only; it does not remove or modify the original embedded data, change routes, alter local storage, change language behavior, or change service-worker caching. The old embedded data remains the active runtime source until the collection loader is implemented and validated. No device testing or offline behavior is claimed at this stage.


## 11. CONTENT-02C-3 — Collection data loading (24-Dec-2026)

The Scripture reader now consumes the extracted JSON data through a dedicated loader while retaining its current visual renderer and route names.

### Loader and data behavior

- Added `data/scriptures/loader.js` with per-file Promise caching, in-flight request reuse, and cache-entry removal after a failed fetch so a later request can retry.
- The reader loads `index.json` and `library-reference.json` when entering Scripture. The landing-critical index and reference file are optional service-worker pre-cache resources so the Scripture landing page can be opened offline after installation.
- Bhagavad Gita selected passage data is fetched only for selected-verse, chapter, topic, bookmark, or individual-passage views that need it.
- Bhagavad Gita Chapter 1 is fetched only when Chapter 1 or one of its individual verses is opened. No future chapter files are requested.
- Upanishad selected passages are fetched only when the Upanishad collection, a linked topic, a bookmarked passage, or an individual Upanishad passage requires them.
- Home “Continue reading”, topic and bookmark views load only the passage collection(s) needed to resolve their referenced IDs.
- The four Gita verse/transliteration records are hydrated from the existing canonical shared-passage source; context-specific Telugu/English meanings and reflections remain in the collection passage records.
- Existing collection IDs, passage IDs, route hashes, bookmark key, progress key and language-resolution code are preserved. The category catalogue is populated after the index loads so legacy collection deep links continue to resolve.

### Cache and asset behavior

- Added the small Scripture data loader to the app shell.
- Added the Scripture index and shared library-reference JSON to optional install pre-cache resources. Passage and chapter files are not pre-cached.
- Added `/data/scriptures/` to the service worker's cache-first content path, caching files on first successful access.
- Updated the Scripture reader asset to `scriptures.js?v=20261224-3` and advanced the service-worker cache to `tattva-shell-v159`.

### Static validation

- JavaScript syntax checks passed for the Scripture reader, data loader and service worker.
- Loader behavior checks passed: landing data requests only index/reference, repeated landing requests reuse cached data, a non-existent future chapter does not trigger a fetch, Gita and Upanishad passages load from their own files, and a failed request is retried successfully on the next call.
- Confirmed the reader no longer embeds the original passage arrays or Chapter 1 verse/study arrays. `scriptures.js` decreased from 121,226 to 51,146 characters (about 58% smaller); the remaining file contains reader/rendering and UI localization logic.
- Confirmed asset versions, script load order, service-worker cache version, landing-data pre-cache entries and cache-first content routing are aligned.

### Scope and remaining work

CONTENT-02C-3 is complete by static source validation. The Scripture runtime is still loaded eagerly at startup at this stage; lazy-loading the runtime itself is CONTENT-02C-4. No iPhone visual/device, live network timing, deployment, or offline-device test has been performed. The original embedded data was removed only after exact extraction comparisons passed; the extracted JSON files are now the reader's data source.


## 12. CONTENT-02C-4 — Lazy-load the Scripture reader runtime (24-Dec-2026)

The Scripture reader is no longer a parser-blocking script included in `index.html`. The app navigation layer now loads it the first time a Scripture route is requested.

### Runtime loading behavior

- Removed the eager `scriptures.js` script tag from `index.html`.
- Added a small route detector in `app.js` for `#category/scripture`, all `#scripture-*` routes, and the six legacy `#item/{collectionId}` aliases.
- On the first Scripture route, the app injects `scriptures.js?v=20261224-4` dynamically. Concurrent requests share one in-flight load promise; the most recent pending Scripture navigation is resumed after the runtime initializes.
- After loading, the existing Scripture runtime wraps the existing app navigation and render functions as before. The runtime's collection data loading remains separate and lazy by route.
- If the runtime request fails or the reader does not initialize, the pending route is cleared and a localized error message is shown. A later user navigation can retry the load.
- Non-Scripture navigation cancels a pending Scripture route while the runtime is still loading.

### Cache and shell behavior

- The Scripture runtime was removed from service-worker install pre-cache. It is fetched on first Scripture entry and then stored by the existing network-first app-resource path for repeat/offline use.
- The small Scripture data loader remains in the app shell; the index and shared library-reference files remain optional pre-cache resources. Passage/chapter JSON files remain first-use cached.
- Updated `app.js` to `app.js?v=20261224-5` in both `index.html` and the service-worker core list. Advanced the service-worker cache to `tattva-shell-v160`.

### Static validation

- JavaScript syntax checks passed for `app.js`, `scriptures.js`, the Scripture data loader and `service-worker.js`.
- Confirmed `index.html` no longer includes `scriptures.js`, the runtime is not in service-worker pre-cache, and the dynamic runtime path/version is present in `app.js`.
- Exercised the runtime loader helper with a mocked script element: concurrent calls reused the same promise and the runtime was marked ready only after the load callback found the expected reader interface.
- Confirmed the route detector recognizes Scripture landing, passage, and legacy collection routes without intercepting unrelated items such as the Ayyappa Pooja item.
- Confirmed the app asset versions match between `index.html` and the service-worker core list.

### Scope and remaining work

CONTENT-02C-4 is complete by static and mocked-loader validation. The complete user journey still requires device regression: cold-start Scripture deep links, category entry, Home Daily Wisdom links, back/forward navigation, language switching, bookmarks, first-use online loading, and offline repeat access after the runtime and data have been cached. No deployment or iPhone visual test is claimed.

## 13. CONTENT-02C-5 — Static regression and cache review (25-Dec-2026)

The source-level close-out review passed. The review re-parsed the extracted JSON records, checked stable passage IDs and canonical Gita references, inspected the runtime/data loading paths, checked the service-worker pre-cache and cache-first boundaries, and ran JavaScript syntax checks for the app, Scripture runtime, Scripture data loader and service worker.

### Confirmed source-level results

- Six collection records and 18 Bhagavad Gita chapter-title records are present in the index.
- Shared library references contain 8 topics, 8 glossary records and 4 story summaries.
- Collection files contain 4 selected Gita passages, all 47 Chapter 1 verses and 2 selected Upanishad passages.
- The Scripture runtime is not an eager script in index.html and is not part of the service-worker install pre-cache. The app loads it on the first matching Scripture route.
- The small Scripture index and library-reference files are optional install resources. Collection and chapter files are not pre-cached and are cached on first successful access through the /data/scriptures/ cache-first route.
- The data loader reuses in-flight/cached promises and clears failed requests to permit retry. Existing bookmark/progress storage keys and route-staleness protection remain in the reader source.
- JavaScript syntax checks passed for app.js, scriptures.js, data/scriptures/loader.js and service-worker.js.
- Reader source size is 51,146 characters against the 121,226-character pre-extraction baseline, approximately 58% smaller. This does not establish a measured startup-time improvement.

### Integration note

The current lazy-loaded reader retains the established compatibility wrappers around the app's navigation and rendering functions. The proposal's possible explicit TattvaScriptures.init() boundary was not added as part of this migration; replacing the wrappers would be a separate integration refactor and is not required to complete the data extraction and lazy-loading objective.

### Remaining device verification

The following still require the user's deployed PWA/device check: cold-start Scripture deep links, normal category entry, Home Daily Wisdom links, browser back/forward, Telugu/English/Hybrid switching, bookmark and progress persistence, first-use online fetches, repeat access, offline access to previously opened content, and service-worker update/cache refresh. No iPhone, live browser, deployment or offline-device test is claimed by this source review.

**CONTENT-02C-5 status:** Source-level regression and cache review complete; real-device verification remains pending.
