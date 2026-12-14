"use client";

import React from "react";
import { NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

const COSMOLOGY_STAGES = [
  {
    id: "hebrew",
    year: "1000–500 BC",
    linked: ["gen-1", "job"],
    ka: {
      title: "1. ძველი ებრაული კოსმოსი (დაბადება 1 · იობი 38)",
      desc: "სამყარო ბრმა ბრძოლის შედეგი კი არ არის (როგორც ბაბილონურ მითებში), არამედ სიტყვით მოწესრიგებული, გაზომილი ტაძარი.",
    },
    en: {
      title: "1. Ancient Hebrew Cosmos (Genesis 1 · Job 38)",
      desc: "Creation is not born of violent mythic combat—it is an ordered, measured cosmic sanctuary spoken into goodness.",
    },
  },
  {
    id: "cappadocian",
    year: "378–385 AD",
    linked: ["basil-great", "gregory-nyssa"],
    ka: {
      title: "2. ბასილი დიდი და გრიგოლ ნოსელი — დინამიკური შესაქმე (IV ს.)",
      desc: "გრიგოლ ნოსელმა დარვინამდე 1,500 წლით ადრე ივარაუდა, რომ ღმერთმა სამყაროში ჩადო „თესლოვანი ძალები“, რომლებიც დროში თანდათან ვითარდება.",
    },
    en: {
      title: "2. Basil & Gregory of Nyssa — Dynamic Creation (4th c.)",
      desc: "1,500 years before Darwin, Gregory of Nyssa proposed that God implanted seminal potencies unfolding dynamically across time.",
    },
  },
  {
    id: "dante",
    year: "1320 AD",
    linked: ["aquinas", "dante"],
    ka: {
      title: "3. შუა საუკუნეების სფეროები და დანტეს კოსმოსი",
      desc: "პტოლემეოსის ციური სფეროები და არისტოტელე გაერთიანდა „სიყვარულში, რომელიც ამოძრავებს მზესა და ვარსკვლავებს“.",
    },
    en: {
      title: "3. Medieval Spheres & Dante's Paradiso",
      desc: "Ptolemaic astronomy and Aristotelian reason fused into 'the Love that moves the sun and the other stars.'",
    },
  },
  {
    id: "modern-science",
    year: "1609–1931 AD",
    linked: ["kepler", "mendel", "cantor", "lemaitre"],
    ka: {
      title: "4. ლოგოსიდან დიდ აფეთქებამდე (კეპლერი · მენდელი · კანტორი · ლემეტრი)",
      desc: "რწმენამ, რომ სამყარო გონივრული (Logos) და მათემატიკურია, შვა თანამედროვე ფიზიკა, გენეტიკა (ბერი მენდელი) და Big Bang-ის თეორია (მღვდელი ჟორჟ ლემეტრი).",
    },
    en: {
      title: "4. From Logos to the Big Bang (Kepler · Mendel · Cantor · Lemaître)",
      desc: "Conviction in an intelligible cosmos (Logos) propelled modern astronomy, genetics (Friar Mendel), transfinite math (Cantor), and the Big Bang (Fr. Georges Lemaître).",
    },
  },
];

export function CosmologyEvolution() {
  const { lang, eraColors, setLens, selectNode } = useAtlas();

  return (
    <section className="space-y-4">
      <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "რწმენა და მეცნიერება · ლოგოსიდან დიდ აფეთქებამდე"
            : "FAITH & SCIENCE · FROM LOGOS TO THE BIG BANG"}
        </div>
        <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "კოსმოლოგიების ევოლუცია — როგორ ხედავდნენ სამყაროს"
            : "Evolution of Cosmologies — How Humanity Imagined the Universe"}
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {COSMOLOGY_STAGES.map((st) => (
          <article
            key={st.id}
            className="flex flex-col rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5"
          >
            <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">{st.year}</span>
            <h3 className="font-display mt-1 text-[21px] font-semibold text-[var(--text-primary)]">
              {st[lang].title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-[var(--text-secondary)]">
              {st[lang].desc}
            </p>
            <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
              {st.linked.map((nid) => {
                const node = NODE_BY_ID[nid];
                if (!node) return null;
                return (
                  <button
                    key={nid}
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(nid);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: eraColors[node.era] }}
                    />
                    {node[lang].shortName} →
                  </button>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
