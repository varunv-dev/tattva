# TATTVA Multilingual Foundation — Implementation Tracker

**Project:** TATTVA PWA  
**Branch:** `development`  
**Status:** Steps 1–6 are implemented and user-reviewed on `development`. Step 7 release-readiness review is in progress. Static PWA checks are passing; final release approval, merge and deployment have not been performed.  
**Scope:** Establish a complete, extensible language foundation without disturbing existing content, navigation, structure, visual design or user data.

## Step 6 — Regression testing

- [x] JavaScript syntax checks pass for `app.js` and `language.js`.
- [x] Shared UI dictionary validation passes with zero missing Telugu, English or Hybrid entries.
- [x] Strict content resolver checks: Telugu selects Telugu, English selects English, Hybrid selects the explicit source profile, and blank Hybrid values return `null` rather than silently falling back.
- [x] Asset references in `index.html` match the service-worker precache references.
- [x] Daily Sadhana localization audit previously reported valid: 6 groups, 24 practices, zero missing fields.
- [x] Scripture localization audit hook is present and covers collections, topics, stories, glossary, passages and all 47 Chapter 1 verses.
- [x] User checked the development app after the regression pass and confirmed it looks good.
- [x] Regression testing accepted by the user on 2026-12-23.
- [ ] Android-specific install/runtime verification when an Android device is available.

**Step 6 status:** Complete for the currently available development app and user-tested scope. Android-specific verification remains deferred. No changes to `main`.

## Step 5 — App-wide localization audit

- [x] Inspect shared navigation, Settings, Search UI, Pooja controls, Mantra pages, Bhajana pages and Panchangam entry points.
- [x] Identify async-rendered menu content that was inserted after the initial interface-translation pass.
- [x] Apply interface translations to the Mantra page shell and asynchronously populated Mantra menus/lists.
- [x] Localize the Mantra library and Mantra category headings for English mode while preserving Telugu/Hybrid presentation.
- [x] Localize Pooja section-list toolbar and completion labels without modifying protected Pooja source text.
- [x] Localize Settings text-size and theme option labels, which native select options intentionally bypass in the shared text-node translator.
- [x] Apply interface translation after asynchronous Mantra reader content is inserted.
- [x] Validate the shared UI dictionary: all entries have Telugu, English and Hybrid values (zero missing entries).
- [x] Compare devotional source files against `main`: all six Bhajana lyric modules and the Daily Mantras source are byte-identical; Pooja source differences are limited to prior localization data attributes/explanatory-content wrappers.
- [x] Extend the audit to Panchangam, Search, Library, Favourites, Settings and Bhajana list/reader rendering.
- [x] Ensure shared interface translation runs after these screens render and after asynchronously loaded Bhajana content is inserted.
- [x] Add dictionary coverage for the common navigation, Search, Panchangam and Settings labels found in this pass.
- [x] User visually reviewed Step 5 on the development preview and accepted it.
- [ ] Remaining code-level sweep of dynamic Panchangam result/error/loading labels, navigation drawer and accessibility attributes; track any uncovered strings as follow-up fixes.
- [ ] Bilingual/transliteration search matching remains assigned to the dedicated Search Enhancement phase.

**Step 5 status:** Broad audit and targeted corrections accepted by the user. The remaining dynamic-label/accessibility sweep is a follow-up audit item, not a blocker reported by the user's visual review.

## Step 4 — Hybrid consistency audit

- [x] Compare Scripture Hybrid output against the original `main` presentation.
- [x] Restore original English headings and supporting copy on Scripture passage pages in Hybrid while retaining original Telugu reflection content.
- [x] Restore original English supporting copy on non-first Bhagavad Gita chapter pages in Hybrid.
- [x] Restore original English collection introductions for Upanishads and the Ramayana/Mahabharata/Puranas/Vedas reading-plan sections in Hybrid.
- [x] Restore original bilingual Sadhana category labels and English-first page headings in Hybrid.
- [x] Restore original Telugu-only Pratah Sadhana guidance content within its original English-headed page layout.
- [x] Preserve original Hybrid home wisdom and Daily Practice source fields rather than selecting Telugu translations by default.
- [x] Localize Home date hierarchy so English is primary and Telugu is secondary in English mode.
- [x] Localize Home Panchangam labels and values with English primary/Telugu secondary in English mode, retaining the original Telugu-first order in Telugu and Hybrid.
- [x] Localize the Daily Wisdom reflection heading for English mode while preserving the original Telugu heading in Telugu and Hybrid.
- [x] Present Home festival names in the selected language hierarchy without changing source calendar data.
- [x] Localize Today's Sankalpam heading and display English as the primary reflection with Telugu secondary in English mode; retain original Telugu-first ordering in Telugu and Hybrid.
- [x] User visually reviewed Step 4 on the development preview and confirmed it looks good.
- [x] User's subsequent Step 5/6 review included the app-wide language experience; no additional Hybrid regression was reported.

**Step 4 status:** Code corrections and user visual review are complete for the checked scope. No changes to `main`.

## Step 7 — Release readiness

- [x] Verify `manifest.webmanifest`: app name, short name, description, relative start URL/scope, standalone display and theme/background colors are populated.
- [x] Verify the manifest icon path exists in the repository.
- [x] Verify `index.html` asset query versions match the service-worker core precache: styles `20261222-6`, language `20261222-7`, app `20261222-17`, Scripture `20261222-12`.
- [x] Verify all listed optional local devotional, Bhajana, festival and yoga assets exist in the development repository.
- [x] Review service-worker install behaviour: required shell resources are mandatory; optional resources and the pinned Panchanga dependency are cached independently.
- [x] Review service-worker update/offline behaviour: same-origin resources use network-first with cache fallback; the pinned CDN dependency uses cache-first; activation removes older `tattva-shell-*` caches and claims clients.
- [x] Verify the service worker is registered from `app.js` with `updateViaCache: 'none'` and checks for updates when the app is visible.
- [x] Confirmed development is not deployed or merged as part of this review.
- [ ] Perform a fresh-install and offline/reopen test on the deployed PWA after a release candidate is approved.
- [ ] Verify the deployed Cloudflare build and cache behaviour after deployment.
- [ ] Review/reconcile branch history and create a release PR only after explicit user approval.
- [ ] Obtain explicit user approval before merging to `main` or deploying.

**Step 7 status:** Static PWA and repository checks are passing. Release is **not yet approved or deployed**. Branch comparison shows `development` is 158 commits ahead and 8 merge commits behind `main`; the 8 commits on `main` are merge commits for earlier development PRs, while the current development branch contains the subsequent work. No file changes are reported on the `main`-only side of the comparison. Use a reviewed PR/merge workflow after final approval; do not force-push or rewrite either branch.

## Current implementation notes

- Structured content resolver and language profiles are implemented in `language.js`.
- Scripture localization has been implemented and positively visually verified by the user in development.
- Daily Sadhana localization is implemented on `development`: home, six categories, 24 practice readers, Pratah information page, My Daily Sadhana, progress, management actions, accessibility labels and Surya Namaskara sequence.
- Daily Sadhana content uses strict profile resolution; missing translations do not silently fall back. The runtime audit reports zero missing localized fields across Telugu, English and Hybrid.
- Original Sadhana mantras, transliterations and yoga sequence source text were compared against `main` and remain unchanged.
- Current development asset references are synchronized at `styles.css?v=20261222-6`, `language.js?v=20261222-7`, `app.js?v=20261222-17` and `scriptures.js?v=20261222-12`; service-worker cache is `tattva-shell-v140`.
- No changes have been made to `main`. User has checked the development app for the multilingual work; Android-specific and deployed-release/offline checks remain deferred to Step 7.

## Product decisions

- [x] Support three initial language profiles: Telugu (`te`), English (`en`) and Hybrid (`hybrid`).
- [x] Hybrid is a first-class profile that preserves the current application wording and presentation. It is not a fallback or an automatically mixed translation.
- [x] Telugu means a fully Telugu interface, including navigation, headings, labels, settings, buttons and explanatory content.
- [x] English means a fully English interface, including navigation, headings, labels, settings, buttons and explanatory content.
- [x] Keep original Sanskrit shlokas, mantras and source material intact and independent of interface language.
- [x] Keep original-language devotional lyrics intact; translating surrounding UI must not rewrite lyrics.
- [x] Design the system so future languages can be added through language packs/registry entries without redesigning core application modules.
- [x] Do not add future languages to the selectable list in this implementation.
- [ ] Decide the default for new installations: Hybrid or Telugu.
- [ ] Define and verify migration of existing `tattva-content-language` values so existing users do not unexpectedly change experience.

## Non-negotiable safeguards

- Preserve all existing content, content IDs, references, routes, hierarchy and navigation behaviour.
- Preserve visual design, spacing, typography hierarchy, back-button consistency and information controls.
- Preserve saved items, bookmarks, Sadhana progress, theme and text-size preferences.
- Do not silently machine-translate spiritual explanations. Translations must be authored/reviewed.
- Keep Sanskrit/source text, transliteration, translation, explanation and references as distinct content fields.
- Support Unicode and appropriate font stacks for future Indic and other scripts.
- Define an explicit missing-translation policy. Do not accidentally mix languages in Telugu or English mode.
- Make language selection global and persistent across refreshes and PWA reopen.
- Work on `development`; do not modify `main` until the user approves the completed work.

## Phase 1 — Audit and architecture

- [ ] Inventory all hardcoded user-facing strings in `index.html`, `app.js`, `scriptures.js` and other content modules.
- [ ] Inventory dynamic templates, generated screens, modal/dialog content, search UI, empty states, alerts and accessibility labels.
- [ ] Inventory existing Telugu/English content pairs and identify content available in only one language.
- [ ] Identify language-specific rendering logic and existing uses of `tattva-content-language`.
- [ ] Define stable translation keys and a central translation registry.
- [ ] Define language metadata schema (identifier, native display name, direction, font configuration, availability).
- [ ] Define content schema for language-specific meanings/explanations while preserving original/source fields.
- [ ] Define fallback behaviour and migration rules before changing runtime behaviour.
- [ ] Record baseline screenshots and verify current routes/content before implementation.

**Phase 1 exit criteria:** Architecture and complete string/content inventory reviewed; no application behaviour changed.

## Phase 2 — Language infrastructure

- [ ] Implement central language registry for `te`, `en` and `hybrid`.
- [ ] Implement a single language resolver/API used by all application modules.
- [ ] Implement persistent global preference and safe legacy preference migration.
- [ ] Implement explicit Hybrid profile using the current wording/presentation.
- [ ] Implement language-aware rendering for static and dynamically generated content.
- [ ] Implement document language metadata and script/font handling.
- [ ] Implement explicit missing-key diagnostics/fallback rules for development.
- [ ] Ensure changing language does not reset theme, text size, saved items, bookmarks or progress.

**Phase 2 exit criteria:** Language infrastructure works in isolation and existing screens remain visually and functionally stable.

## Phase 3 — Complete interface localization

- [ ] Home screen and devotional carousel.
- [ ] Main navigation, drawer and global navigation labels.
- [ ] Library categories, collection titles, subtitles and descriptions.
- [ ] Pooja Vidhanam screens and controls.
- [ ] Mantras & Stotrams screens and controls.
- [ ] Bhajana Lyrics navigation and surrounding UI.
- [ ] Scripture library, chapter/verse navigation and controls.
- [x] Daily Sadhana screens and controls.
- [ ] Panchangam labels, controls and explanatory UI.
- [ ] Settings screen, including language names, theme and text-size labels.
- [ ] Information pages, dialogs, confirmations, empty states and error messages.
- [ ] Search UI, placeholders, filters and result labels.
- [ ] PWA/update notification messages and other user-facing system messages.

**Phase 3 exit criteria:** Telugu and English modes contain no unintended English/Telugu UI leakage; Hybrid remains visually and textually equivalent to the current experience.

## Phase 4 — Explanatory content localization

- [ ] Home Daily Wisdom, Sankalpam and daily practice content.
- [ ] Pooja procedures, instructions, meanings and explanations.
- [ ] Mantra meanings, explanations and chanting guidance.
- [x] Sadhana instructions, reflections and practice descriptions (24 practices across six sections; Telugu, English and Hybrid profiles audited).
- [ ] Scripture introductions, chapter titles, translations, meanings, reflections, glossary and story summaries.
- [ ] Panchangam notes and explanatory content.
- [ ] Review content that currently exists only in Telugu or only in English.
- [ ] Keep original Sanskrit, mantras, source references and original-language lyrics unchanged.
- [ ] Review translations for accuracy, natural language and consistency of spiritual terminology.

**Phase 4 exit criteria:** All in-scope explanatory content has a deliberate language treatment; no original devotional/source material has been overwritten.

## Phase 5 — Verification and release readiness

- [ ] Verify all three language profiles on Home and every major section.
- [ ] Verify nested pages, previous/next navigation, back navigation and information pages.
- [ ] Verify dynamically rendered content, search, dialogs, empty/error states and notifications.
- [ ] Verify long Telugu strings, wrapping, font rendering and responsive layouts.
- [ ] Verify refresh, PWA close/reopen and preference persistence.
- [ ] Verify saved items, bookmarks, Sadhana progress, theme and text size remain intact.
- [ ] Verify no missing translation keys in Telugu or English mode.
- [ ] Compare Hybrid against the pre-migration baseline.
- [ ] Test on iPhone PWA and desktop; test Android when available.
- [ ] Review changes and obtain user approval before merging to `main` or deploying.

**Phase 5 exit criteria:** All checks pass, no regressions remain, and the user explicitly approves release.

## Language architecture reference

Recommended separation:

1. **Interface translations:** navigation, headings, labels, buttons, settings, accessibility text and messages.
2. **Explanatory content translations:** meanings, instructions, interpretations, reflections and notes.
3. **Original/source content:** Sanskrit, original mantras, source references, transliteration and original-language devotional lyrics.

Hybrid is a deliberate third profile. It must not be implemented as a fallback between Telugu and English.

Future language examples (not part of this implementation): Hindi (`hi`), Kannada (`kn`), Tamil (`ta`), Malayalam (`ml`) and Marathi (`mr`).

## Working protocol

- Update this tracker as each task is started, completed, verified or deferred.
- Implement in small, reviewable changes; avoid a large one-shot rewrite.
- After each phase, report files changed, checks performed, remaining risks and the next tracker items.
- Do not mark a task complete merely because code was written; verify the actual application behaviour.
- If an existing content/structure/design regression appears, stop and fix it before proceeding.
