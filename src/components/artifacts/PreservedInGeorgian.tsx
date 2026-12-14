"use client";

import React from "react";
import { useAtlas } from "@/state/AtlasContext";

const LOST_ORIGINALS = [
  {
    id: "hippolytus",
    century: "III ს. ორიგინალი → VII ს. ქართული",
    ka: {
      title: "იპოლიტე რომაელის „კურთხევანი ისაკისა და იაკობისა“",
      lost: "დაკარგული ბერძნული ორიგინალი",
      saved: "სრული ტექსტი მსოფლიოს მხოლოდ შატბერდისა და იერუსალიმის ქართულმა ხელნაწერებმა შემოუნახა.",
    },
    en: {
      title: "Hippolytus of Rome — On the Blessings of Isaac & Jacob",
      lost: "Lost 3rd-century Greek original",
      saved: "Preserved in full for world scholarship solely through medieval Georgian manuscripts (Shatberdi & Jerusalem).",
    },
  },
  {
    id: "lectionary",
    century: "V–VI სს. იერუსალიმი",
    ka: {
      title: "იერუსალიმის უძველესი საეკლესიო ლექციონარი",
      lost: "დაკარგული იერუსალიმური ბერძნული ტექსტი",
      saved: "ქრისტეს აღდგომის ტაძარში V საუკუნეში ჩატარებული ღვთისმსახურების წესი მხოლოდ ძველი ქართული თარგმანით აღდგა.",
    },
    en: {
      title: "Ancient Jerusalem Lectionary",
      lost: "Lost 5th–6th c. Greek liturgical original",
      saved: "Modern scholars reconstruct how early Jerusalem worshipped at the Holy Sepulchre primarily from Georgian manuscripts.",
    },
  },
  {
    id: "balahvar",
    century: "IX–X სს. საბაწმინდა → ათონი",
    ka: {
      title: "„სიბრძნე ბალავარისი“ (ბუდას ცხოვრების ქრისტიანული ხიდი)",
      lost: "დაკარგული შუალედური აღმოსავლური რედაქცია",
      saved: "ექვთიმე მთაწმინდელმა ქართულიდან ბერძნულად თარგმნა, საიდანაც იგი მთელ შუა საუკუნეების ევროპაში (Barlaam and Josaphat) გავრცელდა.",
    },
    en: {
      title: "Wisdom of Balahvar (Barlaam & Josaphat Bridge)",
      lost: "Crucial bridge between India & Europe",
      saved: "Translated from Georgian into Greek by Euthymius the Athonite, carrying the Buddha's story across medieval Europe.",
    },
  },
  {
    id: "sinai-homilies",
    century: "V–VII სს. სინას მთა",
    ka: {
      title: "სინას მრავალთავის დაკარგული ჰომილიები",
      lost: "დაკარგული სირიული და ბერძნული ქადაგებები",
      saved: "864 წელს გადაწერილმა სინას მრავალთავმა (უძველესი დათარიღებული ქართული წიგნი) უნიკალური ადრექრისტიანული ტექსტები გადაარჩინა.",
    },
    en: {
      title: "Sinai Mravaltavi (864 AD) Lost Homilies",
      lost: "Lost early Greek & Syriac patristic homilies",
      saved: "Georgia's oldest dated manuscript (864 AD) preserved rare early Christian sermons vanished in their original languages.",
    },
  },
];

export function PreservedInGeorgian() {
  const { lang } = useAtlas();

  return (
    <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
      <div className="mb-4 border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
          {lang === "ka"
            ? "ქართული მემკვიდრეობა, როგორც მსოფლიო ხიდი"
            : "GEORGIAN HERITAGE AS A WORLD ARCHIVE"}
        </div>
        <h2 className="font-display mt-1 text-[26px] font-semibold text-[var(--text-primary)]">
          {lang === "ka"
            ? "„მხოლოდ ქართულში გადარჩენილი“ — დაკარგული ორიგინალები"
            : "Preserved Only in Georgian — Vanished Originals of Antiquity"}
        </h2>
        <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
          {lang === "ka"
            ? "უძველესი ბერძნული, სირიული და არაბული ძეგლები, რომელთა ორიგინალები ისტორიამ გაანადგურა და კაცობრიობას მხოლოდ ქართულმა ხელნაწერებმა შემოუნახა."
            : "Ancient Greek, Syriac, and Arabic Christian works whose originals perished in history—surviving to humanity solely in Georgian manuscripts."}
        </p>
      </div>

      <div className="grid gap-3.5 md:grid-cols-2">
        {LOST_ORIGINALS.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
          >
            <div className="font-mono-num text-[10.5px] text-[var(--accent-bright)]">
              {item.century}
            </div>
            <h3 className="font-display mt-1 text-[19px] font-semibold text-[var(--text-primary)]">
              {item[lang].title}
            </h3>
            <div className="mt-1 font-mono-num text-[11px] text-[var(--era-nt)]">
              {item[lang].lost}
            </div>
            <p className="mt-2 text-[12.5px] leading-relaxed text-[var(--text-secondary)]">
              {item[lang].saved}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
