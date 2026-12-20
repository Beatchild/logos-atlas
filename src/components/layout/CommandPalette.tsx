"use client";

import React, { useMemo, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";
import { UI_STRINGS } from "@/data/ui-strings";
import { BIBLE_77_BOOKS } from "@/data/knowledge/bible-77-passports";
import { ASSYRIAN_FATHERS, CHRISTIAN_GLOSSARY, ECUMENICAL_COUNCILS } from "@/data/knowledge/christian-grand-expansion";
import { GEORGIAN_MONUMENTS } from "@/data/knowledge/monumental-expansion";
import { BIBLICAL_CHARACTERS, SACRED_SYMBOLS_GUIDE } from "@/data/knowledge/bible-people-symbols-harmony";
import { TWELVE_APOSTLES } from "@/data/knowledge/exhibition-library-apostles";
import { ALL_DIRECTORY_THINKERS } from "@/data/thinkers-archive";
import { ENCYCLOPEDIA_100 } from "@/data/knowledge/encyclopedia-100";
import { MASTER_TIMELINE_2000 } from "@/data/knowledge/timeline-2000-years";
import { GEORGIA_25_SACRED_SITES } from "@/data/knowledge/georgia-25-sacred-sites";
import { SACRED_ART_30_MASTERPIECES } from "@/data/knowledge/sacred-art-30-masterpieces";
import { BIBLE_LIFE_TOPICS_24 } from "@/data/knowledge/bible-life-topics-24";
import { PRAYER_HYMN_TREASURY } from "@/data/knowledge/prayer-hymn-treasury-24";
import { GEORGIAN_SACRED_CLASSICS } from "@/data/knowledge/georgian-hagiography-reader";
import { GOSPEL_MIRACLES_37, GOSPEL_PARABLES_40 } from "@/data/knowledge/gospel-parables-miracles";
import { LITURGICAL_12_FEASTS_AND_PASCHA } from "@/data/knowledge/liturgical-12-feasts-lent";
import { EXISTENTIAL_QUESTIONS_20, GREAT_DEBATES_12 } from "@/data/knowledge/great-debates-and-questions";
import { GEORGIAN_ARCHITECTURE_EVOLUTION } from "@/data/knowledge/georgian-architecture-evolution";
import { MINI_COURSES_7DAY } from "@/data/knowledge/mini-courses-7day";
import { HISTORIC_COUNCILS_19, PROPHETS_AND_APOSTLES_32 } from "@/data/knowledge/councils-and-prophets-corpus";
import { PATRISTIC_ANTHOLOGY_60 } from "@/data/knowledge/patristic-anthology-60";
import { WOMEN_OF_FAITH_30 } from "@/data/knowledge/women-of-faith-30";
import { HISTORICAL_JOURNEYS_5 } from "@/data/knowledge/historical-journeys-5";
import { GEORGIAN_GOSPEL_MANUSCRIPTS } from "@/data/knowledge/georgian-gospel-manuscripts";
import { RUSTAVELI_40_STANZAS } from "@/data/knowledge/rustaveli-40-atlas";
import { BIBLICAL_CITIES_50 } from "@/data/knowledge/biblical-cities-50";
import { GEORGIAN_THOUGHT_50 } from "@/data/knowledge/georgian-thought-50";
import { LESSON_PLANS_20 } from "@/data/knowledge/lesson-plans-20";

export function CommandPalette() {
  const {
    lang,
    cmdOpen,
    setCmdOpen,
    visibleNodes,
    eraColors,
    engine,
    setEngine,
    setLens,
    toggleKnockout,
    runShortestPath,
    setPathBarOpen,
    toggleTheme,
    selectNode,
    setSimpleMode,
  } = useAtlas();

  const [query, setQuery] = useState("");
  const ui = UI_STRINGS[lang];
  const isKa = lang === "ka";

  const actions = useMemo(
    () => [
      {
        id: "open-full-bible",
        title: isKa ? "ბიბლიის სრული მკითხველი (66 წიგნი · 1,186 თავის განმარტება)" : "Full Georgian Bible Reader (66 Books · 1,186 Commentaries)",
        sub: isKa ? "100% თავების განმარტება, 338,733 პარალელი, 365-დღიანი გეგმა" : "100% chapter commentaries, 338,733 cross-refs, 365-day plan",
        code: "BIBLE",
        run: () => {
          setSimpleMode(false);
          setLens("reading");
        },
      },
      {
        id: "open-concordance-30k",
        title: isKa ? "30,478-მუხლიანი სრულტექსტოვანი კონკორდანსი" : "30,478-Verse Full-Text Bible Concordance",
        sub: isKa ? "სიტყვის ძიება მთელ ბიბლიაში და Top-12 წიგნის სიხშირის ატლასი" : "Instant Georgian word search & per-book frequency chart",
        code: "30K",
        run: () => {
          setSimpleMode(false);
          setLens("reading");
          window.setTimeout(() => {
            document.getElementById("reading-concordance")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-intertextuality",
        title: isKa ? "ძველი → ახალი აღთქმის ინტერტექსტუალობის რუკა" : "Old → New Testament Intertextuality Map",
        sub: isKa ? "ციტატები, ექოები და ტიპოლოგია — 1-კლიკით ორივე მუხლზე გადასვლა" : "Quotations, echoes & typology — jump to both passages",
        code: "OT→NT",
        run: () => {
          setSimpleMode(false);
          setLens("reading");
          window.setTimeout(() => {
            document.getElementById("reading-intertextuality")?.scrollIntoView({ behavior: "smooth" });
          }, 250);
        },
      },
      {
        id: "open-interlinear-25",
        title: isKa ? "3-ენოვანი ბიბლიური ინტერლინეარი (25 პასაჟი)" : "Trilingual Biblical Interlinear Lab (25 Passages)",
        sub: isKa ? "ებრაული/ბერძნული · Strong-ის კოდები · ძველქართული · თანამედროვე" : "Hebrew/Greek · Strong's codes · Classical Georgian · Modern",
        code: "ORIG",
        run: () => {
          setSimpleMode(false);
          setLens("reading");
          window.setTimeout(() => {
            document.getElementById("reading-interlinear")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-sanctuary-offline",
        title: isKa ? "Sanctuary მკითხველი + ოფლაინ 66-წიგნიანი ბიბლია" : "Sanctuary Full-Screen Reader & Offline 66-Book Bible",
        sub: isKa ? "ობსიდიანი/სეფია/ქაღალდი · აუდიო ძილის ტაიმერით · PWA ოფლაინი" : "Obsidian/Sepia/Paper · Audio with sleep timer · Offline PWA",
        code: "PWA",
        run: () => {
          setSimpleMode(false);
          setLens("reading");
          window.setTimeout(() => {
            document.getElementById("reading-sanctuary-offline")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-concept-dna",
        title: isKa ? "იდეების დნმ (8 გრაფი) და გავლენის ჯაჭვი (A → B)" : "Concept DNA Graph (8 Threads) & Influence Path (A → B)",
        sub: isKa ? "3,500-წლიანი იდეების გენეალოგია და უმოკლესი ბილიკი მოაზროვნეებს შორის" : "Trace 8 ideas across 3,500 years or find shortest thinker bridge",
        code: "DNA",
        run: () => {
          setSimpleMode(false);
          setLens("debates");
          window.setTimeout(() => {
            document.getElementById("debates-concept-dna")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-era-playlists",
        title: isKa ? "ეპოქების 6-ღერძიანი მატრიცა და სასწავლო ფლეილისტები" : "6-Axis Era Comparator & Shareable Study Playlists",
        sub: isKa ? "ათენი vs გელათი · კაპადოკია vs AI · უპაროლო გაზიარებადი კრებულები" : "Athens vs Gelati · Cappadocia vs AI · Shareable URL playlists",
        code: "ERA",
        run: () => {
          setSimpleMode(false);
          setLens("debates");
          window.setTimeout(() => {
            document.getElementById("debates-era-playlists")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-ask-atlas",
        title: isKa ? "კითხე ატლასს — 6 კორპუსის კვლევის ასისტენტი" : "Ask the Atlas — 6-Corpus Grounded Research Assistant",
        sub: isKa ? "გადამოწმებული პასუხი ბიბლიიდან, მამებიდან, რუსთაველიდან + Markdown" : "Verified multi-corpus dossier with Markdown export",
        code: "ASK",
        run: () => {
          setSimpleMode(true);
          window.setTimeout(() => {
            document.getElementById("ask-atlas-studio")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-daily-lectionary",
        title: isKa ? "ცოცხალი დღის ლიტურგიკა (სახარება · სამოციქულო · ფსალმუნი)" : "Real-Time Daily Lectionary & Saints Calendar",
        sub: isKa ? "დღევანდელი დღესასწაული, დღის საკითხავები და დღის სიტყვა" : "Today's feast/saint, Gospel, Epistle, Psalm & reflection",
        code: "DAY",
        run: () => {
          setSimpleMode(true);
          window.setTimeout(() => {
            document.getElementById("daily-lectionary")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-museum-exhibitions",
        title: isKa ? "3 სრულეკრანიანი მუზეუმური გამოფენა + აუდიო-გიდი" : "3 Full-Screen Museum Exhibitions + Audio Guide",
        sub: isKa ? "საქართველოს სინათლე · წმინდა არქიტექტურა · ლოგოსის სახეები" : "Georgian Light · Sacred Architecture · Faces of the Logos",
        code: "MUSE",
        run: () => {
          setSimpleMode(false);
          setLens("artifacts");
          window.setTimeout(() => {
            document.getElementById("artifacts-museum-exhibitions")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-georgia-pilgrimage",
        title: isKa ? "საქართველოს 12 მხარის სულიერი ატლასი და 6 მარშრუტი" : "Georgia 12-Region Sacred Atlas & 6 Pilgrimage Routes",
        sub: isKa ? "12 მხარე + 4 უცხოეთის კერა + 1–3-დღიანი მარშრუტების დამგეგმავი" : "12 regions + 4 diaspora centers + 1–3 day route planner",
        code: "GEO",
        run: () => {
          setSimpleMode(false);
          setLens("artifacts");
          window.setTimeout(() => {
            document.getElementById("artifacts-georgia-pilgrimage")?.scrollIntoView({ behavior: "smooth" });
          }, 180);
        },
      },
      {
        id: "open-polyphony-2",
        title: isKa ? "ქართული 3-ხმიანი გალობის სტუდია 2.0 (24 საგალობელი)" : "Georgian 3-Voice Polyphony Studio 2.0 (24 Chants)",
        sub: isKa ? "ცოცხალი პარტიტურა, სოლო ვარჯიში, BPM და ტონალობის ტრანსპოზიცია" : "Live 3-voice score, solo practice, BPM & pitch transpose",
        code: "CHANT",
        run: () => {
          setSimpleMode(false);
          setLens("studio");
        },
      },
      {
        id: "switch-engine",
        title: isKa ? "გადართე გალაქტიკაზე (60 FPS) / წრიულ ატლასზე" : "Toggle Galaxy 60 FPS / Circos Atlas",
        sub: isKa ? "ინტერაქტიული ძალოვანი გრაფი 82 კვანძით" : "Live force-directed physics across 82 nodes",
        code: "60FPS",
        run: () => {
          setLens("atlas");
          setEngine(engine === "circos" ? "cosmos" : "circos");
        },
      },
      {
        id: "bible-66",
        title: isKa ? "ბიბლიის 66 წიგნის კავშირების რუკა" : "66-Book Biblical Cross-References Map",
        sub: isKa ? "წიგნთაშორისი პარალელების წრე" : "Inter-book radial map",
        code: "338K",
        run: () => {
          setLens("atlas");
          setEngine("bible66");
        },
      },
      {
        id: "knockout-plato",
        title: isKa ? "გამორთე პლატონი (გავლენის სიმულაცია)" : "Remove Plato (Influence Simulator)",
        sub: isKa ? "ნახე რა იცვლება 3,500-წლიან გრაფში" : "Observe downstream dimming across 3,500 years",
        code: "SIM",
        run: () => {
          setLens("atlas");
          toggleKnockout("plato");
        },
      },
      {
        id: "path-gelati",
        title: isKa ? "უმოკლესი გზა: დაბადება 1:1 → იოანე პეტრიწი" : "Shortest Path: Genesis 1:1 → Ioane Petritsi",
        sub: isKa ? "ძველი აღთქმიდან XII ს. გელათის აკადემიამდე" : "From Old Testament to 12th-c. Gelati Academy",
        code: "PATH",
        run: () => {
          setLens("atlas");
          setPathBarOpen(true);
          runShortestPath("gen-1", "petritsi");
        },
      },
      {
        id: "theme",
        title: isKa ? "გადართე საარქივო პერგამენტზე / ობსიდიანზე" : "Toggle Archival Vellum / Obsidian Theme",
        sub: isKa ? "დღის კოდექსი ან ღამის ასტროლაბი" : "Daylight manuscript or midnight astrolabe",
        code: "THEME",
        run: () => toggleTheme(),
      },
    ],
    [engine, isKa, runShortestPath, setEngine, setLens, setPathBarOpen, setSimpleMode, toggleKnockout, toggleTheme]
  );

  const q = query.trim().toLowerCase();

  // Universal Encyclopedia Search (1,009 Thinkers, 100 Concepts, 77 Books, 60 Timeline, 30 Art, 25 Sacred Sites, 24 Life Topics, 16 Prayers, 12 Georgian Classics)
  const matchedEncyclopedia = useMemo(() => {
    if (!cmdOpen || q.length < 2) return [];
    const hits: Array<{ id: string; title: string; sub: string; tag: string; nodeId: string; lens?: "atlas" | "reading" | "debates" | "artifacts" }> = [];
    for (const e of ENCYCLOPEDIA_100) {
      if (`${e.ka} ${e.en} ${e.original} ${e.defKa} ${e.defEn}`.toLowerCase().includes(q)) {
        hits.push({ id: `enc-${e.id}`, title: `${isKa ? e.ka : e.en} (${e.original})`, sub: isKa ? e.defKa : e.defEn, tag: isKa ? "ენციკლოპედია" : "CONCEPT", nodeId: e.nodeId });
      }
    }
    for (const t of BIBLE_LIFE_TOPICS_24) {
      if (`${t.titleKa} ${t.titleEn} ${t.noteKa} ${t.noteEn}`.toLowerCase().includes(q)) {
        hits.push({ id: `life-${t.id}`, title: isKa ? t.titleKa : t.titleEn, sub: isKa ? t.noteKa : t.noteEn, tag: isKa ? "რა წავიკითხო" : "LIFE TOPIC", nodeId: "matthew-sermon", lens: "reading" });
      }
    }
    for (const p of PRAYER_HYMN_TREASURY) {
      if (`${p.titleKa} ${p.titleEn} ${p.originKa} ${p.textKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `pr-${p.id}`, title: isKa ? p.titleKa : p.titleEn, sub: isKa ? p.originKa : p.originEn, tag: isKa ? "ლოცვანი" : "PRAYER", nodeId: p.nodeId, lens: "reading" });
      }
    }
    for (const gc of GEORGIAN_SACRED_CLASSICS) {
      if (`${gc.titleKa} ${gc.titleEn} ${gc.authorKa} ${gc.authorEn}`.toLowerCase().includes(q)) {
        hits.push({ id: `gc-${gc.id}`, title: isKa ? gc.titleKa : gc.titleEn, sub: `${isKa ? gc.authorKa : gc.authorEn} · ${gc.year}`, tag: isKa ? "ჰაგიოგრაფია" : "CLASSIC", nodeId: gc.relatedNodeId, lens: "reading" });
      }
    }
    for (const s of GEORGIA_25_SACRED_SITES) {
      if (`${s.nameKa} ${s.nameEn} ${s.regionKa} ${s.summaryKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `site-${s.id}`, title: isKa ? s.nameKa : s.nameEn, sub: `${s.century} · ${isKa ? s.regionKa : s.regionEn}`, tag: isKa ? "მონასტერი" : "SACRED SITE", nodeId: s.nodeId });
      }
    }
    for (const art of SACRED_ART_30_MASTERPIECES) {
      if (`${art.titleKa} ${art.titleEn} ${art.creatorKa} ${art.creatorEn}`.toLowerCase().includes(q)) {
        hits.push({ id: `art-${art.id}`, title: isKa ? art.titleKa : art.titleEn, sub: `${isKa ? art.creatorKa : art.creatorEn} · ${art.year}`, tag: isKa ? "შედევრი" : "MASTERPIECE", nodeId: art.nodeId });
      }
    }
    for (const ev of MASTER_TIMELINE_2000) {
      if (`${ev.titleKa} ${ev.titleEn} ${ev.year} ${ev.descKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `tl-${ev.id}`, title: `${ev.year} · ${isKa ? ev.titleKa : ev.titleEn}`, sub: isKa ? ev.descKa : ev.descEn, tag: isKa ? "ქრონიკა" : "TIMELINE", nodeId: ev.nodeId });
      }
    }
    for (const par of GOSPEL_PARABLES_40) {
      if (`${par.titleKa} ${par.titleEn} ${par.themeKa} ${par.meaningKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `par-${par.id}`, title: isKa ? par.titleKa : par.titleEn, sub: isKa ? par.meaningKa : par.meaningEn, tag: isKa ? "იგავი" : "PARABLE", nodeId: "luke", lens: "reading" });
      }
    }
    for (const mir of GOSPEL_MIRACLES_37) {
      if (`${mir.titleKa} ${mir.titleEn} ${mir.meaningKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `mir-${mir.id}`, title: isKa ? mir.titleKa : mir.titleEn, sub: isKa ? mir.meaningKa : mir.meaningEn, tag: isKa ? "სასწაული" : "MIRACLE", nodeId: "luke", lens: "reading" });
      }
    }
    for (const f of LITURGICAL_12_FEASTS_AND_PASCHA) {
      if (`${f.titleKa} ${f.titleEn} ${f.dateKa} ${f.meaningKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `feast-${f.id}`, title: isKa ? f.titleKa : f.titleEn, sub: `${isKa ? f.dateKa : f.dateEn} · ${isKa ? f.meaningKa : f.meaningEn}`, tag: isKa ? "დღესასწაული" : "FEAST", nodeId: f.nodeId, lens: "reading" });
      }
    }
    for (const d of GREAT_DEBATES_12) {
      if (`${d.titleKa} ${d.titleEn} ${d.questionKa} ${d.synthesisKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `deb-${d.id}`, title: isKa ? d.titleKa : d.titleEn, sub: isKa ? d.questionKa : d.questionEn, tag: isKa ? "დებატი" : "DEBATE", nodeId: d.nodeAId });
      }
    }
    for (const eq of EXISTENTIAL_QUESTIONS_20) {
      if (`${eq.questionKa} ${eq.questionEn} ${eq.georgianVoiceKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `eq-${eq.id}`, title: isKa ? eq.questionKa : eq.questionEn, sub: isKa ? eq.bibleVoiceKa : eq.bibleVoiceEn, tag: isKa ? "კითხვა" : "QUESTION", nodeId: eq.georgianNodeId });
      }
    }
    for (const ar of GEORGIAN_ARCHITECTURE_EVOLUTION) {
      if (`${ar.monumentKa} ${ar.monumentEn} ${ar.typeKa} ${ar.innovationKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `arch-${ar.id}`, title: isKa ? ar.monumentKa : ar.monumentEn, sub: `${ar.year} · ${isKa ? ar.typeKa : ar.typeEn}`, tag: isKa ? "ხუროთმოძღვრება" : "ARCHITECTURE", nodeId: ar.nodeId });
      }
    }
    for (const mc of MINI_COURSES_7DAY) {
      if (`${mc.titleKa} ${mc.titleEn} ${mc.subtitleKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `mc-${mc.id}`, title: isKa ? mc.titleKa : mc.titleEn, sub: isKa ? mc.subtitleKa : mc.subtitleEn, tag: isKa ? "7-დღიანი კურსი" : "COURSE", nodeId: "st-nino" });
      }
    }
    for (const cn of HISTORIC_COUNCILS_19) {
      if (`${cn.titleKa} ${cn.titleEn} ${cn.placeKa} ${cn.decisionKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `cn-${cn.id}`, title: `${cn.year} · ${isKa ? cn.titleKa : cn.titleEn}`, sub: isKa ? cn.decisionKa : cn.decisionEn, tag: isKa ? "საეკლესიო კრება" : "COUNCIL", nodeId: cn.nodeId });
      }
    }
    for (const pa of PROPHETS_AND_APOSTLES_32) {
      if (`${pa.nameKa} ${pa.nameEn} ${pa.meaningKa} ${pa.messageKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `pa-${pa.id}`, title: isKa ? pa.nameKa : pa.nameEn, sub: isKa ? pa.messageKa : pa.messageEn, tag: isKa ? "წინასწარმეტყველი / მოციქული" : "PROPHET / APOSTLE", nodeId: pa.nodeId });
      }
    }
    for (const pt of PATRISTIC_ANTHOLOGY_60) {
      if (`${pt.authorKa} ${pt.authorEn} ${pt.workKa} ${pt.workEn} ${pt.quoteKa} ${pt.quoteEn}`.toLowerCase().includes(q)) {
        hits.push({ id: `pat-${pt.id}`, title: `${isKa ? pt.authorKa : pt.authorEn} · ${isKa ? pt.workKa : pt.workEn}`, sub: isKa ? pt.quoteKa : pt.quoteEn, tag: isKa ? "პატრისტიკა" : "PATRISTICS", nodeId: pt.nodeId, lens: "reading" });
      }
    }
    for (const wm of WOMEN_OF_FAITH_30) {
      if (`${wm.nameKa} ${wm.nameEn} ${wm.roleKa} ${wm.legacyKa} ${wm.quoteKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `wm-${wm.id}`, title: isKa ? wm.nameKa : wm.nameEn, sub: `${wm.era} · ${isKa ? wm.roleKa : wm.roleEn}`, tag: isKa ? "ქალი მოღვაწე" : "WOMEN", nodeId: wm.nodeId });
      }
    }
    for (const jr of HISTORICAL_JOURNEYS_5) {
      if (`${jr.titleKa} ${jr.titleEn} ${jr.regionKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `jr-${jr.id}`, title: isKa ? jr.titleKa : jr.titleEn, sub: `${jr.era} · ${isKa ? jr.regionKa : jr.regionEn}`, tag: isKa ? "მარშრუტი" : "ROUTE", nodeId: jr.stops[0].nodeId, lens: "artifacts" });
      }
      for (const st of jr.stops) {
        if (`${st.placeKa} ${st.placeEn} ${st.titleKa} ${st.titleEn}`.toLowerCase().includes(q)) {
          hits.push({ id: `jst-${st.id}`, title: `${isKa ? st.placeKa : st.placeEn} — ${isKa ? st.titleKa : st.titleEn}`, sub: isKa ? jr.titleKa : jr.titleEn, tag: isKa ? "გაჩერება" : "STOP", nodeId: st.nodeId, lens: "artifacts" });
        }
      }
    }
    for (const ms of GEORGIAN_GOSPEL_MANUSCRIPTS) {
      if (`${ms.titleKa} ${ms.titleEn} ${ms.originKa} ${ms.breakthroughKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `ms-${ms.id}`, title: `${isKa ? ms.titleKa : ms.titleEn} (${ms.year})`, sub: isKa ? ms.breakthroughKa : ms.breakthroughEn, tag: isKa ? "ხელნაწერი" : "CODEX", nodeId: ms.relatedNodeId, lens: "reading" });
      }
    }
    for (const rs of RUSTAVELI_40_STANZAS) {
      if (`${rs.quoteKa} ${rs.quoteEn} ${rs.echoSourceKa} ${rs.insightKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `rus-${rs.id}`, title: `${rs.stanzaRef} · ${isKa ? rs.quoteKa : rs.quoteEn}`, sub: isKa ? rs.echoSourceKa : rs.echoSourceEn, tag: isKa ? "რუსთაველი" : "RUSTAVELI", nodeId: rs.nodeId });
      }
    }
    for (const ct of BIBLICAL_CITIES_50) {
      if (`${ct.nameKa} ${ct.nameEn} ${ct.summaryKa} ${ct.archaeologyKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `city-${ct.id}`, title: isKa ? ct.nameKa : ct.nameEn, sub: `${ct.keyRef} · ${isKa ? ct.summaryKa : ct.summaryEn}`, tag: isKa ? "ბიბლიური ქალაქი" : "CITY", nodeId: ct.nodeId });
      }
    }
    for (const gt of GEORGIAN_THOUGHT_50) {
      if (`${gt.authorKa} ${gt.authorEn} ${gt.workKa} ${gt.quoteKa} ${gt.commentaryKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `gt-${gt.id}`, title: `${isKa ? gt.authorKa : gt.authorEn} · ${isKa ? gt.workKa : gt.workEn}`, sub: isKa ? gt.quoteKa : gt.quoteEn, tag: isKa ? "ქართული აზრი" : "GEORGIAN", nodeId: gt.nodeId, lens: "reading" });
      }
    }
    for (const lp of LESSON_PLANS_20) {
      if (`${lp.titleKa} ${lp.titleEn} ${lp.discussionQuestionKa}`.toLowerCase().includes(q)) {
        hits.push({ id: `lp-${lp.id}`, title: isKa ? lp.titleKa : lp.titleEn, sub: `${lp.duration} · ${isKa ? lp.levelKa : lp.levelEn}`, tag: isKa ? "გაკვეთილი" : "LESSON", nodeId: lp.nodeId });
      }
    }
    for (const th of ALL_DIRECTORY_THINKERS) {
      if (`${th.ka.name} ${th.en.name} ${th.ka.role} ${th.en.role}`.toLowerCase().includes(q)) {
        hits.push({ id: `th-${th.id}`, title: th[lang].name, sub: `${th.year} · ${th[lang].role}`, tag: isKa ? "1000+ ბაზა" : "THINKER", nodeId: th.linkedNodeId });
        if (hits.length >= 24) break;
      }
    }
    for (const b of BIBLE_77_BOOKS) {
      if (`${b.ka.name} ${b.en.name} ${b.ka.summary} ${b.en.summary}`.toLowerCase().includes(q)) {
        hits.push({ id: `book-${b.id}`, title: b[lang].name, sub: b[lang].summary, tag: isKa ? "ბიბლია" : "BIBLE", nodeId: b.relatedNodeId, lens: "reading" });
      }
    }
    for (const g of CHRISTIAN_GLOSSARY) {
      if (`${g.ka.term} ${g.en.term} ${g.original} ${g.ka.plain}`.toLowerCase().includes(q)) {
        hits.push({ id: `gl-${g.id}`, title: g[lang].term, sub: g[lang].plain, tag: isKa ? "ლექსიკონი" : "TERM", nodeId: g.relatedNodeId });
      }
    }
    for (const c of ECUMENICAL_COUNCILS) {
      if (`${c.ka.name} ${c.en.name} ${c.ka.question} ${c.year}`.toLowerCase().includes(q)) {
        hits.push({ id: `cn-${c.number}`, title: `${c[lang].name} (${c.year})`, sub: c[lang].decision, tag: isKa ? "კრება" : "COUNCIL", nodeId: c.relatedNodeId, lens: "debates" });
      }
    }
    for (const f of ASSYRIAN_FATHERS) {
      if (`${f.ka.name} ${f.en.name} ${f.ka.monastery}`.toLowerCase().includes(q)) {
        hits.push({ id: `af-${f.id}`, title: f[lang].name, sub: f[lang].monastery, tag: isKa ? "ასურელი მამა" : "FATHER", nodeId: f.relatedNodeId, lens: "artifacts" });
      }
    }
    for (const m of GEORGIAN_MONUMENTS) {
      if (`${m.ka.name} ${m.en.name} ${m.ka.location}`.toLowerCase().includes(q)) {
        hits.push({ id: `mn-${m.id}`, title: m[lang].name, sub: `${m.century} · ${m[lang].location}`, tag: isKa ? "ტაძარი" : "MONUMENT", nodeId: m.relatedNodeId, lens: "artifacts" });
      }
    }
    for (const p of BIBLICAL_CHARACTERS) {
      if (`${p.ka.name} ${p.en.name} ${p.ka.role}`.toLowerCase().includes(q)) {
        hits.push({ id: `ch-${p.id}`, title: p[lang].name, sub: p[lang].role, tag: isKa ? "პერსონაჟი" : "FIGURE", nodeId: p.relatedNodeId });
      }
    }
    for (const a of TWELVE_APOSTLES) {
      if (`${a.ka.name} ${a.en.name} ${a.ka.missionRegion}`.toLowerCase().includes(q)) {
        hits.push({ id: `ap-${a.number}`, title: a[lang].name, sub: a[lang].missionRegion, tag: isKa ? "მოციქული" : "APOSTLE", nodeId: a.relatedNodeId });
      }
    }
    for (const s of SACRED_SYMBOLS_GUIDE) {
      if (`${s.ka.name} ${s.en.name} ${s.ka.meaning}`.toLowerCase().includes(q)) {
        hits.push({ id: `sy-${s.id}`, title: `${s.glyph} ${s[lang].name}`, sub: s[lang].meaning, tag: isKa ? "სიმბოლო" : "SYMBOL", nodeId: s.relatedNodeId, lens: "artifacts" });
      }
    }
    return hits.slice(0, 16);
  }, [cmdOpen, q, lang, isKa]);

  if (!cmdOpen) return null;

  const matchedActions = actions.filter(
    (a) => !q || a.title.toLowerCase().includes(q) || a.sub.toLowerCase().includes(q)
  );
  const matchedNodes = visibleNodes.filter(
    (n) =>
      !q ||
      n.ka.name.toLowerCase().includes(q) ||
      n.en.name.toLowerCase().includes(q) ||
      n.ka.subtitle.toLowerCase().includes(q) ||
      n.en.subtitle.toLowerCase().includes(q) ||
      n.original.toLowerCase().includes(q) ||
      n.code.toLowerCase().includes(q)
  );

  const close = () => {
    setCmdOpen(false);
    setQuery("");
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/45 px-4 pt-[11vh] backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
    >
      <div className="animate-modal w-full max-w-[580px] overflow-hidden rounded-[6px] border border-[var(--border-hover)] bg-[var(--bg-surface)]">
        <div className="flex items-center gap-3 border-b border-[var(--border-hairline)] px-4 py-3.5">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-[var(--text-muted)]">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={ui.searchPlaceholder}
            className="w-full bg-transparent text-[14.5px] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
          />
        </div>

        <div className="max-h-[380px] overflow-y-auto p-2">
          {matchedActions.length > 0 && (
            <>
              <div className="font-mono-num px-2.5 pt-2 pb-1 text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                {ui.cmd.actionsTitle}
              </div>
              {matchedActions.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => {
                    close();
                    a.run();
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div>
                    <div className="text-[13px] font-medium text-[var(--text-primary)]">{a.title}</div>
                    <div className="text-[11.5px] text-[var(--text-muted)]">{a.sub}</div>
                  </div>
                  <span className="font-mono-num text-[11px] text-[var(--text-secondary)]">{a.code}</span>
                </button>
              ))}
            </>
          )}

          {matchedNodes.length > 0 && (
            <>
              <div className="font-mono-num px-2.5 pt-3 pb-1 text-[10px] tracking-[0.06em] text-[var(--text-muted)] uppercase">
                {ui.cmd.nodesTitle}
              </div>
              {matchedNodes.slice(0, 12).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    close();
                    setLens("atlas");
                    selectNode(n.id);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: eraColors[n.era] }} />
                    <div className="min-w-0">
                      <div className="truncate text-[13px] font-medium text-[var(--text-primary)]">{n[lang].name}</div>
                      <div className="truncate text-[11.5px] text-[var(--text-muted)]">{n[lang].subtitle}</div>
                    </div>
                  </div>
                  <span className="font-mono-num shrink-0 text-[11px] text-[var(--text-secondary)]">{n.code}</span>
                </button>
              ))}
            </>
          )}

          {matchedEncyclopedia.length > 0 && (
            <>
              <div className="font-mono-num px-2.5 pt-3 pb-1 text-[10px] tracking-[0.06em] text-[var(--accent-bright)] uppercase">
                {isKa ? "ენციკლოპედია (წიგნები, კრებები, ტაძრები, სიმბოლოები)" : "ENCYCLOPEDIA (BOOKS, COUNCILS, MONUMENTS, SYMBOLS)"}
              </div>
              {matchedEncyclopedia.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    close();
                    setSimpleMode(false);
                    setLens("atlas");
                    selectNode(item.nodeId);
                  }}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 rounded-lg px-2.5 py-2 text-left transition-colors hover:bg-[var(--bg-elevated)]"
                >
                  <div className="min-w-0">
                    <div className="truncate text-[13px] font-medium text-[var(--text-primary)]">{item.title}</div>
                    <div className="truncate text-[11.5px] text-[var(--text-muted)]">{item.sub}</div>
                  </div>
                  <span className="font-mono-num shrink-0 rounded-[4px] border border-[var(--border-hairline)] px-1.5 py-0.5 text-[9.5px] text-[var(--accent-bright)]">
                    {item.tag}
                  </span>
                </button>
              ))}
            </>
          )}

          {matchedActions.length === 0 && matchedNodes.length === 0 && matchedEncyclopedia.length === 0 && (
            <div className="py-8 text-center text-[13px] text-[var(--text-muted)]">{ui.cmd.noResults}</div>
          )}
        </div>

        <div className="font-mono-num border-t border-[var(--border-hairline)] px-4 py-2.5 text-[10.5px] text-[var(--text-muted)]">
          {ui.cmd.hint}
        </div>
      </div>
    </div>
  );
}
