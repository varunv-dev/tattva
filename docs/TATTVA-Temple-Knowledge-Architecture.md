# TATTVA Temple Knowledge Architecture

**Status:** Architecture approved for design and implementation planning  
**Workstream:** Temple Knowledge Projects  
**Initial pilot:** Sabarimala Sree Dharma Sastha Temple  
**Target branch:** development  
**Scope:** Reusable information architecture and content/research organisation. This document does not author temple facts, migrate existing temple records, or change application UI/runtime.

## 1. Purpose

TATTVA's temple library must support both concise temple introductions and substantial, independently researched knowledge collections. A temple may therefore be represented as a **Temple Knowledge Project**: a structured body of content with a landing page, sections, articles, nested pages, timelines, media, and traceable research.

Sabarimala is the first pilot and the reference implementation for future expanded temple entries. The architecture must remain reusable for other temples without requiring temple-specific reader components.

The project designation is an internal content and maintenance concept. In the app, the experience remains part of the existing Library → Devalayalu → Prakhyata Devalayalu hierarchy and should feel like a natural temple knowledge experience.

## 2. Architecture principles

1. **Content-first:** temple knowledge is independent of UI and reader implementation.
2. **Research traceability:** significant factual claims can be traced to sources and evidence.
3. **Published/research separation:** reader-ready articles and working research records are maintained separately.
4. **Reusable navigation:** all temples use the same page and hierarchy model.
5. **Stable identity:** temple, section, page, claim, and source IDs are stable and independent of display labels.
6. **Multilingual parity:** Telugu and English versions share the same structural IDs; translation completeness is explicit.
7. **Progressive loading:** load only the metadata and content required for the current view.
8. **Offline continuity:** previously installed/cached temple content remains available offline, subject to the established PWA cache policy.
9. **Evidence honesty:** scriptural, traditional, historical, archaeological, and philosophical material are distinguished; uncertainty and disagreement are preserved.
10. **No premature infrastructure:** use repository-managed files first. Do not introduce a database, CMS, or backend until a demonstrated requirement justifies it.

## 3. Placement in the existing TATTVA architecture

The project model extends the current temple catalogue; it does not replace it.

- Existing temple listing and discovery remain connected to the current temple catalogue and navigation.
- A temple entry may remain a concise legacy/basic record or reference a dedicated Temple Knowledge Project.
- The project registry resolves a stable temple ID to its project manifest.
- The project manifest provides compact navigation metadata and references to content resources. It must not embed full article bodies.
- Existing temple-data.js and temple-data-te.js must not be removed or duplicated as part of architecture documentation. Any migration or integration is a later, separately reviewed implementation task.
- Follow the established TATTVA Content Authoring Standards and the hybrid content-file strategy already documented in the content authoring standards and content architecture/performance tracker.

## 4. Conceptual project structure

A Temple Knowledge Project consists of:

- **Identity:** canonical ID, names, location, deity, aliases, and concise metadata.
- **Landing page:** introduction, key facts, visual identity, and entry points into the knowledge hierarchy.
- **Navigation tree:** ordered sections and pages with arbitrary nesting depth.
- **Published content:** Telugu and English reader-facing material.
- **Research repository:** sources, claims, evidence, timeline records, research notes, disagreements, and open questions.
- **Media references:** images, maps, diagrams, and captions with provenance/licensing metadata where applicable.
- **Editorial metadata:** content status, review status, version/revision notes, and last-reviewed information.

The navigation tree describes relationships and ordering. It does not dictate that every child must be a separate file. File grouping follows content size, independent access, and maintenance needs.

## 5. Reusable page and content types

The shared renderer should support a small set of reusable content/page types. Initial types:

| Type | Purpose |
|---|---|
| landing | Temple project overview and section entry points |
| section | Group of child pages or related content |
| article | Long-form narrative or explanatory page |
| timeline | Chronological events with dates and evidence links |
| event | A focused event page, including date, context, and sources |
| place | Sacred geography, shrine, route, or associated location |
| deity | Deity or associated divine figure profile |
| ritual | Practice, procedure, meaning, and tradition |
| scripture-study | Textual passage, provenance, interpretation, and references |
| gallery | Curated images/media with captions and provenance |
| bibliography | Reader-facing list of selected references |

A page can contain structured blocks (headings, paragraphs, lists, quotations, tables, images, callouts, and source references) as needed. The exact block schema is defined in Step 2, not in this architecture document.

### 5.1 Nested navigation

- A section or page may contain child sections/pages.
- Nesting depth is not hard-coded or limited to a fixed number of levels.
- Each node has a stable ID, type, localized title, order, and a content reference when applicable.
- Nodes without article bodies (for example, a grouping section) remain valid navigation destinations.
- Navigation must preserve the user's actual parent/ancestor hierarchy. Back navigation returns to the parent from which the current child was opened, not an unrelated previously visited child.
- Breadcrumbs or equivalent parent context may be provided where useful, but must follow existing TATTVA navigation and visual conventions.
- Avoid creating a child page when a compact subsection within an article is sufficient. Use separate pages when the subject has meaningful independent depth, sources, or future expansion potential.

## 6. Sabarimala pilot: initial top-level information architecture

The following is the initial research and navigation outline, not a claim that all content is complete. Sections may gain, lose, or be subdivided after research and content review.

1. **Introduction** — temple overview, identity, location, presiding deity, key facts, and significance.
2. **Story of Lord Ayyappa (Ayyappa Charitra)** — divine origin; Manikanta's discovery and childhood; Pandalam; the tigress-milk episode; Mahishi Samharam; return to Pandalam; revelation; establishment of the Sabarimala abode.
3. **Sthala Purana** — sacred origin traditions, Sabari and the Ramayana association, forest traditions, Pandalam connection, and local sacred narratives.
4. **Historical Research** — early Śāstā traditions; documentary records; travellers and publications; temple fires and reconstructions; 1950 destruction; 1951 consecration; later developments; disputed and unresolved questions.
5. **Sacred Geography** — Western Ghats, Poomkavanam, Pampa, Neelimala, Karimala, Ponnambalamedu, traditional hill associations, Sannidhanam, and pilgrimage routes.
6. **Temple Architecture** — layout, sanctum, idol and consecration history, Pathinettampadi, associated shrines and installations.
7. **Pathinettampadi** — physical history, material, traditional interpretations, spiritual symbolism, Irumudi relationship, and ascent traditions.
8. **Pilgrimage and Vratham** — Mandala Vratham, Mala Dharana, discipline, Irumudi Kettu, Pampa, pilgrimage, Neyyabhishekam, and sacred-step ascent.
9. **Festivals and Observances** — Mandala season, Makara Sankranti, Makaravilakku, Makara Jyothi, Vishu, Panguni Uthram, and temple calendar.
10. **Associated Deities and Traditions** — Malikappurathamma, Vavar Swami, Ganapathy, Kadutha traditions, and other associated figures.
11. **Spiritual Philosophy** — Tat Tvam Asi, Harihara unity, Dharma Śāstā, Naishtika Brahmacharya, Jīvātma/Paramātma, equality, surrender, and inner pilgrimage.
12. **Scriptures and Literature** — identifiable scriptural passages, traditional texts, textual provenance, editions, translations, and scholarly literature.
13. **Mantras, Stotras and Bhajans** — links to canonical TATTVA devotional content, with meanings and context where appropriate; do not duplicate shared canonical mantra text.
14. **Evidence and Research** — curated research navigation for sources, claims, evidence, archival material, research notes, conflicting accounts, and open questions. This is primarily a maintenance/research layer; only selected, reviewed material should be exposed to ordinary readers.

The top-level outline is deliberately broad. It is not a requirement to create fourteen empty pages immediately. Build meaningful sections and child pages as their content is authored and reviewed.

## 7. Separation of published content and research

Maintain two distinct logical repositories within each temple project.

### 7.1 Published content

Contains only reader-facing, reviewed material:

- Telugu and English article text and structured blocks.
- Localized titles, summaries, and navigation labels.
- Display-ready timelines and event descriptions.
- Selected source citations and references that support the published claims.
- Media references and captions approved for display.

Published content must not contain internal debate, unreviewed excerpts, speculative claims, or editorial TODOs.

### 7.2 Research repository

Contains the deeper working record:

- Bibliographic/source catalogue.
- Claim records and claim-to-source relationships.
- Evidence details and exact page/section/record references.
- Primary-source transcriptions or carefully bounded excerpts where permitted.
- Historical timeline research and date assessments.
- Research notes and competing accounts.
- Confidence/review status and rationale.
- Open questions and follow-up tasks.
- Research revision history.

Research records are not automatically bundled into the PWA or exposed in the reader. The public app should receive only the selected information needed to render published content. Research notes and source files remain in the repository unless a later approved requirement introduces a dedicated research interface.

## 8. Evidence and source principles

Every material historical, scriptural, traditional, archaeological, or interpretive claim should be traceable where practical.

Use explicit evidence categories:

- **Scriptural:** identifiable passage, text, chapter/section, edition or recension where known.
- **Traditional:** oral, ritual, temple, community, or lineage tradition; identify whose tradition and its source where possible.
- **Historical:** dated documents, inscriptions, archival records, contemporary accounts, or credible historical scholarship.
- **Archaeological/material:** physical evidence, survey, conservation record, or specialist publication.
- **Philosophical/interpretive:** a reasoned theological or philosophical interpretation, attributed to its tradition or author where appropriate.

Do not conflate a devotional narrative with a directly attested scriptural account. Do not treat a later publication repeating an earlier claim as independent corroboration. Distinguish an event date from the date a source was published or a record was created.

Conflicting dates, names, attributions, and narratives should be preserved with their sources and explained. Do not silently select one version simply to make an article read smoothly.

Suggested internal research states:

- Unverified
- Partially supported
- Corroborated
- Disputed
- Unsupported / rejected

These are internal research states, not decorative labels for every reader-facing paragraph. A confidence label must have a reason and must not imply mathematical certainty.

## 9. Multilingual content

- Telugu and English are the initial supported languages, consistent with TATTVA's existing language architecture.
- The same stable content/page IDs are used across languages.
- Navigation hierarchy and page identity are language-independent.
- Localized titles, summaries, and body content are maintained per language.
- Translation completeness is tracked; missing content must be detectable.
- Do not silently substitute an unrelated or unreviewed translation.
- Sanskrit/Telugu source passages, mantras, stotras, and protected ritual text retain their source integrity and follow the existing Library rules.
- Explanations and surrounding UI may be localized without changing canonical devotional source text.
- Hybrid presentation follows the app's existing language rules; it is not a third independent copy of the research.

## 10. File organisation and loading strategy

Use repository-managed modular files, following the established hybrid strategy.

Conceptual layout:

    data/
    └── temple-projects/
        ├── registry.json
        └── sabarimala/
            ├── manifest.json
            ├── content/
            │   ├── te/
            │   └── en/
            └── research/
                ├── sources/
                ├── claims/
                ├── evidence/
                ├── timelines/
                ├── notes/
                └── open-questions/

This is a logical target layout. Exact file extensions, grouping, and record schemas are finalised in Step 2. Do not create empty directories or migrate current files merely to match this illustration.

Rules:

- Keep the project registry and manifest small: IDs, localized labels, page types, ordering, and file references only.
- Store substantial articles independently when they are opened independently or need independent maintenance.
- Group small, tightly related content when it is normally read and maintained together.
- Load the selected language's article content only when the relevant page is opened.
- Avoid loading the entire project or research repository at landing-page startup.
- Keep research records outside the public content loading path.
- Reuse existing shared TATTVA content by stable ID instead of duplicating mantras, stotras, or other canonical devotional material.
- Do not split every small paragraph or event into a separate file without a meaningful access or maintenance benefit.

## 11. Offline, caching, and versioning

Follow the existing service-worker and content-loading architecture:

- The project registry and compact manifest may be treated as navigation metadata.
- Article payloads are loaded on demand and cached according to the established content cache policy.
- Previously cached published content should remain available offline.
- Newly introduced content resources must be added to the appropriate service-worker routing/pre-cache strategy as required by the current architecture.
- Cache invalidation must be deterministic and aligned with the app's existing asset/content versioning conventions.
- Do not pre-cache the full research repository.
- Do not promise offline access to content that has not yet been cached or included in the install resources.
- Verify first load, repeat load, and offline reopening on representative devices.

## 12. Editorial and maintenance metadata

The eventual content schema should support separate editorial and research states.

Editorial status:
- Draft
- Reviewed
- Published

Research status:
- Unverified
- Partially supported
- Corroborated
- Disputed
- Unsupported / rejected

Also retain, where relevant:
- Created/updated date.
- Last reviewed date.
- Reviewer or review note.
- Content version or revision history.
- Reason for substantive correction.
- Language completeness.

These fields are metadata for governance and maintenance. They do not all need to be shown to app users.

## 13. Reuse across future temples

The reusable system must not assume that every temple has the same sections. A future temple project may have a different hierarchy and additional page types, while still using the shared project, navigation, content, and evidence conventions.

- Common concepts (temple identity, section, article, event, place, deity, source, claim) should use shared definitions.
- Temple-specific material remains in that temple's project.
- Shared devotional passages continue to use existing canonical content registries.
- Do not create a Sabarimala-specific reader component unless a genuine interaction cannot be expressed by the shared renderer.
- Future temple projects may adopt only the depth appropriate to their available research; the model must support both concise and extensive entries.

## 14. Scope boundaries and migration safeguards

This architecture step is documentation and design only.

It does not author the Sabarimala articles, assert the accuracy of historical dates, create the complete data schema, migrate current temple data, modify service-worker caching, or change UI/navigation.

Before implementation:
- Inspect the actual current temple catalogue and reader/navigation code on the target branch.
- Reuse existing conventions and components where they fit.
- Record any required compatibility adapter rather than duplicating existing data.
- Preserve existing temple entries and their Telugu/English behavior.
- Implement on development; do not merge to main or deploy without explicit approval.
- Keep architecture, content extraction, reader UI, and unrelated visual changes in separate reviewable tasks.

## 15. Completion criteria for Step 1

Step 1 is complete when the reusable architecture is documented and agreed:

- [x] Temple Knowledge Project concept and placement defined.
- [x] Reusable page types and nested navigation principles defined.
- [x] Sabarimala initial top-level information architecture documented.
- [x] Published content and research repository separated.
- [x] Evidence categories and uncertainty handling defined.
- [x] Telugu/English identity and translation principles defined.
- [x] File organisation and hybrid lazy-loading principles defined.
- [x] Offline/cache expectations aligned with existing TATTVA standards.
- [x] Editorial and research governance requirements identified.
- [x] Database/CMS explicitly deferred.
- [ ] Step 2: finalise the concrete content schema and evidence record model.

## 16. Next step

Step 2 is to define and review the concrete schema for:
- Project registry and manifest.
- Navigation nodes and page types.
- Multilingual article content and reusable content blocks.
- Timeline events and date precision.
- Source/bibliography records.
- Claims, evidence links, citations, and conflicting accounts.
- Editorial/research status and revision metadata.

No production content or application code should be migrated until that schema is approved.
