export type RotundaArtifactKind = "bust" | "globe" | "codex";

export interface RotundaInteractiveArtifact {
  id: string;
  kind: RotundaArtifactKind;
  nodeId?: string;
  titleKa: string;
  titleEn: string;
  subtitleKa: string;
  subtitleEn: string;
  eraKa: string;
  eraEn: string;
  quoteKa: string;
  quoteEn: string;
  linkedBookCodes: string[];
  /** Three.js Y-up coordinates matching Blender export (x = bx, y = bz, z = -by) */
  x: number;
  y: number;
  z: number;
  /** Light-arc emission anchor (crown of bust / center of globe / codex pages) */
  arcOriginY: number;
  /** Hitbox collider radius & height for effortless raycasting */
  hitRadius: number;
  hitHeight: number;
  accentHex: string;
}

function fromBlenderPolar(deg: number, radius: number, zHeight: number) {
  const rad = (deg * Math.PI) / 180;
  const bx = Math.cos(rad) * radius;
  const by = Math.sin(rad) * radius;
  return { x: bx, y: zHeight, z: -by };
}

/**
 * All 9 interactive 3D museum artifacts aligned centimeter-perfectly
 * with the Blender 5.3 Cycles-baked Pantheon Rotunda (.glb):
 * - 6 Classical Carrara Marble Busts (r = 8.35m, deg = 45, 105, 165, 225, 285, 345)
 * - 2 Antique Celestial Globes (r = 5.85m, deg = -125, -55)
 * - 1 Central Open Illuminated Gospel Codex (0, 1.24, 0)
 */
export const ROTUNDA_INTERACTIVE_ARTIFACTS: RotundaInteractiveArtifact[] = [
  {
    id: "bust-plato",
    kind: "bust",
    nodeId: "plato",
    titleKa: "პლატონი",
    titleEn: "Plato",
    subtitleKa: "ათენის აკადემია · იდეათა სამყარო და ლოგოსი",
    subtitleEn: "Academy of Athens · Forms & The Good",
    eraKa: "ძვ. წ. 428–348",
    eraEn: "428–348 BC",
    quoteKa: "„სიკეთე არა მხოლოდ შემეცნების საგანია, არამედ არსებობის წყარო, რომელიც თავად არსებას აღემატება.“",
    quoteEn: "“The Good is not essence, but far exceeds essence in dignity and power.”",
    linkedBookCodes: ["GEN", "WIS", "JHN", "HEB"],
    ...fromBlenderPolar(45, 8.35, 1.55),
    arcOriginY: 2.18,
    hitRadius: 0.62,
    hitHeight: 2.35,
    accentHex: "#E8C77B",
  },
  {
    id: "bust-aristotle",
    kind: "bust",
    nodeId: "aristotle",
    titleKa: "არისტოტელე",
    titleEn: "Aristotle",
    subtitleKa: "ლიცეუმი · ლოგიკა, ეთიკა და პირველმამოძრავებელი",
    subtitleEn: "Lyceum · Logic, Ethics & Unmoved Mover",
    eraKa: "ძვ. წ. 384–322",
    eraEn: "384–322 BC",
    quoteKa: "„ყველა ადამიანი ბუნებით მიისწრაფვის შემეცნებისაკენ.“",
    quoteEn: "“All human beings by nature desire to know.”",
    linkedBookCodes: ["PRO", "ECC", "ROM", "ACT"],
    ...fromBlenderPolar(105, 8.35, 1.55),
    arcOriginY: 2.18,
    hitRadius: 0.62,
    hitHeight: 2.35,
    accentHex: "#E8C77B",
  },
  {
    id: "bust-basil",
    kind: "bust",
    nodeId: "basil-great",
    titleKa: "წმ. ბასილი დიდი",
    titleEn: "St. Basil the Great",
    subtitleKa: "კაპადოკიელი მამა · ექვსთა დღეთა განმარტება",
    subtitleEn: "Cappadocian Father · Hexaemeron & Liturgy",
    eraKa: "330–379",
    eraEn: "330–379 AD",
    quoteKa: "„სამყარო არის სკოლა გონიერ სულთათვის, სადაც ხილული ქმნილებით უხილავი შემოქმედი შეიცნობა.“",
    quoteEn: "“The world is a school for rational souls, where through the visible we come to know the invisible Creator.”",
    linkedBookCodes: ["GEN", "PSA", "JHN", "1CO"],
    ...fromBlenderPolar(165, 8.35, 1.55),
    arcOriginY: 2.18,
    hitRadius: 0.62,
    hitHeight: 2.35,
    accentHex: "#E8C77B",
  },
  {
    id: "bust-chrysostom",
    kind: "bust",
    nodeId: "chrysostom",
    titleKa: "წმ. იოანე ოქროპირი",
    titleEn: "St. John Chrysostom",
    subtitleKa: "კონსტანტინოპოლის მთავარეპისკოპოსი · წმინდა წერილის მთარგმნელი",
    subtitleEn: "Archbishop of Constantinople · Master Exegete",
    eraKa: "347–407",
    eraEn: "347–407 AD",
    quoteKa: "„წმინდა წერილის უცოდინრობაა ყოველი ბოროტების სათავე.“",
    quoteEn: "“Ignorance of the Scriptures is the cause of all evils.”",
    linkedBookCodes: ["MAT", "ROM", "1CO", "EPH"],
    ...fromBlenderPolar(225, 8.35, 1.55),
    arcOriginY: 2.18,
    hitRadius: 0.62,
    hitHeight: 2.35,
    accentHex: "#E8C77B",
  },
  {
    id: "bust-petritsi",
    kind: "bust",
    nodeId: "petritsi",
    titleKa: "იოანე პეტრიწი",
    titleEn: "Ioane Petritsi",
    subtitleKa: "გელათის აკადემია · ქართული ფილოსოფიური რენესანსი",
    subtitleEn: "Gelati Academy · Georgian Neoplatonic Synthesis",
    eraKa: "XI–XII სს.",
    eraEn: "11th–12th c.",
    quoteKa: "„ჭეშმარიტი სიბრძნე აერთიანებს წმინდა წერილის სინათლესა და გონების სიმაღლეს.“",
    quoteEn: "“True wisdom unites the light of Scripture with the highest rigor of reason.”",
    linkedBookCodes: ["JHN", "WIS", "PSA", "COL"],
    ...fromBlenderPolar(285, 8.35, 1.55),
    arcOriginY: 2.18,
    hitRadius: 0.62,
    hitHeight: 2.35,
    accentHex: "#E8C77B",
  },
  {
    id: "bust-rustaveli",
    kind: "bust",
    nodeId: "david-builder",
    titleKa: "გელათის ოქროს ხანა",
    titleEn: "Golden Age of Gelati",
    subtitleKa: "წმ. დავით აღმაშენებელი · მეორე იერუსალიმი და სხვა ათინა",
    subtitleEn: "St. David the Builder · Second Jerusalem & New Athens",
    eraKa: "1089–1125",
    eraEn: "1089–1125 AD",
    quoteKa: "„გალობანი სინანულისანი“ — მეფური პასუხისმგებლობისა და სულიერი სიფხიზლის მწვერვალი.",
    quoteEn: "“Hymns of Repentance” — the summit of royal humility and intellectual renaissance.",
    linkedBookCodes: ["PSA", "PRO", "SIR", "1JN"],
    ...fromBlenderPolar(345, 8.35, 1.55),
    arcOriginY: 2.18,
    hitRadius: 0.62,
    hitHeight: 2.35,
    accentHex: "#E8C77B",
  },
  {
    id: "globe-west",
    kind: "globe",
    titleKa: "ციური და მიწიერი ატლასი — დასავლეთი",
    titleEn: "Celestial & Sacred Geography Globe — West",
    subtitleKa: "5 ბიბლიური მარშრუტი · 26 წმინდა ადგილი",
    subtitleEn: "5 Historical Journeys · 26 Sacred Sites",
    eraKa: "ურიდან რომამდე",
    eraEn: "From Ur to Rome",
    quoteKa: "აბრაამის მოგზაურობა, გამოსვლა სინაზე, ქრისტეს გალილეა-იერუსალიმი და პავლეს მისიები.",
    quoteEn: "Abraham’s call, Exodus to Sinai, Christ’s Galilee & Jerusalem, and Paul’s Mediterranean missions.",
    linkedBookCodes: ["GEN", "EXO", "LUK", "ACT"],
    ...fromBlenderPolar(-125, 5.85, 1.24),
    arcOriginY: 1.65,
    hitRadius: 0.65,
    hitHeight: 1.75,
    accentHex: "#7FD1D8",
  },
  {
    id: "globe-east",
    kind: "globe",
    titleKa: "ბიბლიური გეოგრაფიის გლობუსი — აღმოსავლეთი",
    titleEn: "Biblical Geography Globe — East",
    subtitleKa: "იერუსალიმი · ათონი · გელათი · სინას მთა",
    subtitleEn: "Jerusalem · Mount Athos · Gelati · Mount Sinai",
    eraKa: "3,500-წლიანი რუკა",
    eraEn: "3,500-Year Sacred Map",
    quoteKa: "სიტყვა სივრცეში: იერუსალიმის ტაძრიდან ქართულ სამონასტრო ცენტრებამდე.",
    quoteEn: "The Word in geography: from Jerusalem’s Temple to the Georgian monastic academies.",
    linkedBookCodes: ["ISA", "PSA", "MAT", "REV"],
    ...fromBlenderPolar(-55, 5.85, 1.24),
    arcOriginY: 1.65,
    hitRadius: 0.65,
    hitHeight: 1.75,
    accentHex: "#7FD1D8",
  },
  {
    id: "central-codex",
    kind: "codex",
    titleKa: "ცენტრალური გაშლილი სახარების კოდექსი",
    titleEn: "Central Open Illuminated Gospel Codex",
    subtitleKa: "დღევანდელი საეკლესიო საკითხავი · 1-კლიკიანი გაშლა",
    subtitleEn: "Today’s Orthodox Daily Lectionary · 1-Click Open",
    eraKa: "დღის სიტყვა",
    eraEn: "Daily Lectionary",
    quoteKa: "დააწკაპუნე კოდექსზე და დარბაზის ცენტრში გაიშლება დღევანდელი სახარების თავი და განმარტება.",
    quoteEn: "Click the open codex on the marble pedestal to read today’s Daily Gospel & patristic commentary.",
    linkedBookCodes: ["MAT", "MRK", "LUK", "JHN"],
    x: 0,
    y: 1.24,
    z: 0,
    arcOriginY: 1.38,
    hitRadius: 1.35,
    hitHeight: 1.5,
    accentHex: "#F4D484",
  },
];
