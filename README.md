# LOGOS ATLAS

**3,500 Years of Scripture, Greek Antiquity, Church Fathers, Georgian Monastic Academies & Modern Philosophy — on One Living Interactive Map.**

Built with **Next.js 15 (App Router)**, **React 19**, **TypeScript 5**, **Tailwind CSS v4**, and **Vitest**. Bilingual from the ground up (**Georgian `KA` + English `EN`**) with dual **77-Book Orthodox Septuagint ↔ 66-Book Protestant** canon support.

---

## Key Capabilities

### 1. Three Interactive Visualization Engines
- **Circos · 82 Curated Nodes:** Visual Cinnamon-inspired radial chord atlas spanning 5 eras (*Old Testament · Greek Antiquity & Bridge · New Testament · Church Fathers & Gelati · Modern Philosophy*), PageRank-balanced horizontal callouts, 60 FPS directional light particles, Zoom & Pan, Chronological Time-Scrubber, Life Themes, Shortest Path BFS, and Knock-Out ("Remove Plato") Influence Simulator.
- **Bible · 66 (338,733 Real Cross-References):** Aggregated inter-book Circos map from the complete **OpenBible.info** dataset across all 66 canonical books with an **OT ↔ NT Bridge** filter, per-book stats, and **SVG + 2x Retina PNG** poster export.
- **Cosmograph 60 FPS:** Interactive HTML5 Canvas force-directed physics galaxy with live node dragging.

### 2. Debates, Councils, Concepts & Psychology
- **10 Great Historical Debates** & **6 Concept Biographies** (*Hypostasis/Persona*, *Logos*, *Acedia*, *Agape*, *Synergy*, *Apophaticism*) & **3 Curated Visual Essays**.
- **2,000-Year Church River:** Interactive branching tree of the 7 Ecumenical Councils, 1054 Great Schism, and 1517 Reformation.
- **Desert Fathers ↔ Modern Psychology:** Mapping *Logismoi*, *Acedia*, *Nepsis*, and *Apatheia* to CBT, Viktor Frankl, and metacognitive awareness.

### 3. Reading, Translation Diff, Quadriga & 338k Live Explorer
- **6 Landmark Passages** (*John 1:1–5*, *Genesis 1:1–3*, *Psalm 109/110*, *Job 38:1–7*, *Isaiah 53:3–5*, *1 Cor 13:1–8*) with Old Georgian (Athonite) ↔ Modern ↔ Original Greek/Hebrew diff, Chiasm mirror diagrams, and 4-Fold Quadriga Prism.
- **Live 338,733 Cross-References Explorer** (`/api/crossrefs/[ref]?canon=77|66`) with automatic LXX ↔ MT Psalm mapping (`PSA.109` LXX ↔ `PSA.110` MT).
- **Eusebian 4th-Century Canon Tables:** Interactive 4-Gospel Synoptic Matrix.

### 4. Artifacts, Georgian Heritage & Sensory Studio
- **3,500-Year Geo-Chronological Map** (Jerusalem → Athens → Alexandria → Mtskheta → Constantinople → Mount Sinai → Athos Iviron → Gelati Academy → Paris → Wittenberg).
- **Mount Sinai Georgian Khanmeti Palimpsest Simulator** (interactive multispectral UV reveal lens).
- **Georgian Cross-Dome Cathedral X-Ray** (architectural cross-section with OT/NT symbolism).
- **Liturgical Year Wheel** & **Bible Alphabets Lab** (*Georgian Asomtavruli*, *Armenian*, *Coptic*, *Gothic*, *Cyrillic*, *Ge'ez*).
- **Acoustics & Optics Studio:** Real-time Web Audio API 3-voice Georgian polyphony mixer, Byzantine Ison, Gregorian chant, and interactive Reverse Perspective vs. Renaissance Linear Optics canvas.

### 5. Knowledge Mastery, AI Researcher & Open Ecosystem
- **Citation-Locked AI Researcher (`/api/ask`):** Grounded bilingual Q&A over all 82 nodes and 338k cross-references (works locally with zero API key; optionally enhanced when `GEMINI_API_KEY` is set).
- **6-Degrees Trail Puzzle & Quote Quiz**, **Personal Fog-of-War Progress**, **Obsidian `[[WikiLinks]]` Markdown Export**, **Shareable URL Deep-Links**, **Dynamic OpenGraph Image**, and frameless **`/embed` Widget Route**.

---

## Local Development

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # Run Vitest unit & API suite (42 tests)
npm run typecheck  # TypeScript strict check
npm run build      # Production Next.js build
npm run start      # Start production server
```

### Optional Environment Variables
```bash
NEXT_PUBLIC_SITE_URL=https://logos-atlas.example.com
GEMINI_API_KEY=your_optional_gemini_key
```

---

## Data Attribution
- **Biblical Cross-References:** [OpenBible.info](https://www.openbible.info/labs/cross-references/) (Creative Commons Attribution 4.0 International — CC-BY 4.0), sharded into 66 per-book JSON files (`data/openbible/*.json`).
- **Curated Patristic, Philosophical & Georgian Knowledge Graph:** Open Git TypeScript modules (`src/data/knowledge/*`) with verifiable external primary archive links (Perseus, New Advent, Stanford Encyclopedia of Philosophy, TITUS Georgian Corpus, Sinai Palimpsests Project).
