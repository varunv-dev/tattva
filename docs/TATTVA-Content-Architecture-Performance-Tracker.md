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
- [x] **CONTENT-01D — Shared loading behavior:** A shared branded full-screen loader now appears only for asynchronous waits that exceed 140 ms, covering the principal lazy content/runtime loaders. Cache hits avoid a brief flash; existing error messages remain available on failure. See implementation note 4I; device verification pending.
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
- [x] **Device regression verification:** User confirmed on-device checks for Daily Scripture Wisdom, all four shared Gita passages, both Upanishad entries, Telugu/English/Hybrid language profiles, and Scripture reader display/navigation.

## 4C. CONTENT-02B — Daily Mantras grouped sources

- [x] **CONTENT-02B — Grouped source extraction:** Split the original 15 entries into three files: daily prayers (4 entries), Gayatri mantras (9 entries), and Hanuman stotrams (2 entries). Entry IDs, source markup, order within each group, and devotional text are preserved.
- Replaced the single aggregate loader with a group-specific loader. Daily prayer menu opens only the daily file; Gayatri and Hanuman lists load only their own group; opening an individual entry fetches only its owning group.
- Added per-group in-session promise caching and retry behavior after failed fetches. The three files are independently included in optional service-worker pre-cache resources and use the existing content cache-first route.
- Removed the old aggregate source after updating all reader references. Advanced the app asset to app.js?v=20261224-4 and service-worker cache to tattva-shell-v156.
- [x] Static source checks: all 15 IDs appear once in the grouped files, the original entry markup/text matches the source extraction, loader references resolve to the correct group, and service-worker/index asset versions align.
- [x] **Device regression verification:** User confirmed on-device checks for all four Daily Prayers, all nine Gayatri mantras, both Hanuman stotrams, individual reader content, back navigation, and repeat offline access after the content had been loaded.

## 4D. CONTENT-02C — Scripture architecture design

- [x] **CONTENT-02C — Current-state audit and architecture proposal:** Documented the current combined Scripture runtime/data module, collection/chapter content boundaries, stable route and local-state contracts, proposed JSON file layout, explicit lazy-loading interface, service-worker/offline strategy, migration stages and risks in `docs/TATTVA-Scripture-Content-Architecture-Proposal.md`.
- Design only: no application code, reader behavior or devotional content was changed.
- [x] **Architecture approval:** User approved all seven recommended defaults on 24-Dec-2026; they are working defaults and may be revised if implementation or device testing warrants.
- [x] **CONTENT-02C-1 — Baseline and data contract:** Captured source sizes, collection/chapter/passage/reference counts, route patterns, local-storage keys, shared Gita source, script load order, and Telugu/English/Hybrid language behavior in the proposal. Documentation only; no application code or devotional content changed.
- [x] **CONTENT-02C-2 — Data extraction:** Created the five approved JSON data files for the Scripture index, shared library references, Gita selected passages, Gita Chapter 1, and Upanishad selected passages. All 10 structural comparisons against the original embedded source passed, including all 47 Chapter 1 verse records. The existing English Chapter 1 study material remains limited to 10 verses; no translations were invented. Runtime still uses the original embedded data; app loading and service-worker behavior are unchanged.
- [x] **CONTENT-02C-3 — Collection data loading:** Added the cached Scripture JSON loader and migrated the existing reader to load index/reference, Gita selected passages, Gita Chapter 1, and Upanishad passages only when their routes need them. Home continue-reading, topics and bookmarks resolve only the required passage groups. Exact extraction comparisons and static loader/route/cache checks passed. Scripture runtime remains eager-loaded until CONTENT-02C-4.
- [x] **CONTENT-02C-4 — Lazy-load Scripture runtime:** Removed the eager `scriptures.js` script from `index.html`; the app now injects the reader on the first Scripture route, shares concurrent load requests, resumes the pending route after initialization, and permits retry after failure. Removed the runtime from install pre-cache so it is cached after first successful use. Updated app.js to `20261224-5` and service-worker cache to `tattva-shell-v160`. Static syntax, route-detection and mocked loader checks passed.
- [x] **CONTENT-02C-5 — Static regression and cache review:** Re-checked route detection, first-use runtime loading, collection/chapter data loading, route-staleness guard, bookmark/progress keys, language-change navigation hook, and service-worker cache paths. Parsed all five extracted JSON files and verified collection, chapter, topic, glossary, story, Gita passage, Chapter 1 verse, and Upanishad passage records. JavaScript syntax checks passed.
- [x] **Device regression verification:** User confirmed the Scripture checks on device, including Bhagavad Gita Chapter 1, both Upanishad passages, bookmark and reading-progress persistence, Telugu/English/Hybrid language switching, and offline access after first successful load.

### CONTENT-02C implementation and review notes

- Scripture reader runtime is dynamically loaded only when a Scripture route is entered. Non-Scripture startup no longer downloads or evaluates `scriptures.js`.
- The small loader and landing metadata remain in the shell/pre-cache; selected collection/chapter JSON and the reader runtime are cached after first successful access.
- `scriptures.js` reduced from 121,226 to 51,146 characters after removing embedded collection and verse data (approximately 58% smaller). This is a source-size comparison, not a measured startup-time benchmark.
- Integration remains compatible with the existing reader wrappers around `navigate`, `renderCategory`, and `renderItem`; the separate `TattvaScriptures.init()` interface described as a possible future boundary was not introduced during this migration.
- No live deployment, browser automation, or performance benchmark is claimed by this source review. The device regression checks above are based on the user's confirmation.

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

## 4E. CONTENT-02D — Bhajan architecture review

- [x] **CONTENT-02D — Current-state review and architecture decision:** Re-audited the six deity-wise ES modules on development. Confirmed 19 song records, 19 unique existing IDs, title/lyrics template-literal structure, dynamic import by selected deity, and per-collection in-session promise caching.
- **Decision:** Retain the six deity-wise modules. Do not split individual songs into separate files or combine the collections. Preserve Telugu lyrics, stanza spacing, current stable IDs, and the existing reader presentation.
- The six modules remain optional service-worker install resources. This means the app imports only the selected collection at runtime, while successful service-worker installation can still download all six for offline availability. This trade-off is intentional and documented; no cache policy change was made.
- **Follow-up observation:** `loadBhajanSource()` retains a rejected dynamic-import promise in its cache. The displayed retry state may therefore not recover within the same session after an import failure. Record a small cache-eviction-on-rejection fix as a separate loader-resilience task; it does not require a content architecture change.
- No devotional content, application code, asset versions, service-worker behavior, or UI was changed for CONTENT-02D. Device-level loading/offline verification remains part of the broader content performance workstream.

## 4F. Bhajan loader resilience fix

- [x] **Rejected-import cache eviction:** Updated `loadBhajanSource()` so a failed dynamic import removes its own cached promise from `bhajanDataCache`. Re-entering the Bhajan collection can therefore initiate a fresh import instead of receiving the same permanently rejected promise.
- The rejection is still propagated to the existing reader error state. Successful imports remain cached for the current session.
- Added an identity guard before deleting the cache entry, preventing an older failed request from clearing a newer request for the same collection.
- No retry button, reader layout, lyrics, collection IDs, or devotional content was changed. The existing error message still invites the user to retry by leaving and reopening the collection.
- Updated the app asset reference to `app.js?v=20261224-6` and aligned the service worker core resource. Advanced the shell cache from `tattva-shell-v160` to `tattva-shell-v161`.
- Static source review confirms the failure path now evicts only its own promise and the success path retains the resolved promise. Device/network-failure simulation has not been performed; verify a failed collection load followed by a successful retry when practical.

## 4G. Bhajan lyrics scrolling regression fix

- [x] **Individual lyrics reader vertical scrolling:** Source audit found that the Bhajan reader reuses the shared `.mantra-reading-page` shell, whose `height:100dvh` and `overflow:hidden` layout also constrains `.mantra-reader-content`. The Bhajan lyrics content had no dedicated scrollable region, so long lyrics were clipped on mobile.
- Updated only the Bhajan reader content container to allow vertical scrolling with `overflow-y:auto`, preserve horizontal clipping, enable iOS momentum scrolling, and contain overscroll. The header, invocation, text-size controls, and lyrics scroll together as one page.
- No changes to Mantra/Stotram readers, Bhajan content, reader controls, or navigation.
- Updated the stylesheet URL to `styles.css?v=20261225-1`, aligned the service-worker core asset, and advanced the shell cache from `tattva-shell-v161` to `tattva-shell-v162`.
- **[x] Device verification:** User confirmed the individual Bhajan lyrics page now scrolls correctly after the fix. This closes the reported mobile scrolling regression.


## 4H. Navigation flicker and Daily Wisdom Scripture link fix (25-Dec-2026)

- [x] **Back-navigation flicker source correction:** Removed the shared `.inner-page` 240 ms fade/translate entrance animation. SPA navigation replaces the rendered page content, so the animation replayed on every return to a parent reader/list and appeared as a brief screen blink. The page layout, scroll reset, reader scrolling, and navigation history behavior are unchanged.
- [x] **Daily Wisdom Scripture shortcut:** The always-loaded app now assigns the currently rendered Daily Wisdom passage ID to the shortcut and handles its click before the lazy Scripture module is loaded. It routes through the existing `navigate()` function, which loads the Scripture runtime on first use and then opens the selected passage. The handler stops later document click listeners for this button to avoid duplicate history entries once the Scripture module is active.
- The Scripture module and devotional content were not modified. Existing Daily Wisdom rotation and Scripture lazy-loading behavior remain in place.
- Updated `styles.css?v=20261225-2` and `app.js?v=20261225-1`; aligned the service-worker core resources and advanced the shell cache from `tattva-shell-v162` to `tattva-shell-v163`.
- Static validation: app.js and service-worker.js parse successfully; the shared entrance animation is absent; the Daily Wisdom button receives the active passage ID and is handled by the eager app shell; index and service-worker asset versions match.
- **Device verification pending:** Confirm the one-time back-navigation blink is gone across Bhajans, Pooja Vidhanam, and Scriptures, and confirm Daily Wisdom opens the correct current passage on first use and after the Scripture reader has already been opened.


## 4I. Branded full-screen content loading state (25-Dec-2026)

- [x] Added a shared full-screen loading surface for genuine asynchronous content waits. It uses the existing `assets/tattva-app-icon.png` directly; the source icon pixels, Om/lotus artwork, proportions, and asset are unchanged.
- The loader uses a restrained breathing treatment around the original app icon, a small spinner, and a midnight-blue background in Dark Mode. Light Mode uses the existing TATTVA light surface. Reduced-motion preferences disable the animations.
- A 140 ms reveal threshold prevents a loading-screen flash for in-memory and fast service-worker cache hits. A shared task counter keeps the screen visible until concurrent content requests finish and always dismisses it on success or failure.
- Integrated tracking with first-use Scripture runtime and Scripture JSON loading, Pooja index and section loading, Daily Mantra groups, shared mantra files/index, and Bhajan module imports. Existing inline error/retry messages remain in place on failure; navigation targets and devotional content are unchanged.
- Updated `app.js?v=20261225-2`, `styles.css?v=20261225-3`, and service-worker cache to `tattva-shell-v164`; aligned the service-worker core asset paths. The existing app icon was already in the service-worker optional resource list.
- Static source checks: confirmed the shared helper, all targeted loader integrations, the exact manifest app-icon path, Light/Dark theme selectors, reduced-motion handling, and index/service-worker asset and cache-version alignment. Runtime JavaScript parsing and device behavior remain to be verified in the deployed PWA.
- **Device verification pending:** Test cold first access and repeat cached access for Scriptures, Pooja, Bhajans, Daily Mantras, and shared mantra content; verify the homepage is never exposed beneath the loader, and confirm the loader dismisses on both successful and failed requests.


## 4J. Home screen section order refinement (25-Dec-2026)

- [x] Reordered the existing home sections after Today's Panchangam to: Today's Sankalpam → Continue Your Sadhana → Explore by Intention → Explore TATTVA.
- Only the three existing section blocks were moved in `index.html`. Their markup, IDs, copy, controls, styles, and behavior were preserved.
- Bumped the service-worker shell cache version so the updated home document is picked up on the next app update.
- Device verification pending: confirm the visual order and that all three sections retain their existing interactions and responsive layout.

## 4K. Home screen section heading size refinement (25-Dec-2026)

- [x] Reduced only the five primary home section headings—Today's Panchangam, Today's Sankalpam, Continue Your Sadhana, Explore by Intention, and Explore TATTVA—from 24px to 21px.
- The change is scoped to those five home section headings. Other headings, body text, spacing, section content, and interactions are unchanged.
- Updated the stylesheet URL to `styles.css?v=20261225-4`, aligned the service-worker core asset, and advanced the shell cache from `tattva-shell-v165` to `tattva-shell-v166`.
- Static source checks passed: all five scoped selectors set 21px, the existing general home-heading rule remains 24px for other headings, and `index.html`/service-worker stylesheet paths plus shell cache version align. Device verification pending: confirm the five headings look balanced in Light and Dark Modes and that unrelated headings retain their previous size.

## 4L. Today's Sankalpam heading placement consistency (25-Dec-2026)

- [x] Moved the existing Today's Sankalpam heading and Om symbol above the bordered Sankalpam content card, matching the visual hierarchy used by the other home sections.
- Preserved the heading ID, localized title target, Telugu and English Sankalpam text, and their IDs. Only the heading/card structure and corresponding scoped styles changed.
- Updated the stylesheet URL to `styles.css?v=20261225-5`, aligned the service-worker core asset, and advanced the shell cache from `tattva-shell-v166` to `tattva-shell-v167`.
- Device verification pending: confirm the heading sits outside the card and aligns with neighboring section headings in Light and Dark Modes.

## 4M. Panchangam monthly calendar default state (25-Dec-2026)

- [x] Changed the monthly calendar's initial state to collapsed so the selected-date Panchangam details receive more visible space on first opening.
- The existing expand/collapse control, month navigation, date selection, and Today action are preserved; expanding the calendar remains available whenever users need to change dates.
- Updated the app script URL to `app.js?v=20261225-3`, aligned the service-worker core asset, and advanced the shell cache from `tattva-shell-v167` to `tattva-shell-v168`.
- Static source verification pending; device verification pending: confirm the calendar starts closed, expands/collapses correctly, and date selection refreshes Panchangam details in Light and Dark Modes.


## 4N. Cold-start branded splash and first-paint correction (25-Dec-2026)

- [x] Made the existing TATTVA loading surface visible from the initial HTML rather than waiting for the external stylesheet and app JavaScript. Added minimal critical head styles for the light/dark page background and branded splash, so the browser has a non-white first-paint surface while the full stylesheet and app initialize.
- Reused the existing app icon and wordmark treatment; no image asset or devotional content changed. The splash respects the saved Dark Mode preference through the existing early body-class script and honors reduced-motion preferences.
- Added a startup-ready gate to the shared loading helper. The initial splash is dismissed after the first app navigation has had two animation frames to render, but remains visible if startup content requests are still active. The existing 140 ms threshold for later content loads is retained, including concurrent-task and failure cleanup behavior.
- Updated `app.js?v=20261225-4`, aligned the service-worker core asset, and advanced the shell cache from `tattva-shell-v168` to `tattva-shell-v169`.
- Static source checks: exact startup markup/helper integration and index/service-worker asset/cache alignment reviewed. Browser runtime parsing, cold-start timing, and Light/Dark Mode device verification remain pending; no numeric startup improvement is claimed.


## 4O. Cold-start splash dismissal regression correction (25-Dec-2026)

- [x] Corrected a CSS specificity regression in the critical startup styles: the ID-level splash display rule could override the existing stylesheet's lower-specificity `[hidden]` rule, leaving the branded splash visible after startup. Added an explicit `#tattvaLoadingScreen[hidden]{display:none}` rule at the same critical level.
- The startup-ready and asynchronous-task coordination logic remains unchanged; this correction restores the intended dismissal behavior without adding a delay or changing content loading.
- Advanced the service-worker shell cache from `tattva-shell-v169` to `tattva-shell-v170` so the corrected HTML is fetched as a new shell version.
- Static verification: confirmed the critical hidden-state rule is present, the initial splash remains visible before startup, and the startup helper sets `hidden=true` after readiness when no content tasks remain. Device cold-start verification is still required.
