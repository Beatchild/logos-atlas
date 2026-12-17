# LOGOS ATLAS — 3,500-Year Interactive Atlas of Scripture, Fathers, Georgia & Philosophy

**Live Platform:** [https://logos-atlas.tbilisimap.workers.dev](https://logos-atlas.tbilisimap.workers.dev)

Bilingual (**Georgian `KA` + English `EN`**, plus a **6-Language Global Heritage Bridge** in `KA · EN · EL · FR · UK · HY`) interactive visual encyclopedia tracing 3,500 years of continuous intellectual, spiritual, artistic, and scientific dialogue — from Old Testament Scripture and Greek Antiquity to the Church Fathers, Georgia's monastic academies (Sinai, Mount Athos, Gelati, Ikalto), and Modern Philosophy & Science.

---

## Core Architecture & Features

- **Interactive 2D Circos, Galaxy & 3D Cosmos Views:** 94 curated historical nodes across 5 eras (`1400 BC – 2026 AD`), interactive 3D helical time-cosmos (`3D` toggle), shortest-path explorer, knockout influence simulator, and 1080×1350 Museum Card / PNG Poster export.
- **All 338,733 OpenBible Cross-References Live on Edge CDN:** All 66 sharded Bible book JSONs (`31,102` verses) served directly from Cloudflare Edge with Orthodox 77-book Septuagint (`LXX`) ↔ 66-book Masoretic Psalm versification mapping.
- **Complete Scripture & Living Tradition:**
  - Book-by-Book Passports for all **77 Bible Books** (`39 OT + 11 Deuterocanon + 27 NT`)
  - **4-Gospel Harmony** (20 events), **7 Signs & 7 'I AM' Sayings of John**, **Verse-by-Verse Reader**, **Tension Layer**, **400-Year Intertestamental Bridge**, and **8 Biblical Eras Ribbon**
  - **Divine Liturgy (8 steps)**, **Nicene Creed (12 articles)**, **13 Great Feasts**, **9 Beatitudes**, **7 Mysteries**, **10 Commandments**, **Lord's Prayer (7 Petitions)**, **Annotated Prayer Library (Old Georgian ↔ Modern)**, **Holy Week 7-Day Guide**, and **Live Monthly Liturgical Calendar**
- **History, Councils & Philosophy:**
  - All **7 Ecumenical Councils** + **Interactive Council Simulator** (*What if another position had won?*)
  - **13 Great Debates**, **Thinker Desk Library Graph** (*What was on their desk?*), **Draw Your Own Connection Lab**, **Intellectual Compass**, **AI-Era Christian Anthropology**, **Church & Power (5 Models)**, **2,000-Year Synchronous Chronicle**, and **3 Civilizational Pillars** (Medicine, Law, University)
- **Georgian & Global Sacred Heritage:**
  - All **13 Assyrian Fathers**, **16 Georgian Cathedrals & Monastic Centers Abroad** (Athos, Jerusalem, Sinai, Petritsoni), **20-Pin Sacred Geo-Map**, **5 Illuminated Georgian Gospels & Marginalia**, **Georgian Monastic Vine & Ecology**, **Autocephaly Chronicle**, **IIIF Museum Manuscript Archives**, **Reverse Perspective Optical Demo**, **4 World Masterpiece X-Rays**, **Manuscript Restorer Lab**, **3 Curated Digital Exhibitions** (*History of Light*, *Philosophy of Silence*, *Desert & City*), and **Sacred Acoustics Studio** (real archival audio + 3-voice Georgian polyphony isolator + Music Notation Evolution)
- **Universal Search, Education & Open Data:**
  - Instant `Ctrl+K` Universal Search across all nodes, Bible books, glossary, councils, monuments, characters, apostles, and symbols
  - **4 Guided Multi-Day Study Tracks** (`localStorage` progress + Anki `.tsv` & Obsidian `.md` export), **Teacher Hub** (6 ready 45-minute lesson plans + A4 Print), **12 Family Evening Stories**, **30 Golden Quotes Treasury**, **Personal Discovery Map (Fog of War)**, **Printable QR Posters**, **Embeddable `<iframe>` Generator**, **Open JSON Archive**, **Presentation Mode**, and **Offline PWA (`sw.js`)**.

---

## Local Development & Verification

```bash
npm install
npm run dev          # Local dev server at http://localhost:3000
npm test             # Run Vitest suite (21 files, 68 tests)
npm run typecheck    # TypeScript strict check
node scripts/build-static.mjs  # Build 107 static pages -> ./out
cf deploy ./out      # Deploy to Cloudflare Workers Static Assets
```

## Open-Source Attribution

- **Biblical Cross-References:** [OpenBible.info](https://www.openbible.info/labs/cross-references/) (CC-BY 4.0)
- **Archival Plates & Sacred Audio:** Verified Public Domain / Creative Commons museum holdings (Wikimedia Commons, Met Museum, National Center of Manuscripts of Georgia, Sinai Palimpsests Project).
