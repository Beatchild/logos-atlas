import type { EraId } from "@/domain/types";

export interface PalimpsestManuscript {
  id: string;
  shelfmark: string;
  upperCentury: string;
  underCentury: string;
  linkedNodes: string[];
  ka: {
    title: string;
    location: string;
    upperLabel: string;
    underLabel: string;
    upperLines: string[];
    underLines: string[];
    significance: string;
    glyphNote: string;
  };
  en: {
    title: string;
    location: string;
    upperLabel: string;
    underLabel: string;
    upperLines: string[];
    underLines: string[];
    significance: string;
    glyphNote: string;
  };
}

export interface CathedralHotspot {
  id: string;
  /** Normalized SVG coordinates on 640x400 cross-section */
  x: number;
  y: number;
  era: EraId;
  linkedNodes: string[];
  ka: {
    name: string;
    architecturalRole: string;
    otRoot: string;
    ntFulfillment: string;
    liturgicalMeaning: string;
  };
  en: {
    name: string;
    architecturalRole: string;
    otRoot: string;
    ntFulfillment: string;
    liturgicalMeaning: string;
  };
}

export interface EusebianCanon {
  numeral: string;
  gospels: Array<"MT" | "MRK" | "LUK" | "JHN">;
  sectionCount: number;
  ka: {
    title: string;
    example: string;
    refs: string;
    note: string;
  };
  en: {
    title: string;
    example: string;
    refs: string;
    note: string;
  };
}

export interface GeoHub {
  id: string;
  yearNum: number;
  yearLabel: string;
  era: EraId;
  /** SVG coordinates on 960x480 engraved map */
  x: number;
  y: number;
  fromId?: string;
  isGeorgianHub?: boolean;
  linkedNodes: string[];
  ka: {
    name: string;
    role: string;
    summary: string;
  };
  en: {
    name: string;
    role: string;
    summary: string;
  };
}

export const PALIMPSEST_MANUSCRIPTS: PalimpsestManuscript[] = [
  {
    id: "sinai-n13",
    shelfmark: "Sinai Geo. N. 13 / N. 55",
    upperCentury: "X ს. / 10th c.",
    underCentury: "V–VII სს. / 5th–7th c.",
    linkedNodes: ["john-1", "st-nino", "athos-iviron"],
    ka: {
      title: "სინას მთის ქართული ხანმეტი პალიმფსესტი",
      location: "წმ. ეკატერინეს მონასტერი, სინას მთა",
      upperLabel: "ზედა ფენა (X ს. ნუსხური / სირიულ-არაბული გადაწერა)",
      underLabel: "ქვედა წაშლილი ფენა (V–VII სს. ქართული ასომთავრული ხანმეტი)",
      upperLines: [
        "სახელითა მამისაჲთა და ძისაჲთა და სულისა წმიდისაჲთა...",
        "თარგმანებაჲ წმიდათა მამათაჲ და სწავლანი უდაბნოჲსანი,",
        "რომელნი დაიწერნეს მთასა წმიდასა სინასა წმიდათა ბერთა მიერ.",
        "ლოცვაჲ და მღჳძარებაჲ არს დასაბამი ყოველთა სათნოებათაჲ.",
      ],
      underLines: [
        "ႮႨႰႥႤႪႨႧႢႠႬ ႨႷႭ ႱႨႲႷႳႠჂ ႣႠ ႱႨႲႷႳႠჂ ႨႢႨ Ⴞ-ႨႷႭ ႶႫႰႧႨႱႠ ႧႠႬႠ",
        "ႷႭႥႤႪႨႥႤ ႫႨႱ ႫႨႤႰ Ⴞ-ႨႵႫႬႠ ႣႠ ႧჃႬႨႤႰ ႫႨႱႠ ႠႰႠ ႰႠჂ Ⴞ-ႨႵႫႬႠ",
        "ႫႨႱ ႧႠႬႠ ႺႾႭႰႤႡႠჂ ႨႷႭ ႣႠ ႬႠႧႤႪႨ ႡႬႤႪႱႠ ႸႨႬႠ Ⴞ-ႹႠႬႱ",
        "ႾႠႬႫႤႲႨ ႠႱႭႫႧႠႥႰႳႪႨ · ႨႭႠႬႤ 1:1–5 · V–VII ႱႠႳႩႳႬႤ",
      ],
      significance:
        "ძვირფასი პერგამენტის დეფიციტის გამო X საუკუნის ბერები ძველ ტექსტს ფხეკდნენ და ზემოდან ახალს წერდნენ. მულტისპექტრული UV სკანირებით სინას მთაზე აღმოჩნდა V–VII საუკუნის ქართული ხანმეტი ტექსტები — ბერძნული და არაბული ორიგინალები დაიკარგა, მსოფლიოს კი ისინი ქართულმა ქვედა ფენამ შემოუნახა.",
      glyphNote: "„ხ-“ პრეფიქსი (ხანმეტობა) V–VII საუკუნის ქართული ენის უნიკალური ქრონოლოგიური მარკერია.",
    },
    en: {
      title: "Mount Sinai Georgian Khanmeti Palimpsest",
      location: "St. Catherine's Monastery, Mount Sinai",
      upperLabel: "Upper Layer (10th-c. Nuskhuri / Syriac-Arabic Overwriting)",
      underLabel: "Hidden Under-Text (5th–7th c. Georgian Asomtavruli Khanmeti)",
      upperLines: [
        "In the name of the Father, and of the Son, and of the Holy Spirit...",
        "Homilies of the Holy Fathers and counsels of the desert ascetics,",
        "copied upon the holy mountain of Sinai by the Georgian brethren.",
        "Watchfulness and prayer are the foundation of every virtue.",
      ],
      underLines: [
        "ႮႨႰႥႤႪႨႧႢႠႬ ႨႷႭ ႱႨႲႷႳႠჂ ႣႠ ႱႨႲႷႳႠჂ ႨႢႨ Ⴞ-ႨႷႭ ႶႫႰႧႨႱႠ ႧႠႬႠ",
        "ႷႭႥႤႪႨႥႤ ႫႨႱ ႫႨႤႰ Ⴞ-ႨႵႫႬႠ ႣႠ ႧჃႬႨႤႰ ႫႨႱႠ ႠႰႠ ႰႠჂ Ⴞ-ႨႵႫႬႠ",
        "ႫႨႱ ႧႠႬႠ ႺႾႭႰႤႡႠჂ ႨႷႭ ႣႠ ႬႠႧႤႪႨ ႡႬႤႪႱႠ ႸႨႬႠ Ⴞ-ႹႠႬႱ",
        "KHANMETI ASOMTAVRULI · JOHN 1:1–5 · 5TH–7TH CENTURY",
      ],
      significance:
        "Because parchment was precious, 10th-century scribes scraped off older manuscripts to reuse the vellum. Multispectral UV imaging at Mount Sinai revealed 5th–7th century Georgian Khanmeti under-texts—preserving ancient Christian works whose Greek and Syriac originals vanished completely.",
      glyphNote: "The archaic 'kh-' (ხ-) prefix is a precise linguistic fingerprint dating Georgian manuscripts to the 5th–7th centuries.",
    },
  },
  {
    id: "vienna-georg2",
    shelfmark: "Codex Vindobonensis Georg. 2",
    upperCentury: "X ს. / 10th c.",
    underCentury: "VI ს. / 6th c.",
    linkedNodes: ["ps-110", "isa-53", "jerusalem-cross"],
    ka: {
      title: "იერუსალიმური ლექციონარის ხანმეტი პალიმფსესტი",
      location: "იერუსალიმის ჯვრის მონასტერი → ვენის ეროვნული ბიბლიოთეკა",
      upperLabel: "ზედა ფენა (X ს. იოანე ზოსიმეს ეპოქის კრებული)",
      underLabel: "ქვედა ფენა (VI ს. უძველესი იერუსალიმური ლიტურგიული საკითხავი)",
      upperLines: [
        "სახსენებელი წმიდათა მოწამეთა და დღესასწაულთა წელიწადისათა...",
        "დაიწერა წიგნი ესე ჴელითა ცოდვილისა მწერლისაჲთა იერუსალჱმს,",
        "რაჲთა მკითხველთა მოიჴსენონ მწერალი ლოცვათა შინა მათთა.",
      ],
      underLines: [
        "ႳႴႠႪႨ ႫႫႼႷႱႨႱ ႫႤ ႣႠ ႫႤ ႠႰႠჂ ႫႠႩႪႣႤႱ (ႴႱႠႪႫ. 22)",
        "ႠႣႢႨႪႱႠ ႫႼႳႠႬႨႪႱႠ ႫႳႬ ႣႠႫႠႫႩჃႣႰႠ ႫႤ",
        "ႨႤႰႳႱႠႪႨႫႨႱ ႪႨႲႳႰႢႨႠ · VI ႱႠႳႩႳႬႨႱ ႵႠႰႧႳႪႨ ႴႤႬႠ",
      ],
      significance:
        "იერუსალიმის V–VI საუკუნის ორიგინალური ბერძნული ლექციონარი მთლიანად დაიკარგა — მსოფლიო მეცნიერება დღეს უძველეს იერუსალიმურ ღვთისმსახურებას სწორედ ქართული პალიმფსესტებით აღადგენს.",
      glyphNote: "მარგინალიაში გადამწერი წერს: „ხელი გამიშეშდა, შემინდეთ თუ შეცდომაა“.",
    },
    en: {
      title: "Jerusalem Lectionary Khanmeti Palimpsest",
      location: "Monastery of the Cross, Jerusalem → Austrian National Library",
      upperLabel: "Upper Layer (10th-c. Liturgical Miscellany)",
      underLabel: "Hidden Under-Text (6th-c. Ancient Jerusalem Lectionary)",
      upperLines: [
        "Commemoration of the holy martyrs and feasts of the liturgical year...",
        "Copied by the hand of a sinful scribe in Jerusalem,",
        "so that readers may remember the copyist in their prayers.",
      ],
      underLines: [
        "ႳႴႠႪႨ ႫႫႼႷႱႨႱ ႫႤ ႣႠ ႫႤ ႠႰႠჂ ႫႠႩႪႣႤႱ (PSALM 22/23)",
        "ႠႣႢႨႪႱႠ ႫႼႳႠႬႨႪႱႠ ႫႳႬ ႣႠႫႠႫႩჃႣႰႠ ႫႤ",
        "JERUSALEM LITURGY · 6TH-CENTURY GEORGIAN UNDER-TEXT",
      ],
      significance:
        "The original 5th–6th century Greek lectionary of Jerusalem was completely lost—modern liturgical scholarship reconstructs how early Jerusalem worshipped primarily from these surviving Georgian palimpsests.",
      glyphNote: "A real marginal note by the tired scribe reads: 'My hand has grown stiff—forgive any error.'",
    },
  },
];

export const CATHEDRAL_HOTSPOTS: CathedralHotspot[] = [
  {
    id: "dome",
    x: 320,
    y: 88,
    era: "nt",
    linkedNodes: ["john-1", "maximus", "gelati"],
    ka: {
      name: "გუმბათი — ქრისტე ყოვლისმპყრობელი (Pantocrator)",
      architecturalRole: "ტაძრის ცენტრალური წრიული ცა, რომელიც კვადრატულ მიწაზე (ოთხ აფრაზე) ეყრდნობა.",
      otRoot: "ესაია 40:22 („ცის კამარა გადაჭიმა“) და დაბადება 1-ის კოსმოსური წესრიგი.",
      ntFulfillment: "იოანე 1:14 — მარადიული ლოგოსი ჩამოდის ისტორიისა და მატერიის ცენტრში.",
      liturgicalMeaning: "წრე (მარადისობა) + კვადრატი (სამყაროს 4 მხარე) = მიწისა და ცის შეერთება (მაქსიმე აღმსარებლის „მისტაგოგია“).",
    },
    en: {
      name: "Dome — Christ Pantocrator",
      architecturalRole: "The circular vault of heaven resting on four pendentives above the square earth below.",
      otRoot: "Isaiah 40:22 ('stretches out the heavens like a canopy') and Genesis 1 cosmic order.",
      ntFulfillment: "John 1:14 — the eternal Logos descends into the very center of material history.",
      liturgicalMeaning: "Circle (eternity) united to Square (four corners of creation) — Maximus the Confessor's Mystagogy in stone.",
    },
  },
  {
    id: "apse",
    x: 515,
    y: 175,
    era: "ot",
    linkedNodes: ["exodus", "isa-53"],
    ka: {
      name: "კონქი / აფსიდა — ღვთისმშობელი „უფრო ვრცელი ცათა“",
      architecturalRole: "აღმოსავლეთის ნახევარწრიული კამარა საკურთხევლის თავზე.",
      otRoot: "გამოსვლა 3 — შეუწველი მაყვალი (ცეცხლი, რომელიც მატერიას არ წვავს) და აღთქმის კიდობანი.",
      ntFulfillment: "ლუკა 1:35 — ადამიანური ბუნება იტევს დაუტევნელ შემოქმედს.",
      liturgicalMeaning: "ხიდი გუმბათსა (ზეცა) და საკურთხეველს (მიწიერი ლიტურგია) შორის — გელათის XII ს. მოზაიკის არქეტიპი.",
    },
    en: {
      name: "Apse Conch — Theotokos Platytera ('Wider than the Heavens')",
      architecturalRole: "The eastern half-dome bridging the high heavens of the dome with the earthly altar.",
      otRoot: "Exodus 3 — the Burning Bush (divine fire dwelling in matter without consuming it) and the Ark.",
      ntFulfillment: "Luke 1:35 — finite human nature becomes the living vessel of the Infinite.",
      liturgicalMeaning: "The exact iconographic focal point of 12th-century Gelati Monastery's golden mosaic.",
    },
  },
  {
    id: "altar",
    x: 530,
    y: 280,
    era: "ot",
    linkedNodes: ["gen-1", "ps-110", "rev-21"],
    ka: {
      name: "საკურთხეველი და ტრაპეზი (აღმოსავლეთი)",
      architecturalRole: "ტაძრის აღმოსავლეთი წმიდათა წმიდა, მზის ამოსვლისკენ მიმართული.",
      otRoot: "გამოსვლა 25 — სინას კარავი და სოლომონის ტაძრის წმიდათა წმიდა.",
      ntFulfillment: "ებრაელთა 9 და გამოცხადება 21 — მარადიული ზეციური იერუსალიმის სუფრა.",
      liturgicalMeaning: "ტაძარი აღმოსავლეთით იყურება არა ასტრონომიისთვის, არამედ როგორც მომავლისა და „აღმოსავალის“ (მარადიული განთიადის) ნიშანი.",
    },
    en: {
      name: "Sanctuary & Altar Table (East)",
      architecturalRole: "The easternmost Holy of Holies oriented toward the rising sun.",
      otRoot: "Exodus 25 — the wilderness Tabernacle and the Holy of Holies of Solomon's Temple.",
      ntFulfillment: "Hebrews 9 & Revelation 21 — the eternal banquet of the New Jerusalem.",
      liturgicalMeaning: "Orientation toward the East turns architecture itself into a compass of hope and resurrection.",
    },
  },
  {
    id: "kankeli",
    x: 446,
    y: 270,
    era: "patristic",
    linkedNodes: ["john-damascus", "maximus"],
    ka: {
      name: "კანკელი (ქართული ქვის ჩუქურთმიანი ზღურბლი)",
      architecturalRole: "საკურთხევლისა და ნავის გამყოფი და ამავდროულად დამაკავშირებელი ზღურბლი.",
      otRoot: "ტაძრის ფარდა, რომელიც წმიდათა წმიდას ფარავდა (გამოსვლა 26).",
      ntFulfillment: "მათე 27:51 — ფარდა გაიპო; კანკელი კედელი კი არა, სარკმელია უხილავ სამყაროში.",
      liturgicalMeaning: "ძველ ქართულ ტაძრებში (ატენი, გელათი, საფარა) კანკელი დაბალი, ნაქარგი ქვის იყო, რომ ხილული და უხილავი დიალოგში ყოფილიყო.",
    },
    en: {
      name: "Kankeli / Iconostasis (Carved Georgian Stone Threshold)",
      architecturalRole: "The threshold uniting—rather than merely dividing—the sanctuary and the congregation.",
      otRoot: "The woven Veil of the Jerusalem Temple (Exodus 26).",
      ntFulfillment: "Matthew 27:51 — the veil is torn; icons become transparent windows rather than opaque walls.",
      liturgicalMeaning: "Classical Georgian stone kankelis (Ateni, Sapara, Gelati) remained low and luminous, preserving visual unity.",
    },
  },
  {
    id: "nave",
    x: 290,
    y: 276,
    era: "patristic",
    linkedNodes: ["ps-110", "basil-great", "chrysostom"],
    ka: {
      name: "ცენტრალური ნავი — „ხომალდი“ (Navis)",
      architecturalRole: "მთავარი სივრცე, სადაც მრევლი და მგალობლები დგანან (აკუსტიკური რეზონატორი).",
      otRoot: "ნოეს კიდობანი (დაბადება 6) — სიცოცხლის ხომალდი ქაოსის წყლებში.",
      ntFulfillment: "ეკლესია როგორც ერთიანი თემი და 3-ხმიანი ჰარმონიის სივრცე.",
      liturgicalMeaning: "ქართული ტაძრის ქვის კედლებსა და გუმბათში ჩაშენებული კერამიკული რეზონატორები ბუნებრივად აძლიერებდა სამხმიან პოლიფონიას.",
    },
    en: {
      name: "Central Nave — The 'Ship' (Navis)",
      architecturalRole: "The gathering vessel and acoustic resonator for the community and liturgical chant.",
      otRoot: "Noah's Ark (Genesis 6) — the vessel of life navigating chaotic waters.",
      ntFulfillment: "The gathered community as a living body (1 Cor 12).",
      liturgicalMeaning: "Georgian stone vaults often embedded acoustic clay vessels to give 3-voice polyphony natural cathedral resonance.",
    },
  },
  {
    id: "narthex",
    x: 118,
    y: 280,
    era: "antiquity",
    linkedNodes: ["plato", "clement-alex", "augustine"],
    ka: {
      name: "ნართექსი / დასავლეთის სტოა — დიალოგის კარიბჭე",
      architecturalRole: "შესასვლელი სივრცე გარე სამყაროსა და ტაძრის შიგთავსს შორის.",
      otRoot: "ტაძრის გარე ეზო („წარმართთა ეზო“ — ყველა ერის სალოცავი სახლი, ესაია 56:7).",
      ntFulfillment: "ადგილი, სადაც კათაკმევლები და მაძიებლები უსმენდნენ წმინდა წერილს.",
      liturgicalMeaning: "ზოგიერთ ბალკანურ და ქართულ ტაძარში სწორედ ნართექსში ხატავდნენ პლატონსა და არისტოტელეს, როგორც ლოგოსის წინამორბედ მოაზროვნეებს.",
    },
    en: {
      name: "Narthex / Western Porch — Threshold of Dialogue",
      architecturalRole: "Transitional vestibule between secular street time and liturgical space.",
      otRoot: "The Court of the Gentiles ('a house of prayer for all nations', Isaiah 56:7).",
      ntFulfillment: "Space for seekers and catechumens listening to Scripture and homilies.",
      liturgicalMeaning: "Several Eastern Orthodox fresco cycles even depict Plato and Aristotle in the narthex as philosophical forerunners of the Logos.",
    },
  },
];

export const EUSEBIAN_CANONS: EusebianCanon[] = [
  {
    numeral: "I",
    gospels: ["MT", "MRK", "LUK", "JHN"],
    sectionCount: 73,
    ka: {
      title: "ოთხივე სახარების სრული თანხვედრა",
      example: "5,000 კაცის დაპურება · იერუსალიმში შესვლა · ჯვარცმა და აღდგომა",
      refs: "მათ. 14:13 · მარკ. 6:32 · ლუკ. 9:10 · იოან. 6:1",
      note: "IV საუკუნეში ევსები კესარიელმა შექმნა კაცობრიობის პირველი ჰიპერტექსტული ცხრილი — XII ს. ჯრუჭისა და გელათის ოთხთავებში ეს კამარები ოქროთი და ლაზურიტითაა მოხატული.",
    },
    en: {
      title: "All Four Gospels in Harmony",
      example: "Feeding of the 5,000 · Entry into Jerusalem · Crucifixion & Resurrection",
      refs: "Matt 14:13 · Mark 6:32 · Luke 9:10 · John 6:1",
      note: "In the 4th century, Eusebius of Caesarea invented history's first hypertext cross-reference UI—illuminated with architectural arches in Georgia's 12th-century Jruchi & Gelati Gospels.",
    },
  },
  {
    numeral: "II",
    gospels: ["MT", "MRK", "LUK"],
    sectionCount: 109,
    ka: {
      title: "სამი სინოპტიკური სახარება",
      example: "ფერისცვალება თაბორის მთაზე · მთესველის იგავი · ქარიშხლის დაწყნარება",
      refs: "მათ. 17:1 · მარკ. 9:2 · ლუკ. 9:28",
      note: "სინოპტიკური ტრადიციის მთავარი ხერხემალი — ყველაზე დიდი საერთო ბლოკი 10 კანონს შორის.",
    },
    en: {
      title: "The Three Synoptic Gospels",
      example: "Transfiguration on Mount Tabor · Parable of the Sower · Calming the Storm",
      refs: "Matt 17:1 · Mark 9:2 · Luke 9:28",
      note: "The core backbone of the Synoptic tradition—the largest shared cluster across all 10 Canons.",
    },
  },
  {
    numeral: "III",
    gospels: ["MT", "LUK", "JHN"],
    sectionCount: 22,
    ka: {
      title: "მათე · ლუკა · იოანე",
      example: "იოანე ნათლისმცემლის მოწმობა და წინასწარმეტყველის უარყოფა სამშობლოში",
      refs: "მათ. 13:57 · ლუკ. 4:24 · იოან. 4:44",
      note: "იშვიათი სამმაგი გადაკვეთა მარკოზის გარეშე.",
    },
    en: {
      title: "Matthew · Luke · John",
      example: "John the Baptist's Witness · A Prophet Without Honor in His Homeland",
      refs: "Matt 13:57 · Luke 4:24 · John 4:44",
      note: "A rare triple intersection shared independently of Mark.",
    },
  },
  {
    numeral: "IV",
    gospels: ["MT", "MRK", "JHN"],
    sectionCount: 26,
    ka: {
      title: "მათე · მარკოზი · იოანე",
      example: "წყალზე სიარული გალილეის ზღვაზე · ბეთანიაში ნელსაცხებლის ცხება",
      refs: "მათ. 14:22 · მარკ. 6:45 · იოან. 6:16",
      note: "დრამატული ეპიზოდები, რომლებსაც ლუკა არ აღწერს.",
    },
    en: {
      title: "Matthew · Mark · John",
      example: "Walking on the Sea of Galilee · Anointing at Bethany",
      refs: "Matt 14:22 · Mark 6:45 · John 6:16",
      note: "High-drama episodes shared by three Gospels but omitted by Luke.",
    },
  },
  {
    numeral: "V",
    gospels: ["MT", "LUK"],
    sectionCount: 83,
    ka: {
      title: "მათე · ლუკა (იგავები და ნეტარებები / „Q“ წყარო)",
      example: "ნეტარებები · მამაო ჩვენო · მტრების სიყვარული · დაკარგული ცხვარი",
      refs: "მათ. 5:3–12 · ლუკ. 6:20–23 · მათ. 6:9 · ლუკ. 11:2",
      note: "თანამედროვე ბიბლეისტიკა ამ კანონს ხშირად უკავშირებს იესოს გამონათქვამთა უძველეს წყაროს (Q).",
    },
    en: {
      title: "Matthew · Luke (Sayings & Beatitudes / 'Q' Material)",
      example: "Beatitudes · Lord's Prayer · Love of Enemies · Lost Sheep",
      refs: "Matt 5:3–12 · Luke 6:20–23 · Matt 6:9 · Luke 11:2",
      note: "Modern biblical scholarship links much of Canon V to the earliest sayings tradition (Q).",
    },
  },
  {
    numeral: "X",
    gospels: ["JHN"],
    sectionCount: 97,
    ka: {
      title: "თითოეული სახარების უნიკალური მასალა (მაგ. იოანე)",
      example: "ლოგოსის პროლოგი (იოანე 1:1) · კანას ქორწილი · ლაზარეს აღდგინება · უძღები შვილი (ლუკა)",
      refs: "იოან. 1:1–18 · იოან. 11 · ლუკ. 15:11–32",
      note: "კანონი X ოთხ ცალკეულ ცხრილად იშლება და აჩვენებს თითოეული მახარებლის განუმეორებელ ხმას.",
    },
    en: {
      title: "Unique Material per Gospel (Canon X)",
      example: "Logos Prologue (John 1:1) · Wedding at Cana · Raising of Lazarus · Prodigal Son (Luke)",
      refs: "John 1:1–18 · John 11 · Luke 15:11–32",
      note: "Canon X splits into four solo lists, highlighting each evangelist's irreplaceable theological voice.",
    },
  },
];

export const GEO_HUBS: GeoHub[] = [
  {
    id: "jerusalem",
    yearNum: -1000,
    yearLabel: "1000 BC",
    era: "ot",
    x: 615,
    y: 345,
    linkedNodes: ["gen-1", "ps-110", "isa-53", "john-1"],
    ka: {
      name: "იერუსალიმი",
      role: "წმინდა წერილისა და ლიტურგიის სათავე",
      summary: "დავითის ფსალმუნებიდან წინასწარმეტყველებამდე, სახარებიდან ჯვრის ქართულ მონასტრამდე.",
    },
    en: {
      name: "Jerusalem",
      role: "Source of Scripture & Liturgy",
      summary: "From David's Psalms and the Prophets to the Gospels and Georgia's Monastery of the Cross.",
    },
  },
  {
    id: "babylon",
    yearNum: -586,
    yearLabel: "586 BC",
    era: "ot",
    x: 745,
    y: 342,
    fromId: "jerusalem",
    linkedNodes: ["job", "daniel", "ezekiel"],
    ka: {
      name: "ბაბილონი",
      role: "გადასახლებისა და იმპერიული შეხვედრის ეპოქა",
      summary: "აქ ჩამოყალიბდა ძველი აღთქმის კანონის ბირთვი და უნივერსალური მონოთეიზმის ხედვა.",
    },
    en: {
      name: "Babylon",
      role: "Exile & Universal Horizon",
      summary: "Where the Hebrew Scriptures crystallized in dialogue with Mesopotamian empires.",
    },
  },
  {
    id: "athens",
    yearNum: -420,
    yearLabel: "420 BC",
    era: "antiquity",
    x: 452,
    y: 280,
    linkedNodes: ["plato", "aristotle", "heraclitus", "stoics"],
    ka: {
      name: "ათენი",
      role: "აკადემია, ლიცეუმი და სტოა",
      summary: "პლატონის იდეები, არისტოტელეს ლოგიკა და პავლე მოციქულის არეოპაგის სიტყვა (51 წ.).",
    },
    en: {
      name: "Athens",
      role: "Academy, Lyceum & Stoa",
      summary: "Plato's Forms, Aristotle's logic, and Paul's speech at the Areopagus (51 AD).",
    },
  },
  {
    id: "alexandria",
    yearNum: -280,
    yearLabel: "280 BC",
    era: "antiquity",
    x: 540,
    y: 382,
    fromId: "athens",
    linkedNodes: ["septuagint", "philo", "origen", "athanasius"],
    ka: {
      name: "ალექსანდრია",
      role: "იერუსალიმისა და ათენის პირველი სინთეზი",
      summary: "სეპტუაგინტის თარგმნა (77 კანონი), ფილონ ალექსანდრიელი, ორიგენე და ათანასე დიდი.",
    },
    en: {
      name: "Alexandria",
      role: "First Synthesis of Athens & Jerusalem",
      summary: "Birthplace of the Septuagint (77 canon), Philo, Origen, and St. Athanasius.",
    },
  },
  {
    id: "antioch",
    yearNum: 42,
    yearLabel: "42 AD",
    era: "nt",
    x: 622,
    y: 288,
    fromId: "jerusalem",
    linkedNodes: ["paul-romans", "chrysostom", "ignatius"],
    ka: {
      name: "ანტიოქია",
      role: "სადაც პირველად ეწოდათ „ქრისტიანები“",
      summary: "პავლეს მისიების ბაზა, წმ. ეგნატე და იოანე ოქროპირის ისტორიულ-ლიტერატურული სკოლა.",
    },
    en: {
      name: "Antioch",
      role: "Where 'Christians' Were First Named",
      summary: "Base of Paul's missions, St. Ignatius, and John Chrysostom's exegetical school.",
    },
  },
  {
    id: "rome",
    yearNum: 60,
    yearLabel: "60 AD",
    era: "nt",
    x: 298,
    y: 230,
    fromId: "antioch",
    linkedNodes: ["paul-romans", "augustine", "aquinas"],
    ka: {
      name: "რომი",
      role: "დასავლური თეოლოგიისა და სამართლის ღერძი",
      summary: "პავლეს ეპისტოლე რომაელთა მიმართ, კატაკომბებიდან ლათინურ პატრისტიკამდე.",
    },
    en: {
      name: "Rome",
      role: "Western Theological & Legal Axis",
      summary: "From Paul's Epistle to the Romans and the catacombs to Latin patristics.",
    },
  },
  {
    id: "mtskheta",
    yearNum: 326,
    yearLabel: "326 AD",
    era: "patristic",
    x: 726,
    y: 196,
    fromId: "jerusalem",
    isGeorgianHub: true,
    linkedNodes: ["st-nino", "ps-110"],
    ka: {
      name: "მცხეთა / იბერია",
      role: "ქართლის გაქრისტიანება (წმ. ნინო)",
      summary: "IV საუკუნიდან საქართველო ერთ-ერთი უძველესი ქრისტიანული ცივილიზაცია და მთარგმნელობითი კერა ხდება.",
    },
    en: {
      name: "Mtskheta / Iberia (Georgia)",
      role: "Christianization of Georgia (St. Nino)",
      summary: "From 326 AD, Georgia becomes one of the world's oldest Christian literary & architectural centers.",
    },
  },
  {
    id: "constantinople",
    yearNum: 330,
    yearLabel: "330 AD",
    era: "patristic",
    x: 525,
    y: 222,
    fromId: "antioch",
    linkedNodes: ["nicaea", "chalcedon", "maximus", "palamas"],
    ka: {
      name: "კონსტანტინოპოლი",
      role: "მსოფლიო კრებებისა და აია-სოფიას ქალაქი",
      summary: "ბიზანტიური სინთეზის, ჰესიქაზმისა და ქრისტიანული ფილოსოფიის ათასწლიანი დედაქალაქი.",
    },
    en: {
      name: "Constantinople",
      role: "City of Councils & Hagia Sophia",
      summary: "Millennium-long capital of Byzantine theology, hesychasm, and Christian philosophy.",
    },
  },
  {
    id: "cappadocia",
    yearNum: 365,
    yearLabel: "365 AD",
    era: "patristic",
    x: 616,
    y: 245,
    fromId: "constantinople",
    linkedNodes: ["basil-great", "gregory-nyssa", "macrina"],
    ka: {
      name: "კაპადოკია",
      role: "„პიროვნების“ ცნების დაბადება",
      summary: "ბასილი დიდი, გრიგოლ ნოსელი და წმ. მაკრინე — პირველი საჯარო საავადმყოფო და მონობის კრიტიკა.",
    },
    en: {
      name: "Cappadocia",
      role: "Birth of the Modern Concept of 'Person'",
      summary: "Basil the Great, Gregory of Nyssa & St. Macrina — first public hospital & critique of slavery.",
    },
  },
  {
    id: "sinai",
    yearNum: 548,
    yearLabel: "548 AD",
    era: "patristic",
    x: 604,
    y: 416,
    fromId: "alexandria",
    isGeorgianHub: true,
    linkedNodes: ["exodus", "evagrius", "climacus"],
    ka: {
      name: "სინას მთა (ქართული საძმო)",
      role: "უძველესი ქართული ხანმეტი ხელნაწერების საცავი",
      summary: "წმ. ეკატერინეს მონასტრის ქართული კოლონია და იოანე სინელის „კიბე“.",
    },
    en: {
      name: "Mount Sinai (Georgian Brotherhood)",
      role: "Treasury of Ancient Georgian Khanmeti Manuscripts",
      summary: "Home to St. Catherine's Georgian scriptorium and John Climacus's Ladder of Divine Ascent.",
    },
  },
  {
    id: "athos",
    yearNum: 980,
    yearLabel: "980 AD",
    era: "patristic",
    x: 472,
    y: 236,
    fromId: "constantinople",
    isGeorgianHub: true,
    linkedNodes: ["athos-iviron", "palamas"],
    ka: {
      name: "ათონის ივერთა მონასტერი",
      role: "ქართულ-ბიზანტიური მთარგმნელობითი აკადემია",
      summary: "ექვთიმე და გიორგი მთაწმინდელები — ქართული ბიბლიის კლასიკური რედაქცია.",
    },
    en: {
      name: "Mount Athos · Iviron Monastery",
      role: "Georgian-Byzantine Translation Academy",
      summary: "Euthymius & George the Hagiorite — the classical Georgian biblical & patristic corpus.",
    },
  },
  {
    id: "gelati",
    yearNum: 1106,
    yearLabel: "1106 AD",
    era: "patristic",
    x: 694,
    y: 184,
    fromId: "athos",
    isGeorgianHub: true,
    linkedNodes: ["petritsi", "gelati", "rustaveli"],
    ka: {
      name: "გელათის აკადემია",
      role: "„სხვა ათინა და მეორე იერუსალემი“",
      summary: "დავით აღმაშენებლის აკადემია და იოანე პეტრიწის ნეოპლატონურ-ქრისტიანული სინთეზი.",
    },
    en: {
      name: "Gelati Academy",
      role: "'A New Athens and a Second Jerusalem'",
      summary: "Founded by King David IV; home to Ioane Petritsi's Christian-Neoplatonic philosophy.",
    },
  },
  {
    id: "paris",
    yearNum: 1250,
    yearLabel: "1250 AD",
    era: "modern",
    x: 204,
    y: 146,
    fromId: "rome",
    linkedNodes: ["aquinas", "pascal", "simone-weil"],
    ka: {
      name: "პარიზი",
      role: "სორბონა, სქოლასტიკა და პასკალი",
      summary: "თომა აქვინელის არისტოტელური სინთეზი, ბლეზ პასკალი და სიმონა ვეილი.",
    },
    en: {
      name: "Paris",
      role: "Sorbonne, Scholasticism & Pascal",
      summary: "Thomas Aquinas's Aristotelian synthesis, Blaise Pascal, and Simone Weil.",
    },
  },
  {
    id: "wittenberg",
    yearNum: 1517,
    yearLabel: "1517 AD",
    era: "modern",
    x: 314,
    y: 112,
    fromId: "paris",
    linkedNodes: ["luther", "bach", "kierkegaard"],
    ka: {
      name: "ვიტენბერგი და ჩრდ. ევროპა",
      role: "რეფორმაცია, ბახი და ეგზისტენციალიზმი",
      summary: "მარტინ ლუთერი, ი.ს. ბახის პოლიფონია და სიორენ კირკეგორის რწმენის ფილოსოფია.",
    },
    en: {
      name: "Wittenberg & Northern Europe",
      role: "Reformation, Bach & Existentialism",
      summary: "Martin Luther, J.S. Bach's sacred counterpoint, and Søren Kierkegaard.",
    },
  },
];
