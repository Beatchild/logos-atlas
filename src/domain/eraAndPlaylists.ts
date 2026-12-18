export type ComparisonAxisKey = "human" | "cosmos" | "freedom" | "art" | "justice" | "eternity";

export interface CivilizationEraProfile {
  id: string;
  span: string;
  nameKa: string;
  nameEn: string;
  centerKa: string;
  centerEn: string;
  keyNodeId: string;
  axes: Record<ComparisonAxisKey, { ka: string; en: string }>;
}

export interface PlaylistItemDef {
  id: string;
  kind: "bible" | "patristic" | "georgian" | "atlas" | "chant";
  titleKa: string;
  titleEn: string;
  refLabel: string;
  bookCode?: string;
  chapter?: number;
  nodeId?: string;
}

export interface CuratedPlaylistPreset {
  id: string;
  titleKa: string;
  titleEn: string;
  itemIds: string[];
}

export const COMPARISON_AXES: Array<{ key: ComparisonAxisKey; ka: string; en: string }> = [
  { key: "human", ka: "ადამიანი და ღირსება", en: "Human Dignity" },
  { key: "cosmos", ka: "კოსმოსი და წესრიგი", en: "Cosmos & Order" },
  { key: "freedom", ka: "თავისუფლება და სინდისი", en: "Freedom & Conscience" },
  { key: "art", ka: "მშვენიერება და ხელოვნება", en: "Beauty & Art" },
  { key: "justice", ka: "სამართალი და საზოგადოება", en: "Justice & Society" },
  { key: "eternity", ka: "დრო და მარადისობა", en: "Time & Eternity" },
];

export const CIVILIZATION_ERAS_6: CivilizationEraProfile[] = [
  {
    id: "jerusalem-ot",
    span: "ძვ.წ. 1200–500",
    nameKa: "ბიბლიური იერუსალიმი",
    nameEn: "Biblical Jerusalem",
    centerKa: "იერუსალიმი · სინა",
    centerEn: "Jerusalem · Sinai",
    keyNodeId: "gen-1",
    axes: {
      human: { ka: "ყოველი ადამიანი „ღვთის ხატია“ (დაბ. 1:27) — არა მხოლოდ მეფე, არამედ მონაც და უცხოც.", en: "Every person bears the Image of God (Gen 1:27)—not only kings, but slaves and strangers." },
      cosmos: { ka: "სამყარო ბრძოლის კი არა, სიყვარულით ნათქვამი სიტყვის ნაყოფია („კეთილ არს“).", en: "Creation is born of peaceful Word rather than violent myth, declared good." },
      freedom: { ka: "გამოსვლა მონობიდან და შაბათი როგორც თავისუფალი ადამიანის უფლება.", en: "Liberation from slavery and Sabbath rest as a charter of human dignity." },
      art: { ka: "ფსალმუნთა პოეზია, სოლომონის ქებათა ქება და ტაძრის ლიტურგიკული მუსიკა.", en: "Psalms, Song of Songs poetry, and choral Temple liturgy." },
      justice: { ka: "წინასწარმეტყველები იცავენ ქვრივს, ობოლსა და ღარიბს მეფის წინაშეც კი (ამოსი, მიქა).", en: "Prophets defend widows, orphans, and the poor even before monarchs." },
      eternity: { ka: "ისტორია წრეზე არ ტრიალებს — მას აქვს მიზანი, იმედი და აღდგენა.", en: "History is not fatalistic repetition—it moves toward renewal and shalom." },
    },
  },
  {
    id: "classical-athens",
    span: "ძვ.წ. V–IV სს.",
    nameKa: "კლასიკური ათენი",
    nameEn: "Classical Athens",
    centerKa: "ათენის აკადემია · ლიკეიონი",
    centerEn: "Academy · Lyceum",
    keyNodeId: "plato",
    axes: {
      human: { ka: "ადამიანი არის „გონიერი და პოლიტიკური არსება“ (არისტოტელე), რომელიც თვითშემეცნებას ეძებს.", en: "Humanity as rational and civic (Aristotle), pursuing self-knowledge." },
      cosmos: { ka: "სამყარო მათემატიკურ ჰარმონიასა და ლოგოსს ემორჩილება (პითაგორა, ჰერაკლიტე, პლატონი).", en: "The cosmos follows mathematical harmony and Logos (Pythagoras, Heraclitus, Plato)." },
      freedom: { ka: "სოკრატეს შინაგანი სინდისი (დაიმონიონი) და თავისუფალი დიალოგის კულტურა.", en: "Socratic inner conscience and fearless philosophical dialogue." },
      art: { ka: "პართენონის პროპორცია, სოფოკლეს ტრაგედია და კათარზისი.", en: "Parthenon symmetry, tragic drama, and emotional catharsis." },
      justice: { ka: "პოლისის მოქალაქეობა, კანონის უზენაესობა და პლატონის „სახელმწიფო“.", en: "Civic citizenship, rule of law, and Plato's inquiry into justice." },
      eternity: { ka: "მარადიული იდეების (ეიდოსების) სამყარო წარმავალი მატერიის მიღმა.", en: "Eternal realm of Forms beyond shifting sensory appearances." },
    },
  },
  {
    id: "cappadocia-patristic",
    span: "IV–VII სს.",
    nameKa: "კაპადოკია და წმინდა მამები",
    nameEn: "Cappadocia & Church Fathers",
    centerKa: "კესარია · კონსტანტინოპოლი · ალექსანდრია",
    centerEn: "Caesarea · Constantinople · Alexandria",
    keyNodeId: "basil-great",
    axes: {
      human: { ka: "პიროვნების (ჰიპოსტასის) ცნების დაბადება — ადამიანი უნიკალური და შეუცვლელია.", en: "Birth of the concept of personhood (hypostasis)—each human is irreplaceable." },
      cosmos: { ka: "მაქსიმე აღმსარებელი: ყოველ ქმნილებას აქვს თავისი შინაგანი აზრი (ლოგოსი).", en: "Maximus the Confessor: every creature carries an inner intelligible logos." },
      freedom: { ka: "წმ. გრიგოლ ნოსელი პირველად ისტორიაში მკაცრად გმობს მონობას როგორც ადამიანის ბუნების წინააღმდეგ დანაშაულს!", en: "St. Gregory of Nyssa delivers history's first categorical condemnation of slavery." },
      art: { ka: "ბიზანტიური მოზაიკა, ჰიმნოგრაფია და ხატწერა როგორც „ფერებით დაწერილი თეოლოგია“.", en: "Mosaics, hymnography, and iconography as theology written in light and color." },
      justice: { ka: "წმ. ბასილი დიდი აარსებს მსოფლიოში პირველ საჯარო საავადმყოფო-ქალაქს („ბასილიადა“).", en: "St. Basil builds the Basiliad—the world's first public hospital complex." },
      eternity: { ka: "ეპექტასისი — სულის უსასრულო ზრდა სინათლესა და სიყვარულში.", en: "Epektasis—endless dynamic growth of the soul into light and love." },
    },
  },
  {
    id: "georgian-golden-age",
    span: "XI–XII სს.",
    nameKa: "საქართველოს ოქროს ხანა",
    nameEn: "Georgian Golden Age",
    centerKa: "გელათი · ათონის ივირონი · თბილისი",
    centerEn: "Gelati · Mt. Athos · Tbilisi",
    keyNodeId: "rustaveli",
    axes: {
      human: { ka: "რუსთაველის ჰუმანიზმი: „ლეკვი ლომისა სწორია, ძუ იყოს თუნდა ხვადია“ — თანასწორობა და ღირსება.", en: "Rustaveli's humanism: radical equality of men and women, courage, and nobility." },
      cosmos: { ka: "იოანე პეტრიწი გელათის აკადემიაში აერთიანებს პროკლეს ნეოპლატონიზმსა და ქრისტიანულ ლოგოსს.", en: "Ioane Petritsi unites Neoplatonic cosmology with Christian Logos at Gelati Academy." },
      freedom: { ka: "სინდისისა და აღმსარებლობის შემწყნარებლობა დავით აღმაშენებლის თბილისში.", en: "Remarkable civic and religious tolerance in King David's Tbilisi." },
      art: { ka: "გელათის მოზაიკა, ვეფხისტყაოსანი და 3-ხმიანი ქართული პოლიფონია.", en: "Gelati golden mosaic, The Knight in the Panther's Skin, and 3-voice polyphony." },
      justice: { ka: "რუის-ურბნისის სამართლებრივი რეფორმა და „გალობანი სინანულისანი“ — ძალაუფლების თვითკრიტიკა.", en: "Ruis-Urbnisi legal reform and King David's humble self-examination." },
      eternity: { ka: "„ბოროტსა სძლია კეთილმან, არსება მისი გრძელია“ — სიკეთის მარადიულობა.", en: "'Good has conquered evil; its essence endures forever' (Rustaveli)." },
    },
  },
  {
    id: "renaissance-baroque",
    span: "XIV–XVIII სს.",
    nameKa: "რენესანსი და ბაროკო",
    nameEn: "Renaissance & Baroque",
    centerKa: "ფლორენცია · პარიზი · ლაიფციგი",
    centerEn: "Florence · Paris · Leipzig",
    keyNodeId: "pascal",
    axes: {
      human: { ka: "პასკალის „მოაზროვნე ლერწამი“ — ადამიანი ფიზიკურად მყიფეა, მაგრამ აზრით სამყაროზე დიდი.", en: "Pascal's 'thinking reed'—physically fragile yet greater than the cosmos through thought." },
      cosmos: { ka: "კეპლერი და გალილეი: მათემატიკა არის ენა, რომლითაც სამყაროს წიგნია დაწერილი.", en: "Kepler & Galileo: mathematics is the language in which the cosmos is written." },
      freedom: { ka: "ინდივიდუალური შემოქმედებითი თავისუფლება და ბეჭდვითი სიტყვის გავრცელება.", en: "Creative autonomy and the spread of literacy through printing." },
      art: { ka: "დანტეს „ღვთაებრივი კომედია“, მიქელანჯელო და იოჰან სებასტიან ბახის ფუგები.", en: "Dante's Divine Comedy, Michelangelo, and J.S. Bach's sacred polyphony." },
      justice: { ka: "სულხან-საბას „სიბრძნე სიცრუისა“ და ევროპული სამოქალაქო სამართლის ჩამოყალიბება.", en: "Sulkhan-Saba's civic fables and the rise of modern constitutional ethics." },
      eternity: { ka: "ბახის Soli Deo Gloria — მუსიკა როგორც მათემატიკისა და მარადისობის შეხვედრა.", en: "Bach's Soli Deo Gloria—music as the meeting point of math and eternity." },
    },
  },
  {
    id: "modern-ai-age",
    span: "XX–XXI სს.",
    nameKa: "თანამედროვეობა და AI ეპოქა",
    nameEn: "Modernity & The AI Era",
    centerKa: "გლობალური ციფრული სივრცე",
    centerEn: "Global Digital Age",
    keyNodeId: "mamardashvili",
    axes: {
      human: { ka: "მამარდაშვილი და ლევინასი: ადამიანი ხდება ადამიანი მხოლოდ სინდისის ცოცხალ აქტში და სხვისი სახის წინაშე.", en: "Mamardashvili & Levinas: humanity is realized through active conscience and facing the Other." },
      cosmos: { ka: "ჟორჟ ლემეტრის „დიდი აფეთქება“ და ალან ტიურინგის გამოთვლითი სამყარო.", en: "Georges Lemaître's Big Bang cosmology and Alan Turing's computational universe." },
      freedom: { ka: "თავისუფლების დაცვა ტოტალიტარიზმისა და ალგორითმული მანიპულაციის ეპოქაში (არენდტი, ბონჰოფერი).", en: "Guarding conscience against totalitarianism and algorithmic manipulation (Arendt, Bonhoeffer)." },
      art: { ka: "ტარკოვსკის პოეტური კინო, არვო პიარტის tintinnabuli და ციფრული ჰუმანიტარია.", en: "Tarkovsky's poetic cinema, Arvo Pärt's tintinnabuli, and digital humanities." },
      justice: { ka: "ადამიანის უნივერსალური უფლებები, AI ეთიკა და ეკოლოგიური პასუხისმგებლობა.", en: "Universal human rights, AI ethics, and planetary stewardship." },
      eternity: { ka: "სიჩუმისა და სიღრმის ძიება სიჩქარისა და ხმაურის ეპოქაში.", en: "Rediscovering stillness and depth amid an age of speed and noise." },
    },
  },
];

export const FEATURED_ERA_PAIRS: Array<{ a: string; b: string; ka: string; en: string }> = [
  { a: "classical-athens", b: "georgian-golden-age", ka: "ათენი vs გელათი", en: "Athens vs Gelati" },
  { a: "jerusalem-ot", b: "classical-athens", ka: "იერუსალიმი vs ათენი", en: "Jerusalem vs Athens" },
  { a: "cappadocia-patristic", b: "modern-ai-age", ka: "კაპადოკია vs AI ეპოქა", en: "Cappadocia vs AI Era" },
  { a: "georgian-golden-age", b: "renaissance-baroque", ka: "გელათი vs რენესანსი", en: "Gelati vs Renaissance" },
];

export const STUDY_PLAYLIST_CATALOG: PlaylistItemDef[] = [
  { id: "bib-gen1", kind: "bible", titleKa: "დაბადება 1 — სამყაროს ჰიმნი", titleEn: "Genesis 1 — Creation Hymn", refLabel: "GEN 1", bookCode: "GEN", chapter: 1 },
  { id: "bib-psa22", kind: "bible", titleKa: "ფსალმუნი 22 — კეთილი მწყემსი", titleEn: "Psalm 23 — Good Shepherd", refLabel: "PSA 22", bookCode: "PSA", chapter: 22 },
  { id: "bib-jhn1", kind: "bible", titleKa: "იოანე 1 — პირველითგან იყო ლოგოსი", titleEn: "John 1 — The Logos Prologue", refLabel: "JHN 1", bookCode: "JHN", chapter: 1 },
  { id: "bib-mat5", kind: "bible", titleKa: "მათე 5 — ნეტარებანი", titleEn: "Matthew 5 — The Beatitudes", refLabel: "MAT 5", bookCode: "MAT", chapter: 5 },
  { id: "bib-1co13", kind: "bible", titleKa: "1 კორინთელთა 13 — სიყვარულის ჰიმნი", titleEn: "1 Cor 13 — Hymn to Love", refLabel: "1CO 13", bookCode: "1CO", chapter: 13 },
  { id: "bib-job38", kind: "bible", titleKa: "იობი 38 — კოსმოსის დიალოგი", titleEn: "Job 38 — Cosmic Dialogue", refLabel: "JOB 38", bookCode: "JOB", chapter: 38 },
  { id: "atl-plato", kind: "atlas", titleKa: "პლატონი — იდეები და სიკეთის მზე", titleEn: "Plato — Forms & Sun of the Good", refLabel: "ძვ.წ. 387", nodeId: "plato" },
  { id: "atl-basil", kind: "patristic", titleKa: "წმ. ბასილი დიდი — ექვსთა დღეთა", titleEn: "St. Basil — Hexaemeron", refLabel: "IV ს.", nodeId: "basil-great" },
  { id: "atl-maximus", kind: "patristic", titleKa: "მაქსიმე აღმსარებელი — კოსმოსური ლოგოსები", titleEn: "Maximus — Cosmic Logoi", refLabel: "VII ს.", nodeId: "maximus" },
  { id: "atl-petritsi", kind: "georgian", titleKa: "იოანე პეტრიწი — გელათის ფილოსოფია", titleEn: "Ioane Petritsi — Gelati Philosophy", refLabel: "XII ს.", nodeId: "petritsi" },
  { id: "atl-rustaveli", kind: "georgian", titleKa: "შოთა რუსთაველი — ვეფხისტყაოსანი", titleEn: "Shota Rustaveli — Knight in Panther's Skin", refLabel: "XII ს.", nodeId: "rustaveli" },
  { id: "atl-ilia", kind: "georgian", titleKa: "ილია ჭავჭავაძე — ენა, მამული, სარწმუნოება", titleEn: "Ilia Chavchavadze — Civic Ethics", refLabel: "XIX ს.", nodeId: "ilia-chavchavadze" },
  { id: "atl-mamardashvili", kind: "georgian", titleKa: "მერაბ მამარდაშვილი — სინდისის ტოპოლოგია", titleEn: "Merab Mamardashvili — Conscience", refLabel: "XX ს.", nodeId: "mamardashvili" },
  { id: "atl-pascal", kind: "atlas", titleKa: "ბლეზ პასკალი — მოაზროვნე ლერწამი", titleEn: "Blaise Pascal — Thinking Reed", refLabel: "XVII ს.", nodeId: "pascal" },
  { id: "atl-dostoevsky", kind: "atlas", titleKa: "დოსტოევსკი — თავისუფლება და თანაგრძნობა", titleEn: "Dostoevsky — Freedom & Compassion", refLabel: "XIX ს.", nodeId: "dostoevsky" },
  { id: "chant-shen", kind: "chant", titleKa: "„შენ ხარ ვენახი“ — 3-ხმიანი გალობა", titleEn: "'Shen Khar Venakhi' — 3-Voice Chant", refLabel: "გელათი" },
];

export const STARTER_PLAYLISTS: CuratedPlaylistPreset[] = [
  {
    id: "logos-15min",
    titleKa: "ლოგოსის გზა — 15-წუთიანი შესავალი",
    titleEn: "Path of the Logos — 15-Min Intro",
    itemIds: ["bib-gen1", "atl-plato", "bib-jhn1", "atl-maximus", "atl-petritsi"],
  },
  {
    id: "georgian-gold",
    titleKa: "ქართული ოქროს ხანის კრებული",
    titleEn: "Georgian Golden Age Collection",
    itemIds: ["atl-petritsi", "atl-rustaveli", "chant-shen", "atl-ilia", "atl-mamardashvili"],
  },
  {
    id: "peace-in-crisis",
    titleKa: "სიმშვიდე და სიმამაცე რთულ დღეებში",
    titleEn: "Peace & Courage in Hard Days",
    itemIds: ["bib-psa22", "bib-job38", "bib-mat5", "bib-1co13", "atl-pascal"],
  },
];

export function encodePlaylistToken(title: string, itemIds: string[]): string {
  const cleanIds = itemIds.filter((id) => STUDY_PLAYLIST_CATALOG.some((c) => c.id === id));
  const payload = JSON.stringify({ t: title.slice(0, 80), i: cleanIds });
  return typeof btoa === "function"
    ? btoa(unescape(encodeURIComponent(payload))).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "")
    : Buffer.from(payload, "utf8").toString("base64url");
}

export function decodePlaylistToken(token: string): { title: string; itemIds: string[] } | null {
  try {
    const padded = token.replace(/-/g, "+").replace(/_/g, "/");
    const jsonStr =
      typeof atob === "function"
        ? decodeURIComponent(escape(atob(padded)))
        : Buffer.from(padded, "base64").toString("utf8");
    const parsed = JSON.parse(jsonStr) as { t?: unknown; i?: unknown };
    if (typeof parsed.t !== "string" || !Array.isArray(parsed.i)) return null;
    const validIds = parsed.i.filter(
      (id): id is string =>
        typeof id === "string" && STUDY_PLAYLIST_CATALOG.some((c) => c.id === id)
    );
    if (validIds.length === 0) return null;
    return { title: parsed.t, itemIds: validIds };
  } catch {
    return null;
  }
}
