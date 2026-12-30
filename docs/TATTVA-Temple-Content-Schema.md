# TATTVA Temple Knowledge — Content Schema & Evidence Model

**Status:** Step 2 design proposal  
**Branch:** `development`  
**Scope:** Data contract and authoring rules only. No application code, existing temple data, navigation, UI, or devotional text is changed by this document.

This document operationalises `docs/TATTVA-Temple-Knowledge-Architecture.md`. It is intended to support Sabarimala first and other temple knowledge projects later.

## 1. Design goals

1. Keep the published reader content separate from the internal research record.
2. Give every project, navigation node, article, claim, source, evidence item, and timeline event a stable ID.
3. Support arbitrary-depth navigation without encoding hierarchy in display titles or array positions.
4. Store Telugu and English as parallel locale records that resolve to the same content IDs.
5. Make the origin and strength of factual claims inspectable.
6. Represent sacred tradition respectfully without presenting it as archaeological or documentary proof.
7. Allow one published page to draw on multiple research claims and sources.
8. Keep indexes/manifests small; load article bodies and research records only when needed.
9. Reuse canonical mantras, stotras, and bhajans already present in TATTVA rather than copying them.
10. Keep the data contract independent of any database, CMS, or specific UI renderer.

## 2. Repository layout

The following is the proposed target layout. It is a design, not a request to create all these files now.

```text
data/
└── temple-projects/
    ├── registry.json
    └── sabarimala/
        ├── manifest.json
        ├── content/
        │   ├── te/
        │   │   ├── overview.json
        │   │   └── ...
        │   └── en/
        │       ├── overview.json
        │       └── ...
        └── research/
            ├── sources/
            ├── claims/
            ├── evidence/
            ├── timelines/
            ├── notes/
            └── open-questions/
```

- `registry.json`: list of projects exposed to the Library, with stable project IDs and manifest paths.
- `manifest.json`: project metadata, navigation tree, page references, locale availability, and content file references. It must not contain full article bodies.
- `content/<locale>/`: reader-facing content only.
- `research/`: internal source catalogue, claims, evidence records, research notes, and unresolved questions. These records are not automatically exposed in the published reader.

Small closely related records may be grouped in one file when they are normally loaded together. Substantial, independently opened pages should be separate files. This follows TATTVA's existing grouped-file and lazy-loading standards.

## 3. Identifier conventions

- Use lowercase kebab-case IDs.
- IDs identify meaning and identity, not the current title, translated label, route position, or filename.
- IDs must remain stable when a title is edited, translated, or moved to another parent.
- Never derive IDs from Telugu or English display text.
- Use explicit IDs for parent-child relationships and cross-references.
- Do not reuse a retired ID for a different subject.
- A language variant is not a separate content identity: Telugu and English versions share the same page ID.

Examples:

| Record | Example ID |
|---|---|
| Project | `sabarimala` |
| Navigation node/page | `ayyappa-charitra` |
| Research claim | `claim-1951-consecration` |
| Source | `source-ward-conner-1820` |
| Evidence item | `evidence-ward-conner-description` |
| Timeline event | `event-1951-idol-consecration` |
| Open question | `question-1950-fire-responsibility` |

## 4. Project registry

The registry is the small catalogue of temple knowledge projects.

Example:

```json
{
  "schemaVersion": 1,
  "projects": [
    {
      "id": "sabarimala",
      "manifest": "data/temple-projects/sabarimala/manifest.json",
      "status": "published",
      "featured": true
    }
  ]
}
```

Rules:
- `id` is permanent.
- `manifest` is a repository-relative path.
- `status` is one of `draft`, `reviewed`, or `published`.
- Only published projects appear in the normal user-facing catalogue unless a future editorial preview mode is explicitly designed.
- Registry entries must not contain article text, research claims, or source excerpts.

## 5. Project manifest and navigation nodes

The manifest describes the project and its navigation hierarchy. Nodes can be nested to any depth.

Example:

```json
{
  "schemaVersion": 1,
  "project": {
    "id": "sabarimala",
    "pageId": "sabarimala-home",
    "locales": ["te", "en"],
    "defaultLocale": "te"
  },
  "navigation": [
    {
      "id": "ayyappa-charitra",
      "pageId": "ayyappa-charitra",
      "parentId": "sabarimala-home",
      "order": 2,
      "children": [
        {
          "id": "manikanta-at-pandalam",
          "pageId": "manikanta-at-pandalam",
          "parentId": "ayyappa-charitra",
          "order": 1,
          "children": []
        }
      ]
    }
  ],
  "pages": {
    "sabarimala-home": {
      "type": "landing",
      "files": {
        "te": "content/te/overview.json",
        "en": "content/en/overview.json"
      }
    },
    "ayyappa-charitra": {
      "type": "section",
      "files": {
        "te": "content/te/ayyappa-charitra.json",
        "en": "content/en/ayyappa-charitra.json"
      }
    },
    "manikanta-at-pandalam": {
      "type": "article",
      "files": {
        "te": "content/te/manikanta-at-pandalam.json",
        "en": "content/en/manikanta-at-pandalam.json"
      }
    }
  }
}
```

### Navigation contract

- `id` is the navigation-node identity; `pageId` identifies the content page. They may match in ordinary cases but are conceptually separate.
- `parentId` records the actual parent. The root page has no parent.
- `order` is an explicit sibling ordering value; it is not an identity.
- `children` may be nested to arbitrary depth.
- Every non-root node must resolve to exactly one parent.
- A page may be referenced from more than one place only through an explicit cross-link or alias design; do not silently create multiple parent paths.
- Back navigation must use the actual navigation ancestry of the current route, never a previously visited child or a stale navigation history entry.
- A node must resolve to a page record, and every locale file reference must resolve to an existing file.
- Do not use translated titles as route keys.

## 6. Page types

The first schema version supports these page types:

| Type | Purpose | Typical content |
|---|---|---|
| `landing` | Project entry page | Intro, key sections, highlights |
| `section` | A browsable subject group | Child links, short introduction |
| `article` | Long-form explanation | Headings, paragraphs, lists, images |
| `timeline` | Chronological overview | Event references and date precision |
| `event` | A detailed historical or traditional event | Narrative, date, claims, sources |
| `place` | Sacred geography or a physical location | Description, relationships, map metadata |
| `deity` | Deity or associated sacred figure | Names, traditions, iconography, relationships |
| `ritual` | Practice or observance | Context, sequence, meaning, variations |
| `scripture-study` | Textual passage or study topic | Text reference, interpretation, source context |
| `gallery` | Curated visual material | Media references, captions, rights |
| `bibliography` | Reader-facing selected references | Selected publications and source notes |

A page type describes the primary reader experience; it does not prevent a page from containing different block types.

## 7. Published content schema

Each locale file contains one page record. Telugu and English records share the same `id`, `type`, and conceptual block order where practical.

Example:

```json
{
  "schemaVersion": 1,
  "id": "manikanta-at-pandalam",
  "type": "article",
  "locale": "en",
  "title": "Manikanta at Pandalam",
  "summary": "The traditional account of Manikanta's upbringing in the Pandalam royal household.",
  "blocks": [
    {
      "id": "intro",
      "type": "paragraph",
      "text": "The traditional narrative describes..."
    },
    {
      "id": "royal-household",
      "type": "heading",
      "level": 2,
      "text": "The Pandalam royal household"
    },
    {
      "id": "account",
      "type": "paragraph",
      "text": "..."
    },
    {
      "id": "tradition-note",
      "type": "tradition-note",
      "text": "...",
      "claimIds": ["claim-manikanta-pandalam-upbringing"]
    },
    {
      "id": "related-reading",
      "type": "related-pages",
      "pageIds": ["ayyappa-charitra", "sabarimala-history"]
    }
  ],
  "editorial": {
    "status": "draft",
    "reviewedBy": [],
    "lastReviewed": null
  }
}
```

### Block types in schema version 1

- `heading`: heading level and text.
- `paragraph`: prose.
- `list`: ordered or unordered list of text items.
- `quote`: short quotation with a source reference and, where applicable, page/section locator.
- `image`: asset reference, caption, alt text, credit, and rights/licence details.
- `callout`: concise contextual note; use a semantic subtype rather than visual styling instructions.
- `tradition-note`: explicitly labels a traditional or sacred narrative.
- `historical-note`: contextual note about documentary or material evidence.
- `claim-reference`: a link to one or more research claim IDs; internal by default.
- `related-pages`: stable page IDs.
- `shared-content-reference`: stable ID pointing to canonical TATTVA devotional content.
- `timeline-reference`: stable event IDs or a timeline page ID.
- `table`: structured rows and columns for content that genuinely benefits from tabular presentation.

Do not store HTML, CSS, component names, inline styles, or renderer-specific markup in the content JSON. The reader owns presentation.

### Content and evidence separation

Published text may contain citations or claim references, but the research record remains authoritative for source details, evidence assessment, disputes, and editorial history. Do not paste internal research commentary into user-facing prose.

Every material historical assertion should be traceable to one or more claim IDs in the research layer. Traditional narrative should be labelled as such in wording and/or a `tradition-note` block. Philosophical interpretation should be presented as interpretation, not as a dated historical fact.

## 8. Locale parity and translation rules

- Locale codes initially supported: `te` and `en`.
- A Telugu page and its English counterpart use the same page ID.
- Block IDs should match across locales whenever the conceptual content is the same.
- Keep the block sequence aligned across locales where possible; a legitimate language-specific editorial difference must be recorded rather than silently shifting the meaning.
- Do not assume that a missing translation means the English text should be shown in Telugu mode, or vice versa. The renderer must follow an explicit fallback policy approved during implementation.
- Translation completeness is tracked per page: `complete`, `partial`, or `not-started`.
- Preserve original Sanskrit/Telugu scripture and mantra text. Translation, transliteration, and explanation must be separate fields or blocks and clearly labelled.
- Existing canonical mantra/stotra/bhajan content is referenced by its existing stable content ID. Never duplicate it in this project.

## 9. Research source record

A source is a publication, inscription, archival record, official institutional page, interview/oral-history record, photograph, or other identifiable source item.

Example:

```json
{
  "id": "source-ward-conner-1820",
  "kind": "published-work",
  "title": "Memoir of the Survey of the Travancore and Cochin States",
  "creator": ["Benjamin Swain Ward", "Peter Eyre Conner"],
  "publication": {
    "publisher": null,
    "place": null,
    "year": 1820,
    "edition": null
  },
  "locator": {
    "page": null,
    "chapter": null,
    "inscriptionNumber": null,
    "archiveReference": null
  },
  "url": null,
  "accessedOn": null,
  "language": "en",
  "sourceStatus": "identified",
  "notes": "Exact edition, pagination, and relevant passage require verification."
}
```

### Source kinds

- `primary-document`
- `inscription`
- `archaeological-record`
- `published-work`
- `academic-study`
- `official-institutional`
- `oral-history`
- `interview`
- `photograph-or-media`
- `traditional-text`
- `devotional-publication`
- `web-resource`

### Source quality and provenance

Do not assign a source a blanket quality score. Record what it is, who produced it, when, where it can be checked, and what it can legitimately support.

A source may be authoritative for one kind of fact but not another. For example, an official temple page may establish current administration or published festival practice, but not necessarily prove a centuries-old sacred narrative. A traditional text is evidence for the existence and content of a tradition in that textual witness; it is not automatically independent proof that every narrated event occurred historically.

For books and articles, record edition and page/section locator wherever available. For inscriptions, record inscription number, script/language, location, date basis, edition or estampage reference, and translation provenance where available. For web pages, record the exact URL and access date. Do not invent missing bibliographic details.

## 10. Research claim record

A claim is one testable or clearly bounded assertion. Split compound statements into separate claims so each can have its own evidence and status.

Example:

```json
{
  "id": "claim-1951-consecration",
  "statement": "A new idol was consecrated at Sabarimala in 1951.",
  "claimType": "historical",
  "topic": "temple-history",
  "researchStatus": "partially-supported",
  "confidence": "moderate",
  "evidenceIds": ["evidence-consecration-record"],
  "sourceIds": ["source-official-temple-history"],
  "counterEvidenceIds": [],
  "qualifications": [
    "The precise date and the identity of the sculptor require direct source verification."
  ],
  "lastReviewed": null
}
```

### Claim types

- `traditional`: a statement within a named sacred or community tradition.
- `historical`: a claim about people, events, institutions, dates, or historical practice.
- `material`: a claim about an object, structure, inscription, or archaeological context.
- `textual`: a claim about what a text or textual witness contains.
- `philosophical`: an interpretation of doctrine, symbolism, or teaching.
- `contemporary`: a claim about current practice, administration, access, or policy.

### Research status

Use exactly one of:

- `unverified`: no adequate evidence has yet been checked.
- `partially-supported`: some evidence exists, but scope, date, attribution, or interpretation remains incomplete.
- `corroborated`: supported by sufficiently strong and, where appropriate, independent evidence for the precise wording used.
- `disputed`: credible sources or traditions materially disagree.
- `unsupported`: the claim was checked and adequate support was not found.
- `rejected`: evidence contradicts the claim or shows it to be erroneous.

Do not use `corroborated` merely because several websites repeat the same uncited account. Repetition is not independent corroboration.

### Confidence

Confidence is an editorial assessment of the claim as currently worded, not a numerical probability:

- `high`
- `moderate`
- `low`
- `undetermined`

Confidence and research status are separate. A claim can be disputed while confidence is high that the dispute exists. A traditional claim can be well-attested as a tradition while its historicity remains undetermined.

## 11. Evidence record

An evidence record describes a specific passage, observation, object, or source detail relevant to a claim.

Example:

```json
{
  "id": "evidence-consecration-record",
  "sourceId": "source-official-temple-history",
  "evidenceType": "documentary-statement",
  "locator": {
    "page": null,
    "section": "Temple history",
    "urlFragment": null,
    "archiveReference": null
  },
  "extract": "Short exact excerpt only when transcription is verified.",
  "summary": "The source records a post-fire consecration in 1951.",
  "supportsClaimIds": ["claim-1951-consecration"],
  "limitations": [
    "This source does not independently establish the sculptor's identity."
  ],
  "transcriptionStatus": "not-verified"
}
```

Evidence types include:
- `documentary-statement`
- `inscription-text`
- `material-observation`
- `archaeological-context`
- `textual-passage`
- `oral-testimony`
- `photographic-record`
- `scholarly-interpretation`

Rules:
- Keep quotations short, accurate, and tied to a precise locator.
- Distinguish a direct observation from an author's interpretation.
- Record translation and transcription provenance for translated inscriptions or texts.
- Record what the evidence does not establish.
- One evidence item may support multiple claims; one claim may require multiple evidence items.
- Do not treat a source's conclusion as a primary observation unless it actually reports one.

## 12. Timeline event record

Timeline dates must carry precision metadata. Do not convert uncertain or approximate dates into exact dates for visual convenience.

Example:

```json
{
  "id": "event-1951-idol-consecration",
  "title": "Consecration of the present idol",
  "date": {
    "start": "1951-05-18",
    "end": null,
    "precision": "day",
    "calendar": "gregorian",
    "display": "18 May 1951",
    "isApproximate": false
  },
  "eventType": "temple-history",
  "summary": "A new idol was consecrated after the 1950 temple destruction.",
  "claimIds": ["claim-1951-consecration"],
  "sourceIds": ["source-official-temple-history"],
  "status": "draft"
}
```

Allowed precision values:
- `day`
- `month`
- `year`
- `decade`
- `century`
- `range`
- `approximate`
- `unknown`

Rules:
- `start` and `end` use ISO date strings only when the underlying precision permits them.
- For a year-only date, use a year value and `precision: "year"`; do not invent a month or day.
- For a range, record both bounds and explain the basis in linked claims/evidence.
- Keep traditional sacred chronology separate from historically dated events. If both are shown on one timeline, label the chronology type clearly.
- Conflicting dates must remain visible in research records; the published timeline should not hide a material dispute behind a falsely precise date.

## 13. Disputed accounts and competing traditions

Do not force a single answer when the evidence is genuinely mixed.

A disputed claim should:
1. State the precise point of disagreement.
2. Link each relevant source and evidence item.
3. Describe the account or attribution supported by each source.
4. Note source date, proximity, independence, and limitations.
5. Distinguish a difference between traditions from a disagreement about a historical fact.
6. Record what additional evidence could resolve or narrow the question.

For example, competing attributions for an idol's sculptor must be recorded as separate claims or attributed accounts, not merged into one unqualified sentence. The published wording may say that accounts differ, while the internal research record documents each attribution and its sources.

## 14. Open questions and research notes

Open question example:

```json
{
  "id": "question-1950-fire-responsibility",
  "question": "What can be established from contemporary records about responsibility for the 1950 temple fire?",
  "relatedClaimIds": [],
  "relatedSourceIds": [],
  "status": "open",
  "priority": "high",
  "nextResearchSteps": [
    "Locate contemporary police, court, administrative, and newspaper records.",
    "Compare later institutional histories with the contemporary record."
  ]
}
```

Research note example:

```json
{
  "id": "note-manuscript-provenance",
  "title": "Textual provenance leads for the Manikanta narrative",
  "body": "Record edition-specific leads and unresolved bibliographic questions here.",
  "relatedClaimIds": [],
  "relatedSourceIds": [],
  "createdOn": null,
  "updatedOn": null
}
```

Research notes are not evidence by themselves. They are working records that help researchers locate, compare, and verify evidence.

## 15. Editorial and publication workflow

Published page status:
- `draft`: work in progress; not shown in the normal reader.
- `reviewed`: content and citations have passed editorial review; may still be held from publication.
- `published`: approved for the normal reader.

Research status is separate from publication status. A page may be published while transparently explaining that one of its historical questions remains disputed.

Before publication:
- Verify every referenced page, source, claim, evidence item, and shared-content ID.
- Confirm that every material historical claim is traceable.
- Label sacred narratives and philosophical interpretations appropriately.
- Check Telugu and English meaning parity and translation completeness.
- Check quotations against the cited edition and locator.
- Confirm image rights, credit, and alt text.
- Ensure the public page does not expose internal notes, private contact details, or unreviewed research.
- Record the reviewer and review date.

## 16. Cross-reference rules

- Published pages link to other pages by stable `pageId`.
- Published historical statements link internally to research `claimIds`; a future reader-facing citation renderer can resolve approved source details without exposing the entire research layer.
- Claims link to evidence and sources by stable IDs.
- Evidence links to its source and the claims it supports.
- Timeline events link to claims and sources, not duplicated source text.
- Shared devotional passages link to the existing canonical content catalogue by ID.
- Avoid circular dependency between published content and research data. Research may validate published content; published content must not require loading the entire research repository to render.

## 17. Validation requirements

A future validator should check at least:

### Structure
- All IDs are unique within their record namespace.
- Every page reference resolves.
- Every non-root navigation node has one valid parent.
- No navigation cycles exist.
- Sibling order values are deterministic.
- Every page file's internal ID matches the manifest page ID.
- Every locale declared in the manifest has a valid page file, or an explicit translation state.

### Research integrity
- Every claim's evidence and source IDs resolve.
- Every evidence item's source ID resolves.
- Every evidence item's claim references resolve.
- Every timeline event's claim/source references resolve.
- Every quote has a source locator or an explicit reason why one is unavailable.
- A `corroborated` claim has a documented basis for corroboration.
- A disputed claim records the competing accounts and their sources.
- No research status is mistaken for publication status.

### Content
- Every published page has a title and at least one meaningful content block.
- Block IDs are unique within a page.
- Telugu and English page IDs match.
- Shared-content references resolve to canonical TATTVA content.
- No duplicated authoritative mantra/stotra/bhajan text is introduced.
- Protected devotional text is not rewritten during schema migration.

### Loading and offline
- The manifest remains metadata-only and small.
- Content files are loaded by page or sensible group, not as one large project payload.
- Static content is added to the appropriate versioned content-cache strategy when implementation is approved.
- Previously cached published pages remain usable offline.
- Missing optional research records do not prevent published reader content from rendering.

## 18. Sabarimala-specific application

The schema is generic. Sabarimala is the first project to use it, with these editorial boundaries:

- Ayyappa/Manikanta narratives are presented as sacred and regional traditions, with variations attributed to their sources.
- The Sthala Purana, Sabari/Ramayana association, Vavar, Malikappurathamma, and Pandalam royal traditions receive their own claims and source trails where appropriate.
- Temple history, inscriptions, records, reconstructions, and administrative changes are treated as historical research, with date precision and source provenance.
- Sacred geography and architecture distinguish observed physical features from traditional explanations and symbolism.
- Pilgrimage and ritual pages distinguish documented current practice, customary practice, and regional variation.
- Philosophical material distinguishes scriptural quotation, established doctrinal interpretation, and the author's explanatory reflection.
- Mantras, stotras, and bhajans reuse canonical TATTVA sources by ID.
- Research leads from earlier discussions remain unverified until their exact source editions, passages, and provenance have been checked. They must not be promoted to corroborated claims merely because they appeared in an earlier project note.

## 19. Explicit non-goals of Step 2

This schema proposal does not:
- Create the Sabarimala content files or populate the 14 sections.
- Change `temple-data.js`, `temple-data-te.js`, current temple collections, or existing page content.
- Implement a new renderer, route system, loader, cache policy, or UI.
- Migrate existing temple entries.
- Assert that any historical research lead is verified.
- Require a database, CMS, or external service.

## 20. Step 3 hand-off

After this schema is reviewed and approved, Step 3 can create only the Sabarimala project skeleton:
- registry entry and manifest,
- stable initial navigation hierarchy,
- empty or minimal Telugu/English page stubs,
- research folder structure and starter source/claim/evidence templates.

The skeleton must not silently publish placeholder content or modify existing temple data. The first content population should be a separately reviewable task after the structure and validation rules are in place.
