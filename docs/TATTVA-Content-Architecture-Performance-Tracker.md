# TATTVA Content Architecture & Performance Workstream

**Branch:** `development`  
**Status:** Hybrid architecture and reusable-content principle approved; Pooja section-level pilot and shared Ashtottara library implemented on development; device verification passed; pilot code review completed  
**Decision:** Use a hybrid content-file strategy with lazy loading and content-aware caching.

## 1. Architecture decision

TATTVA will keep devotional content separate from reader and application logic. Content is organized according to its access pattern:

- **Individual files** for substantial content that is independently opened, independently maintained, or likely to grow.
- **Grouped files** for small, closely related items that are normally loaded and maintained together.
- **Indexes/manifests** for navigation metadata and references. Indexes should remain small and must not embed the full content bodies.
- **Shared reader components** remain responsible for presentation, typography, language-aware surrounding UI, and interactions—not for owning the devotional content itself.

Do not split content into one file per tiny item by default. Avoid both giant aggregate files and unnecessary fragmentation.

## 2. Loading and caching principles

1. Load only the content needed for the current screen.
2. Do not fetch and parse an entire collection when the user opens one independent item.
3. Cache relatively static, versioned devotional content using a cache-first or stale-while-revalidate strategy where appropriate.
4. Keep application shell and frequently changing resources on a suitable revalidation/network-first strategy.
5. Preserve offline access to previously cached content.
6. Ensure content updates invalidate or replace stale cached versions deterministically.
7. Avoid showing a blocking loading state when content is already available locally; use a brief transition or skeleton only when a real wait is necessary.
8. Measure cold load, repeat load, and offline behavior before and after changes.

## 3. Current baseline observed on development

| Area | Current structure | Observation |
|---|---|---|
| Ayyappa Pooja Vidhanam | `data/ayyappa-pooja-index.json` + `data/pooja-sections/` | Small index plus 15 independently retrievable section files. Shared Ashtottara text is referenced from the canonical `data/mantras/` library. |
| Daily Mantras | `data/daily-mantras/` | Three grouped files (daily prayers, Gayatri, Hanuman) are loaded independently by access pattern. |
| Bhajans | `data/bhajans/` | Already organized as a directory of separate content modules. |
| Scriptures | `scriptures.js` | Large combined scripture data/module; review for collection-level lazy loading before splitting. |
| Service worker | `service-worker.js` | App shell and changing resources use network-first with cache fallback; the Pooja index, Pooja sections, and canonical shared mantras use cache-first with network fallback. |

This is a source-structure audit, not a measured performance benchmark. No content has been moved or rewritten as part of this decision.

## 4. Implementation work items

- [x] **CONTENT-01A — Source audit:** Confirmed the Pooja section reader fetched and parsed the full 64 KB source for every individual section. Runtime cold/repeat/offline timing remains pending device verification.
- [x] **CONTENT-01B — Pooja pilot implementation:** Added a small JSON section index and 15 independently retrievable section files; individual section views now fetch only the selected section. Original section markup is preserved byte-for-byte within each extracted section.
- [ ] **CONTENT-01C — Content cache policy:** Pooja index and section files now use cache-first delivery within the versioned app-shell cache. Broader content cache policy remains open.
- [ ] **CONTENT-01D — Shared loading behavior:** Avoid unnecessary loading messages on cache hits and provide graceful loading/error states for actual network waits.
- [ ] **CONTENT-01E — Extend selectively:** Review Mantras, Bhajans, and Scriptures using the same access-pattern criteria; split only where it improves loading, maintainability, or update isolation.
- [x] **CONTENT-01F — Content authoring and validation:** Canonical shared mantra IDs, manifest references, source-preservation rules, and Pooja-specific context ownership are documented below.
- [x] **CONTENT-01G — Regression verification:** User confirmed the Pooja pilot and the shared Ganesha, Subrahmanya, and Ayyappa Ashtottara reader checks on device. Quantitative cold/repeat load-time benchmarking remains unrecorded; broader cache refresh verification remains part of CONTENT-01C.

## 4A. Reusable content catalogue audit

- [x] **CONTENT-02 — Reusable content catalogue audit:** Completed on 24-Dec-2026. Findings and migration recommendations are documented in `docs/TATTVA-Reusable-Content-Catalogue-Audit.md`. No devotional content or app behavior was changed during the audit.


## 4B. CONTENT-02A — Canonical Bhagavad Gita passages

- [x] **CONTENT-02A — Canonical passage source:** Added data/scriptures/shared-passages.js as the single source for Gita 2.47, 2.48, 6.5, and 2.14, including Sanskrit, IAST, Telugu transliteration, and stable passage IDs.
- Home Daily Wisdom now stores only the passage ID and its context-specific Telugu/English reflections. The daily rotation order and selection calculation are unchanged.
- The Scripture reader resolves the same four passage records by ID. Its shorter Telugu/English meanings and reflections remain Scripture-specific; the Telugu transliteration is sourced from the canonical record.
- The two additional Daily Wisdom entries from the Upanishads remain unchanged and continue to use their existing local content.
- Added the shared source before app.js in the document load order; updated app/scripture asset versions and advanced the service-worker cache to tattva-shell-v155.
- [x] **Static source validation:** JavaScript syntax checked for the shared data, app, Scripture reader, and service worker. Confirmed all four IDs resolve, each Sanskrit/IAST/Telugu text has one source occurrence, script load order is correct, and index/service-worker asset versions match.
- [ ] **Device regression verification:** Pending user check of Home Daily Wisdom rotation, all four Gita passage links, both Upanishad entries, Telugu/English/Hybrid profiles, and Scripture reader display/navigation. No live iPhone or offline test is claimed.


## 4C. CONTENT-02B — Daily Mantras grouped sources

- [x] **CONTENT-02B — Grouped source extraction:** Split the original 15 entries into three files: daily prayers (4 entries), Gayatri mantras (9 entries), and Hanuman stotrams (2 entries). Entry IDs, source markup, order within each group, and devotional text are preserved.
- Replaced the single aggregate loader with a group-specific loader. Daily prayer menu opens only the daily file; Gayatri and Hanuman lists load only their own group; opening an individual entry fetches only its owning group.
- Added per-group in-session promise caching and retry behavior after failed fetches. The three files are independently included in optional service-worker pre-cache resources and use the existing content cache-first route.
- Removed the old aggregate source after updating all reader references. Advanced the app asset to app.js?v=20261224-4 and service-worker cache to tattva-shell-v156.
- [x] Static source checks: all 15 IDs appear once in the grouped files, the original entry markup/text matches the source extraction, loader references resolve to the correct group, and service-worker/index asset versions align.
- [ ] Device regression verification: pending user check of Daily Prayers, all nine Gayatri entries, both Hanuman stotrams, individual reader content, back navigation, and offline repeat access after deployment.


## 4D. CONTENT-02C — Scripture architecture design

- [x] **CONTENT-02C — Current-state audit and architecture proposal:** Documented the current combined Scripture runtime/data module, collection/chapter content boundaries, stable route and local-state contracts, proposed JSON file layout, explicit lazy-loading interface, service-worker/offline strategy, migration stages and risks in `docs/TATTVA-Scripture-Content-Architecture-Proposal.md`.
- Design only: no application code, reader behavior or devotional content was changed.
- [x] **Architecture approval:** User approved all seven recommended defaults on 24-Dec-2026; they are working defaults and may be revised if implementation or device testing warrants.
- [x] **CONTENT-02C-1 — Baseline and data contract:** Captured source sizes, collection/chapter/passage/reference counts, route patterns, local-storage keys, shared Gita source, script load order, and Telugu/English/Hybrid language behavior in the proposal. Documentation only; no application code or devotional content changed.
- [x] **CONTENT-02C-2 — Data extraction:** Created the five approved JSON data files for the Scripture index, shared library references, Gita selected passages, Gita Chapter 1, and Upanishad selected passages. All 10 structural comparisons against the original embedded source passed, including all 47 Chapter 1 verse records. The existing English Chapter 1 study material remains limited to 10 verses; no translations were invented. Runtime still uses the original embedded data; app loading and service-worker behavior are unchanged.
- [x] **CONTENT-02C-3 — Collection data loading:** Added the cached Scripture JSON loader and migrated the existing reader to load index/reference, Gita selected passages, Gita Chapter 1, and Upanishad passages only when their routes need them. Home continue-reading, topics and bookmarks resolve only the required passage groups. Exact extraction comparisons and static loader/route/cache checks passed. Scripture runtime remains eager-loaded until CONTENT-02C-4.

## 5. Content integrity requirements

- Preserve existing devotional text, mantras, stanza order, punctuation, and authored line breaks during structural/performance refactors.
- In particular, Pooja Vidhanam source content must remain unchanged. Do not translate or rewrite protected puja text as part of multilingual or performance work.
- Keep explanatory content and UI localization separate from protected source material.
- Validate every extracted section against the existing source before replacing the current loading path.

## 6. Reusable Content Principle

Devotional content that appears in more than one reader or ritual context must have one canonical source file. Context-specific pages reference that source by a stable content ID rather than copying its text.

- Canonical shared Ashtottara IDs: `ganesha-ashtottara` (referenced by the existing Vinayaka section), `subrahmanya-ashtottara`, and `ayyappa-ashtottara`.
- Registry: `data/mantras/index.json`; canonical source markup: `data/mantras/<id>.html`.
- Pooja sections keep their own headings, ritual instructions, offerings, completion notes, and Bhavam. Only the shared mantra body is externalized.
- Shared mantra source markup retains its original `<pre class="mantra">` element and Telugu text. Do not localize or rewrite protected mantra text.
- A reader resolves references through the manifest and caches the loaded canonical content for the current page session. The service worker pre-caches the shared files and serves them cache-first for offline repeat use.
- New shared content must use a stable ID, one authoritative file, and explicit references from every consuming context. Never create a second copy just to customize the surrounding ritual instructions.

## 7. Scope and constraints

- Keep the current static PWA and Cloudflare hosting model for now.
- Do not introduce a database or external CMS unless a future requirement justifies the operational cost.
- Implement and test on `development` only. Do not merge into `main` without explicit approval.
- Do not combine a content restructure with unrelated visual redesign.
- Use measured results to decide whether additional splitting or prefetching is warranted.

## 8. Completion criteria

The workstream is complete when:
- Individual content views load only the necessary payload.
- Repeat visits to static content avoid unnecessary network waits.
- Previously cached content remains usable offline.
- Content updates reliably replace stale versions.
- No devotional content changes are introduced by the refactor.
- Representative mobile performance and regression checks are recorded.


## 9. Pilot close-out review (24-Dec-2026)

- Reviewed the shared-mantra loader, Pooja section loader, and service-worker cache paths on `development` after user device verification.
- Confirmed that the manifest and canonical mantra files are loaded on demand, repeated mantra requests reuse the in-session promise, and missing/invalid shared content produces a local fallback without discarding the consuming Pooja section.
- Confirmed that the Pooja index, Pooja section files, and canonical shared mantra files are included in optional pre-cache resources and use cache-first delivery with network fallback.
- Corrected a mismatch where `index.html` referenced `app.js?v=20261224-2` while the service worker's core list still referenced `app.js?v=20261224-1`. The service-worker cache was advanced to `tattva-shell-v154` so the corrected app-shell resource is installed as a new version.
- The targeted pilot's device regression verification is recorded as passed. No numeric cold-load/repeat-load measurements were collected in this review.
- Remaining pilot follow-ups: evaluate whether the initial loading note is perceptible on cache hits; record quantitative timing if practical; validate deployment/cache refresh after the next deployment. The broader content cache policy remains outside this pilot's completed scope.


### CONTENT-02C-3 close-out

- `scriptures.js` reduced from 121,226 to 51,146 characters after removing embedded collection and verse data; rendering and UI localization remain in the reader module.
- Added `data/scriptures/loader.js` with in-flight request reuse and retry after failures. Added the Scripture index and library-reference file to optional pre-cache; collection and chapter passage data are cached on first successful access through the `/data/scriptures/` cache-first route.
- Service-worker cache is `tattva-shell-v159`; reader asset is `scriptures.js?v=20261224-3`.
- Static syntax and loader behavior checks passed. Device regression, live performance measurement, deployment and offline-device checks remain pending.

- [x] **CONTENT-02C-4 — Lazy-load Scripture runtime:** Removed the eager `scriptures.js` script from `index.html`; the app now injects the reader on the first Scripture route, shares concurrent load requests, resumes the pending route after initialization, and permits retry after failure. Removed the runtime from install pre-cache so it is cached after first successful use. Updated `app.js` to `20261224-5` and service-worker cache to `tattva-shell-v160`. Static syntax, route-detection and mocked loader checks passed. Device regression remains pending.

### CONTENT-02C-4 close-out

- Scripture reader runtime is dynamically loaded only when a Scripture route is entered. Non-Scripture startup no longer downloads or evaluates `scriptures.js`.
- The small loader and landing metadata remain in the shell/pre-cache; selected collection/chapter JSON and the reader runtime are cached after first successful access.
- The project is ready for CONTENT-02C-5 regression, cache and close-out checks. No live deployment, iPhone test, or offline-device test has been performed by the assistant.

### CONTENT-02C-5 — Static regression and cache review (25-Dec-2026)

- [x] **Source-level regression review:** Re-checked the Scripture route detector and first-use runtime loader, collection/chapter data loader, route-staleness guard, retained bookmark/progress keys, language-change navigation hook, and the service-worker cache paths.
- [x] **Data contract checks:** Parsed all five extracted JSON files. Confirmed 6 collection records, 18 Gita chapter titles, 8 topics, 8 glossary entries, 4 story records, 4 selected Gita passages, all 47 Chapter 1 verses, and 2 selected Upanishad passages. Selected passage IDs are unique, and all four selected Gita IDs resolve to the canonical shared-passage source.
- [x] **Runtime/cache policy checks:** Confirmed the Scripture reader is absent from the eager index.html script list and service-worker install pre-cache; the dynamic runtime URL is present in the app loader. The small index/reference JSON files are optional install resources, while collection/chapter JSON remains first-use cached under the /data/scriptures/ cache-first route.
- [x] **Loader and syntax checks:** Confirmed in-flight promise reuse and retry after failed JSON fetches. JavaScript syntax checks passed for app.js, scriptures.js, data/scriptures/loader.js, and service-worker.js.
- The Scripture reader source remains 51,146 characters versus the 121,226-character baseline (approximately 58% smaller). This is a source-size comparison, not a measured startup-time benchmark.
- Integration remains compatible with the existing reader wrappers around navigate, renderCategory, and renderItem; the explicit TattvaScriptures.init() interface described as a possible future boundary has not been introduced in this migration, to avoid a second integration rewrite during the data/loading migration.
- **Not yet verified:** cold-start and in-app deep-link journeys on an actual iPhone, browser back/forward, language switching in the live PWA, bookmarks/progress persistence after the refactor, first-use online loading, repeat/offline access, deployment cache refresh, and visual behavior. These remain user-device regression checks; no live browser, iPhone, deployment, or offline test is claimed.
- Main remains untouched. Current development HEAD before this documentation close-out: fcf46469cc60ea659e5afada99b13a9a041b7ca9.

## 4E. CONTENT-02D — Bhajan architecture review

- [x] **CONTENT-02D — Current-state review and architecture decision:** Re-audited the six deity-wise ES modules on development. Confirmed 19 song records, 19 unique existing IDs, title/lyrics template-literal structure, dynamic import by selected deity, and per-collection in-session promise caching.
- **Decision:** Retain the six deity-wise modules. Do not split individual songs into separate files or combine the collections. Preserve Telugu lyrics, stanza spacing, current stable IDs, and the existing reader presentation.
- The six modules remain optional service-worker install resources. This means the app imports only the selected collection at runtime, while successful service-worker installation can still download all six for offline availability. This trade-off is intentional and documented; no cache policy change was made.
- **Follow-up observation:** `loadBhajanSource()` retains a rejected dynamic-import promise in its cache. The displayed retry state may therefore not recover within the same session after an import failure. Record a small cache-eviction-on-rejection fix as a separate loader-resilience task; it does not require a content architecture change.
- No devotional content, application code, asset versions, service-worker behavior, or UI was changed for CONTENT-02D. Device-level loading/offline verification remains part of the broader content performance workstream.