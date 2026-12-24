# TATTVA Reusable Content Catalogue Audit

**Branch:** `development`  
**Audit date:** 24-Dec-2026  
**Scope:** Mantras, Stotrams, Pooja Vidhanam, Bhajans, Daily Wisdom, and Scriptures  
**Outcome:** Audit and migration recommendations only. No devotional content or application behavior was changed as part of this audit.

## 1. Executive summary

The current hybrid architecture is directionally sound. Pooja sections are independently loaded, three Ashtottaras have canonical shared sources, and Bhajans are already grouped by deity and loaded on demand.

The audit identified two meaningful next opportunities:

1. **Daily mantra collections:** one source file currently contains 15 entries across three distinct groups. Every group reader fetches the whole file. Splitting into three group-level files would reduce unrelated content loading without creating excessive one-file-per-mantra fragmentation.
2. **Scripture passage reuse and loading:** four Bhagavad Gita verses are duplicated between the Home Daily Wisdom data in `app.js` and the Scripture passage catalogue in `scriptures.js`. The Scripture module is also a large combined data-and-reader file (GitHub reports 198,229 bytes) and is included by `index.html` at application startup. It is the strongest candidate for a later collection-level data-loading design.

No additional exact full-text duplication was found in the Daily Mantra source versus the Pooja mantra blocks inspected. Similar ritual texts and mantra variants must not be merged merely because they share deity names or a familiar phrase.

## 2. Current catalogue

### Mantras and Stotrams

| Source | Current content | Current size / shape | Audit decision |
|---|---|---|---|
| `data/daily-mantras.html` | 15 entries: 4 daily prayers, 9 Gayatri mantras, 2 Hanuman stotrams | 47,199 bytes; about 22,984 source characters | Split by the three existing groups, not by individual mantra. |
| `data/mantras/index.json` | Registry for three canonical Ashtottaras | Small manifest | Retain as the shared-mantra registry. |
| `data/mantras/ganesha-ashtottara.html` | Ganesha Ashtottara | 5,812 bytes | Retain as canonical source. |
| `data/mantras/subrahmanya-ashtottara.html` | Subrahmanya Ashtottara | 5,643 bytes | Retain as canonical source. |
| `data/mantras/ayyappa-ashtottara.html` | Ayyappa Ashtottara | 5,796 bytes | Retain as canonical source. |

The Daily Mantra groups have distinct access patterns and approximate source-character totals:

- Daily prayers: 4 entries, about 5,381 characters. Includes Annapurna prayer and its longer Bhojana Vidhi, Vishnu Theertham, three-sip Achamanam, and Dwadasha Vishnu names.
- Gayatri: 9 entries, about 2,765 characters.
- Hanuman: 2 entries, about 14,752 characters. Hanuman Chalisa includes extensive verse-by-verse meaning content; Anjaneya Dandakam also has meaning content.

The app currently calls the same `loadDailyMantraSource()` for the daily menu, Gayatri list, and Hanuman Stotrams list. Therefore opening any one of these groups downloads the full combined source. This is a clear opportunity for three group-level files with a small registry or a fixed group-to-file map.

### Pooja Vidhanam

The 15 ritual sections are already individual files under `data/pooja-sections/`. Their section-level loading should remain.

The three Ashtottara sections now reference the canonical mantra files. Their ritual-specific heading, guidance, Bhavam, and completion context remain in the consuming Pooja section. This separation is correct and should be the pattern for future reuse.

Other Pooja sections contain distinct ritual material, including Anga Pooja lists, Sharanughosha, Shasta Stuti, Harathi, Mantrapushpam, Pradakshina, Kshamapana, and Harivarasanam. These should remain in their current section files unless a future second consumer is identified for an exact canonical text.

### Bhajans

The current library has six deity-grouped JavaScript modules and 19 songs:

| Module | Songs | File size |
|---|---:|---:|
| Ayyappa | 10 | 42,998 bytes |
| Shiva | 2 | 5,967 bytes |
| Ganesha | 2 | 6,144 bytes |
| Subramanya | 2 | 14,165 bytes |
| Ammavari | 2 | 6,918 bytes |
| Rama | 1 | 3,717 bytes |

The app dynamically imports only the selected deity collection and caches it in-session. This is a good hybrid arrangement. Retain one file per deity; do not split every song into its own file. Ayyappa is the largest module, but ten songs and a roughly 43 KB file do not yet justify fragmentation.

### Scriptures

`scriptures.js` is a combined module of approximately 122,202 source characters; GitHub reports 198,229 bytes. It contains both rendering logic and several data collections, including:

- Scripture collection metadata and chapter names.
- Selected passages and Telugu verse transliterations.
- Topic groupings and glossary terms.
- Story summaries.
- Telugu scripture descriptions and supporting explanatory content.

`index.html` includes `scriptures.js` as a normal script at application startup. The whole module is therefore downloaded and evaluated even when the user is not opening Scriptures.

Recommendation: in a separate, reviewed phase, keep the Scripture reader/navigation logic in a small UI module and move content into collection-level data modules loaded when the relevant collection is opened. Do not create one file per verse. A reasonable first boundary is Bhagavad Gita, Upanishads, and shared library metadata/topics/stories. Confirm the final schema before implementation.

## 3. Reusable-content findings

### A. Existing canonical content — retain

| Canonical ID | Source | Current consumer | Decision |
|---|---|---|---|
| `ganesha-ashtottara` | `data/mantras/ganesha-ashtottara.html` | Vinayaka Ashtottara Pooja section | Retain canonical source and reference pattern. |
| `subrahmanya-ashtottara` | `data/mantras/subrahmanya-ashtottara.html` | Subrahmanya Ashtottara Pooja section | Retain canonical source and reference pattern. |
| `ayyappa-ashtottara` | `data/mantras/ayyappa-ashtottara.html` | Ayyappa Ashtottara Pooja section | Retain canonical source and reference pattern. |

### B. Confirmed duplication — canonicalize in a future change

Four Bhagavad Gita passages are represented in both:

- `dailyWisdomEntries` in `app.js`, used by the Home Daily Wisdom experience.
- `passages` in `scriptures.js`, used by the Scripture library.

The repeated verse references are Gita 2.47, 2.48, 6.5, and 2.14. Their Sanskrit verses and IAST transliterations are duplicated. Their explanatory reflections are similar in purpose but are not identical in wording.

Recommendation:
- Give each verse one canonical passage ID/source record in the Scripture data layer.
- Let Home Daily Wisdom select a passage by ID rather than maintaining another copy of its Sanskrit and IAST.
- Decide whether Home uses the same reflection or a deliberately shorter home-specific reflection. If a distinct summary is retained, store it as a context-specific field/reference rather than duplicating the source verse.
- Keep the deterministic daily selection behavior unchanged during migration.

### C. Similar content that must not be merged automatically

| Candidate pair | Why it looks related | Why it should remain separate pending review |
|---|---|---|
| Daily three-sip Achamanam vs Pooja Achamanam | Both are Achamanam prayers. | The daily entry uses three names (Achyuta, Ananta, Govinda); the Pooja section contains a different sequence and an additional preparatory mantra. They are not the same text or ritual sequence. |
| Daily Dwadasha Vishnu names vs Pooja Achamanam names | Both include the twelve Vishnu names. | The wording and ritual use differ (including `namaḥ` versus `svāhā` forms). Preserve each authored form. |
| Gayatri in Annapurna/Bhojana Vidhi vs standalone Sri Gayatri | Both invoke the Savitri Gayatri. | The displayed Telugu spelling/spacing and ritual context differ. Confirm the authoritative recension and intended text before any canonical extraction. |
| Deity Anga Pooja vs the deity's Ashtottara | Both use names of the same deity. | Anga Pooja maps names to body parts and has a distinct ritual sequence; it is not an Ashtottara list. |
| Pooja Harathi/Stuti/Harivarasanam vs deity Bhajans | Some phrases and devotional references may be familiar across both. | A shared deity or invocation is not proof of identical lyrics. Keep the ritual texts and song catalogue separate unless an exact, approved source match is established. |

The comparison of full mantra blocks in the Daily Mantra source against the Pooja mantra blocks inspected found no exact full-text matches. This does not establish that no partial line or variant exists anywhere in the wider library; any future reuse candidate still requires source-level comparison.

## 4. Recommended migration order

### CONTENT-02A — Canonical Bhagavad Gita passage records
- Establish a stable passage data schema and IDs.
- Make Home Daily Wisdom reference the canonical passage record.
- Preserve any intentional Home-specific short reflection separately.
- Verify all four verses, Telugu/IAST display, language switching, date-based selection, and Scripture navigation.

### CONTENT-02B — Split Daily Mantra source by group
- Create three grouped sources: daily prayers, Gayatri, and Hanuman Stotrams.
- Keep all 15 existing entry IDs stable.
- Update the loader so each list loads only its own group.
- Preserve every source string and HTML block exactly.
- Update service-worker optional pre-cache and cache routing only after choosing the intended offline policy.
- Keep the current reader UI unchanged.

### CONTENT-02C — Scripture data architecture proposal
- Map data currently embedded in `scriptures.js` to collection-level modules.
- Separate UI/rendering from content records.
- Define a small index and lazy-load active collection data.
- Preserve existing IDs, bookmarks, progress keys, and all content.
- Review the schema before implementation; do not automatically migrate the full scripture library in one change.

### CONTENT-02D — Bhajan maintenance
- Retain the six deity-grouped modules and dynamic import behavior.
- Revisit Ayyappa module splitting only if its catalogue grows materially or measured loading shows a real issue.
- Keep the existing authoring convention of template-literal lyrics and exact stanza spacing.

## 5. Integrity and implementation constraints

- This audit made no changes to devotional content or app behavior.
- Preserve Pooja Vidhanam content exactly as authored; do not translate or rewrite protected puja text.
- Any future extraction must preserve Telugu/Sanskrit text, punctuation, line breaks, stanza order, and HTML structure.
- Keep context-specific ritual instructions and explanations with their consuming Pooja section.
- Stable IDs must survive file moves; do not use display titles as identifiers.
- Update app asset versions and service-worker cache versions when implementation changes require it.
- Implement and verify on `development` only. Do not merge into `main` without explicit approval.
- Do not combine these content changes with unrelated UI redesign.

## 6. Audit conclusion

The next best implementation is **CONTENT-02A: canonicalize the four Bhagavad Gita passages shared by Home Daily Wisdom and the Scripture library**, followed by **CONTENT-02B: split Daily Mantras into three grouped sources**.

The Scripture architecture redesign should be planned separately before coding. Bhajans and Pooja sections should remain in their current structures for now.
