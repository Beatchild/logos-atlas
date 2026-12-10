# LOGOS ATLAS — 3,500-Year Interactive Visual Atlas (KA + EN)

A global bilingual (**Georgian + English**) interactive visual atlas mapping 3,500 years of **Old & New Testament Scripture**, **Greek Antiquity**, **Church Fathers**, **Georgian Monastic Academies** (Tao-Klarjeti, Mount Sinai, Athos Iviron, Black Mountain, Ikalto, Gelati), and **Modern Philosophy, Science & Art** (through Merab Mamardashvili, Jean Baudrillard, Martin Heidegger, Emmanuel Levinas, Hannah Arendt, Paul Ricoeur, and Alan Turing / AI).

## Architecture & Key Modules
- **Dual-Audience Experience:**
  - **Simple & Kids Mode (`/simple`):** Zero-jargon Interactive Opening Bridge Card, 5 Era Doors, 16 accessible 20-second stories with Read Aloud narration, and smooth 1-click graduation into the Full Atlas.
  - **Full Researcher Atlas (`/`):** 90 curated nodes, 200+ typed connections, **38 hand-crafted deep bilingual connection dossiers** (with original Hebrew/Greek/Latin/Old Georgian quotes and analysis), 60 FPS Astrolabe unfolding choreography, `▶ Unfold 3,500 Years` cinematic timeline, Shortest Path, Knockout Impact Simulator, and 2x Retina PNG / SVG poster export.
- **338,733 Real Biblical Cross-References (`/?engine=bible66` & `/api/crossrefs/[ref]`):**
  - Powered by [OpenBible.info](https://www.openbible.info/labs/cross-references/) (**CC-BY 4.0**), sharded across all 66 canonical books with Orthodox 77-book Septuagint (LXX) ↔ 66-book Masoretic Psalm versification mapping.
- **5 International Digital Humanities Benchmarks:**
  - **Stanford ORBIS** Manuscript Travel Simulator (`/artifacts`)
  - **The Met / IIIF** Deep-Zoom Archival Plate Inspector (`/artifacts`)
  - **Perseus / Scaife** Original Word Morphology Inspector (`/reading`)
  - **The Pudding** Interactive Visual Scrollytelling (`/debates`)
  - **Stanford Encyclopedia of Philosophy (SEP)** Academic Citation Cards (APA 7, Chicago, BibTeX) on all **90 static SSG `/node/[id]` pages**.
- **Researcher Tools:** Side-by-Side Thinker Comparator, 4 Curated Thematic Journeys, Researcher Notebook with localStorage Bookmarks + Print/PDF Monograph export, Obsidian `.md` & Anki `.tsv` export, Citation-Locked AI Researcher (`/api/ask`), Offline PWA Service Worker, Schema.org JSON-LD, and `/llms.txt` for AI Search (GEO).

## Running Locally
```bash
npm install
npm test          # 18 test suites (47 tests)
npm run typecheck # TypeScript strict check
npm run build     # Production build (108 static + dynamic routes)
npm run start     # Serves on http://localhost:3000
```

## Academic Attribution
- Scriptural Cross-References: **OpenBible.info** (CC-BY 4.0)
- Georgian Philology & Manuscripts: **TITUS Frankfurt**, **Sinai Palimpsests Project**, **National Centre of Manuscripts (Tbilisi)**
- Classical Texts: **Perseus Digital Library**
