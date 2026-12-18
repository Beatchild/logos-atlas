"use client";

import React, { useEffect, useRef, useState } from "react";
import { useAtlas } from "@/state/AtlasContext";

interface PolyphonyChord {
  topHz: number;
  midHz: number;
  bassHz: number;
  label: string;
}

interface GeorgianChantPreset {
  id: string;
  ka: { title: string; school: string; note: string };
  en: { title: string; school: string; note: string };
  chords: PolyphonyChord[];
}

export const GEORGIAN_CHANT_PRESETS: GeorgianChantPreset[] = [
  {
    id: "shen-khar-venakhi",
    ka: {
      title: "„შენ ხარ ვენახი“ — ჰარმონიული მოტივი",
      school: "გელათის სკოლა · XII ს.",
      note: "კლასიკური ქართული 1–4–5 და 1–5–8 თანხმოვანება — სამი დამოუკიდებელი ხმის შერწყმა.",
    },
    en: {
      title: "'Shen Khar Venakhi' — Harmonic Cadence",
      school: "Gelati School · 12th c.",
      note: "Classical Georgian 1–4–5 and 1–5–8 consonance—three independent voices converging cleanly.",
    },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D (1–5–8)" },
      { bassHz: 164.81, midHz: 220.0, topHz: 329.63, label: "E–A–E (1–4–8)" },
      { bassHz: 146.83, midHz: 196.0, topHz: 293.66, label: "D–G–D (1–4–8)" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C (1–5–8)" },
    ],
  },
  {
    id: "tsmidao-ghmerto",
    ka: {
      title: "„წმიდაო ღმერთო“ — სვეტიცხოვლის წყობა",
      school: "სვეტიცხოვლის (ქართლ-კახური) სკოლა",
      note: "მშვიდი, გაშლილი ბანი და მაღალი პირველი ხმის დიალოგი — ტაძრის თაღოვანი რეზონანსისთვის.",
    },
    en: {
      title: "'Tsmidao Ghmerto' — Svetitskhoveli Mode",
      school: "Svetitskhoveli (East Georgian) School",
      note: "Grounded pedal bass supporting an expressive upper melody shaped for stone-dome resonance.",
    },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 293.66, label: "C–G–D" },
      { bassHz: 130.81, midHz: 220.0, topHz: 329.63, label: "C–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 329.63, label: "D–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D (კადენცია)" },
    ],
  },
  {
    id: "aliluia-shemokmedi",
    ka: {
      title: "„ალილუია“ — შემოქმედის პოლიფონია",
      school: "შემოქმედის (გურიის) სკოლა",
      note: "დასავლეთ საქართველოს მოძრავი, მკვეთრი კონტრაპუნქტი და ენერგიული 5–8 დაბოლოება.",
    },
    en: {
      title: "'Aliluia' — Shemokmedi Polyphony",
      school: "Shemokmedi (West Georgian) School",
      note: "Agile West Georgian counterpoint resolving into luminous open fifths and octaves.",
    },
    chords: [
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 174.61, midHz: 261.63, topHz: 349.23, label: "F–C–F" },
      { bassHz: 146.83, midHz: 246.94, topHz: 329.63, label: "D–B–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "qriste-aghsdga",
    ka: {
      title: "„ქრისტე აღსდგა“ — სააღდგომო ტროპარი",
      school: "გელათისა და სვეტიცხოვლის ტრადიცია",
      note: "სადღესასწაულო აღმავალი ჰარმონია, რომელიც სიხარულის ღია კვინტასა და ოქტავაში იხსნება.",
    },
    en: {
      title: "'Qriste Aghsdga' — Paschal Troparion",
      school: "Gelati & Svetitskhoveli Tradition",
      note: "Radiant ascending Paschal harmony resolving into triumphant open fifths and octaves.",
    },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 174.61, midHz: 261.63, topHz: 349.23, label: "F–C–F" },
      { bassHz: 196.0, midHz: 293.66, topHz: 392.0, label: "G–D–G (ზეიმი)" },
    ],
  },
  {
    id: "mravalzhamier-gelati",
    ka: {
      title: "„მრავალჟამიერ“ — საეკლესიო კურთხევა",
      school: "ქართლ-კახური საეკლესიო სკოლა",
      note: "მრავალსაუკუნოვანი კურთხევის საგალობელი, სადაც ბანი უძრავ ფუნდამენტს ქმნის ზედა ორი ხმისთვის.",
    },
    en: {
      title: "'Mravalzhamier' — Liturgical Blessing",
      school: "East Georgian Ecclesiastical School",
      note: "Centuries-old liturgical blessing where a steady pedal bass anchors two soaring upper voices.",
    },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 130.81, midHz: 220.0, topHz: 293.66, label: "C–A–D" },
      { bassHz: 146.83, midHz: 220.0, topHz: 329.63, label: "D–A–E" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C (კურთხევა)" },
    ],
  },
  {
    id: "ghirs-ars-martvili",
    ka: {
      title: "„ღირს არს ჭეშმარიტად“ — მარტვილის კილო",
      school: "მარტვილის (დასავლეთ საქართველოს) სკოლა",
      note: "სამი ხმის რბილი გადახლართვა და მჭვრეტელობითი სიმშვიდე ღვთისმშობლის სადიდებელში.",
    },
    en: {
      title: "'Ghirs Ars' — Martvili Chant Mode",
      school: "Martvili (West Georgian) School",
      note: "Gentle braiding of three contemplative voices in the ancient hymn to the Theotokos.",
    },
    chords: [
      { bassHz: 146.83, midHz: 196.0, topHz: 293.66, label: "D–G–D" },
      { bassHz: 164.81, midHz: 220.0, topHz: 329.63, label: "E–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
    ],
  },
  {
    id: "svan-kviria",
    ka: {
      title: "„კვირია (კვირილე)“ — სვანური წყობა",
      school: "ზემო სვანეთის არქაული სკოლა",
      note: "სვანური პარალელური კვინტებისა და მძლავრი აკორდული სვლის არქაული მთის ჰარმონია.",
    },
    en: {
      title: "'Kviria' — Archaic Svanetian Mode",
      school: "Upper Svaneti Mountain School",
      note: "Ancient alpine parallel fifths and resonant block-chord progressions from Upper Svaneti.",
    },
    chords: [
      { bassHz: 110.0, midHz: 164.81, topHz: 246.94, label: "A–E–B (სვანური)" },
      { bassHz: 123.47, midHz: 185.0, topHz: 277.18, label: "B–F#–C#" },
      { bassHz: 130.81, midHz: 196.0, topHz: 293.66, label: "C–G–D" },
      { bassHz: 110.0, midHz: 164.81, topHz: 220.0, label: "A–E–A" },
    ],
  },
  {
    id: "movedit-kakhetian",
    ka: {
      title: "„მოვედით თაყუანის-ვცეთ“ — ალავერდის კილო",
      school: "კახური (ალავერდის) სკოლა",
      note: "გაშლილი კახური ბანი და მშვიდი აღმავალი მოძახილი — საღვთისმსახურო მოწვევის საგალობელი.",
    },
    en: {
      title: "'Come Let Us Worship' — Alaverdi Mode",
      school: "Kakhetian (Alaverdi) School",
      note: "Broad Kakhetian drone bass beneath a serene ascending middle voice.",
    },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 130.81, midHz: 220.0, topHz: 293.66, label: "C–A–D" },
      { bassHz: 146.83, midHz: 220.0, topHz: 329.63, label: "D–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "nateli-mkhiaruli-gelati",
    ka: {
      title: "„ნათელი მხიარული“ — მწუხრის ჰიმნი",
      school: "გელათის აკადემიის საღამოს კილო",
      note: "III საუკუნის მწუხრის ჰიმნის ქართული სამხმიანი გადაწყვეტა მზის ჩასვლისას.",
    },
    en: {
      title: "'O Gladsome Light' — Gelati Vespers",
      school: "Gelati Academy Evening Mode",
      note: "Georgian three-voice rendering of the 3rd-century sunset hymn Phos Hilaron.",
    },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 130.81, midHz: 220.0, topHz: 293.66, label: "C–A–D" },
      { bassHz: 123.47, midHz: 196.0, topHz: 293.66, label: "B–G–D" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D (მწუხრი)" },
    ],
  },
  {
    id: "guria-paschal-aliluia",
    ka: {
      title: "„სააღდგომო ალილუია“ — შემოქმედის კილო",
      school: "შემოქმედის მონასტერი · გურია",
      note: "ექვთიმე კერესელიძის მიერ გადარჩენილი ვირტუოზული დასავლურქართული სამხმიანი ფრაზა.",
    },
    en: {
      title: "'Paschal Alleluia' — Shemokmedi Mode",
      school: "Shemokmedi Monastery · Guria",
      note: "Virtuosic West Georgian harmonic cadence preserved by St. Ekvtime Kereselidze.",
    },
    chords: [
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 196.0, midHz: 293.66, topHz: 392.0, label: "G–D–G" },
      { bassHz: 174.61, midHz: 261.63, topHz: 349.23, label: "F–C–F" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
    ],
  },
  {
    id: "dideba-maghalta",
    ka: {
      title: "„დიდება მაღალთა შინა“ — შობის საგალობელი",
      school: "სვეტიცხოვლის სადღესასწაულო კილო",
      note: "ლუკა 2:14-ის ანგელოზთა საგალობელი — ნათელი ზეაღმავალი ჰარმონიული თაღით.",
    },
    en: {
      title: "'Glory in the Highest' — Nativity Chant",
      school: "Svetitskhoveli Festive Mode",
      note: "Luke 2:14 angelic hymn voiced with a bright ascending Georgian harmonic arch.",
    },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 196.0, midHz: 293.66, topHz: 392.0, label: "G–D–G (დიდება)" },
    ],
  },
  {
    id: "kerubimta-galoba",
    ka: {
      title: "„ქერუბიმთა საგალობელი“ — ლიტურგიკული მდუმარება",
      school: "ქართული კლასიკური ლიტურგია",
      note: "ნელი, მჭვრეტელობითი პოლიფონია, რომელიც „ყოველი მსოფლიო ზრუნვის დადებას“ გალობს.",
    },
    en: {
      title: "'Cherubic Hymn' — Liturgical Stillness",
      school: "Classical Georgian Liturgy",
      note: "Slow contemplative polyphony inviting the listener to lay aside all earthly care.",
    },
    chords: [
      { bassHz: 123.47, midHz: 185.0, topHz: 246.94, label: "B–F#–B" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 123.47, midHz: 185.0, topHz: 246.94, label: "B–F#–B (სიმშვიდე)" },
    ],
  },
  {
    id: "mzeo-tibo-guria",
    ka: { title: "„მზეო თიბათვისა“ — გურული საგალობელი მოტივი", school: "შემოქმედის სკოლა", note: "ნათელი, მოძრავი ზედა ხმა და კლასიკური გურული კადენცია." },
    en: { title: "Gurian Solar Cadence", school: "Shemokmedi School", note: "Bright, agile top voice resolving into a classic Gurian fifth." },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 329.63, label: "D–A–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "natelo-mkhiarulo",
    ka: { title: "„ნათელო მხიარულო“ — მწუხრის საგალობელი", school: "გელათის საღამოს კილო", note: "უძველესი ქრისტიანული საღამოს ჰიმნი (Phos Hilaron) ქართული 3-ხმიანი წყობით." },
    en: { title: "'Gladsome Light' (Phos Hilaron)", school: "Gelati Vespers Mode", note: "Ancient evening hymn rendered in luminous Georgian three-part harmony." },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 293.66, label: "C–G–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C (მწუხრი)" },
    ],
  },
  {
    id: "upalo-shegvitskalen",
    ka: { title: "„უფალო შეგვიწყალენ“ — დიდი კვერექსი", school: "სვეტიცხოვლის სკოლა", note: "ლიტურგიის მთავარი მუხლი — სამი ხმის მტკიცე, მშვიდი თანხმოვანება." },
    en: { title: "'Lord Have Mercy' — Great Litany", school: "Svetitskhoveli School", note: "Foundational liturgical response in steady three-voice resonance." },
    chords: [
      { bassHz: 146.83, midHz: 196.0, topHz: 293.66, label: "D–G–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D (ამინ)" },
    ],
  },
  {
    id: "dideba-maghalta",
    ka: { title: "„დიდება მაღალთა შინა ღმერთსა“ — ცისკარი", school: "ქართლ-კახური სკოლა", note: "დიდი დიდებისმეტყველების საზეიმო აღმავალი აკორდები." },
    en: { title: "'Glory to God in the Highest' — Matins", school: "East Georgian School", note: "Festal ascending Matins chords celebrating dawn." },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 196.0, midHz: 293.66, topHz: 392.0, label: "G–D–G" },
    ],
  },
  {
    id: "tsmida-ars-gelati",
    ka: { title: "„წმიდა არს, წმიდა არს“ — ევქარისტიული კანონი", school: "გელათის აკადემიის წყობა", note: "ესაია 6:3-ის ანგელოზთა საგალობელი ღრმა ბანითა და მაღალი პირველი ხმით." },
    en: { title: "'Holy, Holy, Holy' (Sanctus)", school: "Gelati Academy Mode", note: "Isaiah 6:3 angelic hymn over a resonant cathedral bass." },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 220.0, topHz: 329.63, label: "E–A–E" },
      { bassHz: 174.61, midHz: 261.63, topHz: 349.23, label: "F–C–F" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "romelta-qristes-mier",
    ka: { title: "„რაოდენთა ქრისტეს მიერ ნათელ-გვიღებიეს“", school: "სადღესასწაულო კილო", note: "შობისა და ნათლისღების სიხარულის საგალობელი." },
    en: { title: "'As Many as Have Been Baptized'", school: "Festal Chant Mode", note: "Festal hymn of Nativity and Theophany." },
    chords: [
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 196.0, midHz: 293.66, topHz: 392.0, label: "G–D–G" },
    ],
  },
  {
    id: "jvarsa-shensa",
    ka: { title: "„ჯვარსა შენსა თაყვანის-ვცემთ“ — ჯვართამაღლება", school: "მარტვილისა და გელათის წყობა", note: "ჯვრისა და აღდგომის ერთიანობის დიდებული საგალობელი." },
    en: { title: "'Before Thy Cross' — Exaltation", school: "Martvili & Gelati Mode", note: "Solemn yet luminous harmony uniting the Cross and Resurrection." },
    chords: [
      { bassHz: 123.47, midHz: 185.0, topHz: 246.94, label: "B–F#–B" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "dges-tskhovrebisa",
    ka: { title: "„დღეს ცხოვრებისა ჩვენისა თავი არს“ — ხარება", school: "სვეტიცხოვლის წყობა", note: "ხარების დღესასწაულის მსუბუქი, გამჭვირვალე სამხმიანობა." },
    en: { title: "Annunciation Troparion", school: "Svetitskhoveli Mode", note: "Transparent, luminous three-voice setting for the Annunciation." },
    chords: [
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 174.61, midHz: 261.63, topHz: 349.23, label: "F–C–F" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "sinanulis-bcheni",
    ka: { title: "„სინანულისა ბჭენი განმიხვენ“ — დიდი მარხვა", school: "შემოქმედის მჭვრეტელობითი კილო", note: "დიდი მარხვის ღრმა, მშვიდი სინანულის ჰარმონია." },
    en: { title: "'Open to Me the Doors of Repentance'", school: "Shemokmedi Lenten Mode", note: "Deep, reflective Lenten harmony for inner renewal." },
    chords: [
      { bassHz: 110.0, midHz: 164.81, topHz: 220.0, label: "A–E–A" },
      { bassHz: 123.47, midHz: 185.0, topHz: 246.94, label: "B–F#–B" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 110.0, midHz: 164.81, topHz: 220.0, label: "A–E–A" },
    ],
  },
  {
    id: "kurtxeul-ars-mombavali",
    ka: { title: "„კურთხეულ არს მომავალი“ — ბზობა", school: "ქართლ-კახური სკოლა", note: "ბზობის საზეიმო მსვლელობის საგალობელი." },
    en: { title: "'Blessed Is He Who Comes' — Palm Sunday", school: "Kartli-Kakheti School", note: "Processional Palm Sunday polyphony." },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
    ],
  },
  {
    id: "meupeo-zetsatao",
    ka: { title: "„მეუფეო ზეცათაო“ — სულთმოფენობა", school: "გელათისა და სვეტიცხოვლის წყობა", note: "სულიწმიდისადმი მიძღვნილი საერთო ქართული ლოცვა-საგალობელი." },
    en: { title: "'O Heavenly King' — Pentecost", school: "Gelati & Svetitskhoveli Mode", note: "Prayer to the Holy Spirit in warm open-fifth harmony." },
    chords: [
      { bassHz: 146.83, midHz: 196.0, topHz: 293.66, label: "D–G–D" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 164.81, midHz: 246.94, topHz: 329.63, label: "E–B–E" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
    ],
  },
  {
    id: "svan-lile",
    ka: { title: "„ლილე“ — სვანური მზისა და სინათლის ჰიმნი", school: "ზემო სვანეთის არქაული პოლიფონია", note: "ქართული მუსიკის ერთ-ერთი უძველესი ძეგლი — სინათლისადმი მიძღვნილი მთის მრავალხმიანობა." },
    en: { title: "'Lile' — Archaic Svan Hymn to Light", school: "Upper Svaneti Archaic School", note: "One of Georgia’s oldest surviving polyphonic hymns dedicated to radiant light." },
    chords: [
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D" },
      { bassHz: 130.81, midHz: 196.0, topHz: 261.63, label: "C–G–C" },
      { bassHz: 146.83, midHz: 220.0, topHz: 293.66, label: "D–A–D (სინათლე)" },
    ],
  },
];

/**
 * Interactive Web Audio 3-Voice Georgian Polyphony Studio with Live Oscilloscope.
 * Synthesizes warm choral voices (I: Tqma, II: Modzakhili, III: Bani) with real-time
 * mute/unmute controls and live AnalyserNode waveform rendering.
 */
export function GeorgianPolyphonyStudio() {
  const { lang } = useAtlas();
  const [presetId, setPresetId] = useState<string>(GEORGIAN_CHANT_PRESETS[0].id);
  const [isPlaying, setIsPlaying] = useState(false);
  const [stepIdx, setStepIdx] = useState(0);
  const [voices, setVoices] = useState({ top: true, mid: true, bass: true });
  const [tempoBpm, setTempoBpm] = useState<number>(72);
  const [transpose, setTranspose] = useState<number>(0);

  const pitchRatio = Math.pow(2, transpose / 12);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const oscRef = useRef<{
    top: OscillatorNode;
    mid: OscillatorNode;
    bass: OscillatorNode;
  } | null>(null);
  const gainRef = useRef<{
    top: GainNode;
    mid: GainNode;
    bass: GainNode;
    master: GainNode;
  } | null>(null);

  const preset =
    GEORGIAN_CHANT_PRESETS.find((p) => p.id === presetId) ?? GEORGIAN_CHANT_PRESETS[0];
  const currentChord = preset.chords[stepIdx % preset.chords.length];

  const stopAudio = () => {
    setIsPlaying(false);
    if (gainRef.current && audioCtxRef.current) {
      const now = audioCtxRef.current.currentTime;
      gainRef.current.master.gain.setTargetAtTime(0.0001, now, 0.04);
    }
    window.setTimeout(() => {
      try {
        oscRef.current?.top.stop();
        oscRef.current?.mid.stop();
        oscRef.current?.bass.stop();
        audioCtxRef.current?.close();
      } catch {
        // already stopped
      }
      oscRef.current = null;
      gainRef.current = null;
      analyserRef.current = null;
      audioCtxRef.current = null;
    }, 120);
  };

  const startAudio = () => {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1150;
    filter.Q.value = 0.8;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.001, ctx.currentTime);
    master.gain.setTargetAtTime(0.22, ctx.currentTime, 0.08);

    const makeVoice = (hz: number, type: OscillatorType, enabled: boolean, level: number) => {
      const osc = ctx.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(hz, ctx.currentTime);
      const g = ctx.createGain();
      g.gain.setValueAtTime(enabled ? level : 0.0001, ctx.currentTime);
      osc.connect(g);
      g.connect(filter);
      osc.start();
      return { osc, g };
    };

    const top = makeVoice(currentChord.topHz * pitchRatio, "triangle", voices.top, 0.34);
    const mid = makeVoice(currentChord.midHz * pitchRatio, "triangle", voices.mid, 0.32);
    const bass = makeVoice(currentChord.bassHz * pitchRatio, "sine", voices.bass, 0.45);

    filter.connect(master);
    master.connect(analyser);
    analyser.connect(ctx.destination);

    audioCtxRef.current = ctx;
    analyserRef.current = analyser;
    oscRef.current = { top: top.osc, mid: mid.osc, bass: bass.osc };
    gainRef.current = { top: top.g, mid: mid.g, bass: bass.g, master };
    setIsPlaying(true);
  };

  // Update chord frequencies smoothly when step, preset, or transpose changes
  useEffect(() => {
    if (!isPlaying || !oscRef.current || !audioCtxRef.current) return;
    const now = audioCtxRef.current.currentTime;
    oscRef.current.top.frequency.setTargetAtTime(currentChord.topHz * pitchRatio, now, 0.08);
    oscRef.current.mid.frequency.setTargetAtTime(currentChord.midHz * pitchRatio, now, 0.08);
    oscRef.current.bass.frequency.setTargetAtTime(currentChord.bassHz * pitchRatio, now, 0.08);
  }, [currentChord, isPlaying, pitchRatio]);

  // Update voice mute/unmute gains smoothly in real time
  useEffect(() => {
    if (!isPlaying || !gainRef.current || !audioCtxRef.current) return;
    const now = audioCtxRef.current.currentTime;
    gainRef.current.top.gain.setTargetAtTime(voices.top ? 0.34 : 0.0001, now, 0.04);
    gainRef.current.mid.gain.setTargetAtTime(voices.mid ? 0.32 : 0.0001, now, 0.04);
    gainRef.current.bass.gain.setTargetAtTime(voices.bass ? 0.45 : 0.0001, now, 0.04);
  }, [voices, isPlaying]);

  // Advance chord progression gently while playing
  useEffect(() => {
    if (!isPlaying) return;
    const stepMs = Math.round((60 / Math.max(40, tempoBpm)) * 2800);
    const timer = window.setInterval(() => {
      setStepIdx((prev) => (prev + 1) % preset.chords.length);
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [isPlaying, preset.chords.length, tempoBpm]);

  // Live oscilloscope canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx2d = canvas.getContext("2d");
    if (!ctx2d) return;

    let rafId = 0;
    const draw = () => {
      const w = canvas.width;
      const h = canvas.height;
      ctx2d.clearRect(0, 0, w, h);

      // Subtle center reference line
      ctx2d.strokeStyle = "rgba(255,255,255,0.08)";
      ctx2d.lineWidth = 1;
      ctx2d.beginPath();
      ctx2d.moveTo(0, h / 2);
      ctx2d.lineTo(w, h / 2);
      ctx2d.stroke();

      if (isPlaying && analyserRef.current) {
        const bufLen = analyserRef.current.fftSize;
        const data = new Uint8Array(bufLen);
        analyserRef.current.getByteTimeDomainData(data);

        ctx2d.strokeStyle = "#E5A95C";
        ctx2d.lineWidth = 2;
        ctx2d.beginPath();
        const slice = w / bufLen;
        for (let i = 0; i < bufLen; i++) {
          const v = data[i] / 128.0;
          const y = (v * h) / 2;
          if (i === 0) ctx2d.moveTo(0, y);
          else ctx2d.lineTo(i * slice, y);
        }
        ctx2d.stroke();
        rafId = window.requestAnimationFrame(draw);
      } else {
        // Static resting sine hint
        ctx2d.strokeStyle = "rgba(229, 169, 92, 0.35)";
        ctx2d.lineWidth = 1.5;
        ctx2d.beginPath();
        for (let x = 0; x < w; x++) {
          const y = h / 2 + Math.sin((x / w) * Math.PI * 6) * 8;
          if (x === 0) ctx2d.moveTo(x, y);
          else ctx2d.lineTo(x, y);
        }
        ctx2d.stroke();
      }
    };

    draw();
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying]);

  // Cleanup Web Audio on unmount
  useEffect(() => {
    return () => {
      try {
        oscRef.current?.top.stop();
        oscRef.current?.mid.stop();
        oscRef.current?.bass.stop();
        audioCtxRef.current?.close();
      } catch {
        // ignore
      }
    };
  }, []);

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
        <div>
          <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
            {lang === "ka"
              ? "Web Audio 3-ხმიანი სტუდია · ცოცხალი ოსცილოსკოპი"
              : "Web Audio 3-Voice Studio · Live Oscilloscope"}
          </div>
          <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
            {lang === "ka"
              ? "ქართული 3-ხმიანი გალობის ცოცხალი სინთეზატორი"
              : "Live 3-Voice Georgian Polyphony Synthesizer"}
          </h2>
          <p className="mt-1 text-[13px] text-[var(--text-secondary)]">
            {preset[lang].school} — {preset[lang].note}
          </p>
        </div>

        <button
          type="button"
          onClick={() => (isPlaying ? stopAudio() : startAudio())}
          className="tactile-press shrink-0 self-start cursor-pointer rounded-[6px] border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-2 text-[12.5px] font-semibold text-[var(--text-primary)] md:self-auto"
        >
          {isPlaying
            ? lang === "ka"
              ? "■ გაჩერება"
              : "■ Stop"
            : lang === "ka"
              ? "▶ მოუსმინე 3 ხმას"
              : "▶ Play 3 Voices"}
        </button>
      </div>

      {/* 3 School Presets */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {GEORGIAN_CHANT_PRESETS.map((p) => {
          const active = p.id === preset.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setPresetId(p.id);
                setStepIdx(0);
              }}
              className={`tactile-press cursor-pointer rounded-[5px] border px-3 py-1.5 text-[11.5px] ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
              }`}
            >
              {p[lang].title}
            </button>
          );
        })}
      </div>

      {/* Live Waveform Oscilloscope */}
      <div className="mt-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
        <div className="mb-1.5 flex items-center justify-between font-mono-num text-[10px]">
          <span className="text-[var(--accent-bright)]">
            {isPlaying ? `LIVE · ${currentChord.label}` : currentChord.label}
          </span>
          <span className="text-[var(--text-muted)]">
            {stepIdx + 1} / {preset.chords.length}
          </span>
        </div>
        <canvas
          ref={canvasRef}
          width={680}
          height={86}
          className="h-[86px] w-full rounded-[4px]"
        />
      </div>

      {/* Live 3-Voice Synchronized Musical Score / Piano Roll (v12.5) */}
      <div className="mt-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3">
        <div className="mb-2 flex flex-wrap items-center justify-between gap-2 font-mono-num text-[10px]">
          <span className="uppercase tracking-[0.12em] text-[var(--text-muted)]">
            {lang === "ka"
              ? "3-ხმიანი ცოცხალი პარტიტურა · დააკლიკე ტაქტს გადასასვლელად"
              : "LIVE 3-VOICE SCORE · CLICK ANY MEASURE TO JUMP"}
          </span>
          <div className="flex items-center gap-3 text-[10px]">
            <span style={{ color: "var(--accent)" }}>● I {lang === "ka" ? "თქმა" : "Top"}</span>
            <span style={{ color: "var(--text-primary)" }}>● II {lang === "ka" ? "მოძახილი" : "Mid"}</span>
            <span style={{ color: "var(--text-muted)" }}>● III {lang === "ka" ? "ბანი" : "Bass"}</span>
          </div>
        </div>
        {(() => {
          const chords = preset.chords;
          const allHz = chords.flatMap((c) => [c.topHz, c.midHz, c.bassHz]);
          const minHz = Math.min(...allHz) * 0.92;
          const maxHz = Math.max(...allHz) * 1.08;
          const hzToY = (hz: number) => {
            const norm = (Math.log2(hz) - Math.log2(minHz)) / Math.max(0.01, Math.log2(maxHz) - Math.log2(minHz));
            return Math.round(124 - norm * 96);
          };
          const colW = 680 / chords.length;
          const pts = (key: "topHz" | "midHz" | "bassHz") =>
            chords
              .map((c, i) => `${Math.round(i * colW + colW / 2)},${hzToY(c[key])}`)
              .join(" ");

          return (
            <svg
              viewBox="0 0 680 148"
              className="h-[136px] w-full select-none"
              role="img"
              aria-label={lang === "ka" ? "3-ხმიანი პარტიტურა" : "3-Voice Polyphonic Score"}
            >
              {/* 5 Musical Staff Lines */}
              {[28, 48, 68, 88, 108].map((y) => (
                <line
                  key={y}
                  x1="12"
                  y1={y}
                  x2="668"
                  y2={y}
                  stroke="var(--border-hairline)"
                  strokeWidth={1}
                />
              ))}

              {/* Clickable Measure Columns */}
              {chords.map((c, idx) => {
                const isCurrent = idx === stepIdx;
                const x0 = idx * colW;
                return (
                  <g
                    key={`m-${idx}`}
                    onClick={() => setStepIdx(idx)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={x0 + 4}
                      y={10}
                      width={colW - 8}
                      height={128}
                      rx={6}
                      fill={isCurrent ? "var(--accent-soft)" : "transparent"}
                      stroke={isCurrent ? "var(--accent-border)" : "transparent"}
                      strokeWidth={1.2}
                    />
                    <text
                      x={x0 + colW / 2}
                      y={136}
                      textAnchor="middle"
                      fontSize="9.5"
                      fontFamily="monospace"
                      fill={isCurrent ? "var(--accent)" : "var(--text-muted)"}
                    >
                      {idx + 1}. {c.label}
                    </text>
                  </g>
                );
              })}

              {/* Voice-Leading Polylines */}
              {voices.bass && (
                <polyline
                  fill="none"
                  stroke="var(--text-muted)"
                  strokeWidth={2}
                  strokeOpacity={0.75}
                  points={pts("bassHz")}
                />
              )}
              {voices.mid && (
                <polyline
                  fill="none"
                  stroke="var(--text-primary)"
                  strokeWidth={2}
                  strokeOpacity={0.8}
                  points={pts("midHz")}
                />
              )}
              {voices.top && (
                <polyline
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth={2.4}
                  points={pts("topHz")}
                />
              )}

              {/* Noteheads */}
              {chords.map((c, idx) => {
                const cx = Math.round(idx * colW + colW / 2);
                const isCurrent = idx === stepIdx;
                return (
                  <g key={`n-${idx}`} className="pointer-events-none">
                    {voices.bass && (
                      <circle
                        cx={cx}
                        cy={hzToY(c.bassHz)}
                        r={isCurrent ? 6.5 : 4.5}
                        fill="var(--text-muted)"
                        stroke="var(--bg-canvas)"
                        strokeWidth={1.5}
                      />
                    )}
                    {voices.mid && (
                      <circle
                        cx={cx}
                        cy={hzToY(c.midHz)}
                        r={isCurrent ? 6.5 : 4.5}
                        fill="var(--text-primary)"
                        stroke="var(--bg-canvas)"
                        strokeWidth={1.5}
                      />
                    )}
                    {voices.top && (
                      <circle
                        cx={cx}
                        cy={hzToY(c.topHz)}
                        r={isCurrent ? 7 : 5}
                        fill="var(--accent)"
                        stroke="var(--bg-canvas)"
                        strokeWidth={1.5}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
          );
        })()}
      </div>

      {/* Voice Solo Practice Strip */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[11px] font-medium text-[var(--text-muted)]">
          {lang === "ka" ? "სოლო ვარჯიში:" : "Solo Practice:"}
        </span>
        {(
          [
            { id: "all", ka: "ყველა 3 ხმა", en: "All 3 Voices", v: { top: true, mid: true, bass: true } },
            { id: "top", ka: "სოლო I (თქმა)", en: "Solo I (Top)", v: { top: true, mid: false, bass: false } },
            { id: "mid", ka: "სოლო II (მოძახილი)", en: "Solo II (Mid)", v: { top: false, mid: true, bass: false } },
            { id: "bass", ka: "სოლო ბანი", en: "Solo Bass", v: { top: false, mid: false, bass: true } },
          ] as const
        ).map((mode) => (
          <button
            key={mode.id}
            type="button"
            data-active={
              voices.top === mode.v.top &&
              voices.mid === mode.v.mid &&
              voices.bass === mode.v.bass
                ? "true"
                : "false"
            }
            onClick={() => setVoices(mode.v)}
            className="btn-ed-chip !px-2.5 !py-1 !text-[11px]"
          >
            {lang === "ka" ? mode.ka : mode.en}
          </button>
        ))}
      </div>

      {/* Tempo & Pitch Transpose Controls */}
      <div className="mt-3.5 grid grid-cols-1 gap-3 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 sm:grid-cols-2">
        <label className="flex items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <span>{lang === "ka" ? "ტემპი" : "Tempo"}</span>
          <input
            type="range"
            min={50}
            max={120}
            step={2}
            value={tempoBpm}
            onChange={(e) => setTempoBpm(Number(e.target.value))}
            className="w-32 accent-[var(--accent)]"
          />
          <span className="font-mono-num w-14 text-right text-[11px] text-[var(--text-primary)]">
            {tempoBpm} BPM
          </span>
        </label>
        <label className="flex items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <span>{lang === "ka" ? "ტონალობა" : "Pitch"}</span>
          <input
            type="range"
            min={-5}
            max={5}
            step={1}
            value={transpose}
            onChange={(e) => setTranspose(Number(e.target.value))}
            className="w-32 accent-[var(--accent)]"
          />
          <span className="font-mono-num w-14 text-right text-[11px] text-[var(--text-primary)]">
            {transpose > 0 ? `+${transpose}` : transpose} st
          </span>
        </label>
      </div>

      {/* 3 Independent Voice Toggles */}
      <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
        {(
          [
            {
              key: "top",
              ka: "I ხმა — თქმა (მელოდია)",
              en: "Voice I — Tqma (Top)",
              hz: currentChord.topHz,
            },
            {
              key: "mid",
              ka: "II ხმა — მოძახილი",
              en: "Voice II — Modzakhili (Mid)",
              hz: currentChord.midHz,
            },
            {
              key: "bass",
              ka: "III ხმა — ბანი (საყრდენი)",
              en: "Voice III — Bani (Bass)",
              hz: currentChord.bassHz,
            },
          ] as const
        ).map((v) => {
          const on = voices[v.key];
          return (
            <button
              key={v.key}
              type="button"
              onClick={() => setVoices((prev) => ({ ...prev, [v.key]: !prev[v.key] }))}
              className={`tactile-press flex cursor-pointer items-center justify-between rounded-[6px] border px-3.5 py-2.5 text-left ${
                on
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text-primary)]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-muted)]"
              }`}
            >
              <div>
                <div className="text-[12.5px] font-semibold">{v[lang]}</div>
                <div className="font-mono-num text-[10px] text-[var(--text-muted)]">
                  {Math.round(v.hz * pitchRatio)} Hz
                </div>
              </div>
              <span className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                {on ? "ON" : "MUTE"}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
