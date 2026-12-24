# TATTVA Content Architecture & Performance Workstream

**Branch:** `development`  
**Status:** Architecture decision approved; implementation not started  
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
| Ayyappa Pooja Vidhanam | `data/ayyappa-pooja.html` | One grouped HTML file contains 15 sections. Opening one section currently fetches and parses the complete file, then extracts the requested section. |
| Daily Mantras | `data/daily-mantras.html` | Related mantra entries are grouped in one source file. Retain grouping unless measurements or growth justify splitting. |
| Bhajans | `data/bhajans/` | Already organized as a directory of separate content modules. |
| Scriptures | `scriptures.js` | Large combined scripture data/module; review for collection-level lazy loading before splitting. |
| Service worker | `service-worker.js` | Same-origin resources currently use network-first with cache fallback. This can add repeat-visit latency for static content. |

This is a source-structure audit, not a measured performance benchmark. No content has been moved or rewritten as part of this decision.

## 4. Implementation work items

- [ ] **CONTENT-01A — Baseline measurement:** Record cold, repeat, and offline opening behavior for Pooja sections, Mantras, Bhajans, and Scriptures on representative mobile conditions.
- [ ] **CONTENT-01B — Pooja pilot:** Introduce a small section index and independently retrievable Pooja section content, or another equally efficient structure. Avoid loading/parsing all 15 sections for a single section view.
- [ ] **CONTENT-01C — Content cache policy:** Add content-aware caching for static devotional resources while retaining reliable update behavior and offline fallback.
- [ ] **CONTENT-01D — Shared loading behavior:** Avoid unnecessary loading messages on cache hits and provide graceful loading/error states for actual network waits.
- [ ] **CONTENT-01E — Extend selectively:** Review Mantras, Bhajans, and Scriptures using the same access-pattern criteria; split only where it improves loading, maintainability, or update isolation.
- [ ] **CONTENT-01F — Content authoring and validation:** Document naming, metadata, file structure, markup validation, language fields, references, and review rules.
- [ ] **CONTENT-01G — Regression and performance verification:** Verify navigation, language profiles, reader interactions, offline access, cache refresh, and load-time improvements.

## 5. Content integrity requirements

- Preserve existing devotional text, mantras, stanza order, punctuation, and authored line breaks during structural/performance refactors.
- In particular, Pooja Vidhanam source content must remain unchanged. Do not translate or rewrite protected puja text as part of multilingual or performance work.
- Keep explanatory content and UI localization separate from protected source material.
- Validate every extracted section against the existing source before replacing the current loading path.

## 6. Scope and constraints

- Keep the current static PWA and Cloudflare hosting model for now.
- Do not introduce a database or external CMS unless a future requirement justifies the operational cost.
- Implement and test on `development` only. Do not merge into `main` without explicit approval.
- Do not combine a content restructure with unrelated visual redesign.
- Use measured results to decide whether additional splitting or prefetching is warranted.

## 7. Completion criteria

The workstream is complete when:
- Individual content views load only the necessary payload.
- Repeat visits to static content avoid unnecessary network waits.
- Previously cached content remains usable offline.
- Content updates reliably replace stale versions.
- No devotional content changes are introduced by the refactor.
- Representative mobile performance and regression checks are recorded.
