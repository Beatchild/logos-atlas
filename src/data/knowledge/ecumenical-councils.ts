export interface CouncilScriptureRef {
  bookCode: string;
  chapter: number;
  verse: number;
  labelKa: string;
  labelEn: string;
}

export interface EcumenicalCouncil {
  id: string;
  numeral: string;
  year: string;
  locationKa: string;
  locationEn: string;
  titleKa: string;
  titleEn: string;
  crisisKa: string;
  crisisEn: string;
  formulaOriginal: string;
  formulaKa: string;
  formulaEn: string;
  keyFathersKa: string[];
  keyFathersEn: string[];
  georgianReceptionKa: string;
  georgianReceptionEn: string;
  refs: CouncilScriptureRef[];
}

export const ECUMENICAL_COUNCILS: EcumenicalCouncil[] = [
  {
    id: "nicaea-325",
    numeral: "I",
    year: "325",
    locationKa: "ნიკეა (ბითინია)",
    locationEn: "Nicaea (Bithynia)",
    titleKa: "ნიკეის I მსოფლიო კრება",
    titleEn: "First Council of Nicaea",
    crisisKa: "არიოზის სწავლება, რომ ძე ღმრთისა არ არის მარადიული, არამედ პირველი ქმნილებაა („იყო დრო, როცა იგი არ იყო“).",
    crisisEn: "Arianism claimed the Son of God was not co-eternal with the Father, but the first created being.",
    formulaOriginal: "Ὁμοούσιον τῷ Πατρί · ნათელი ნათლისაგან, ღმერთი ჭეშმარიტი ღმრთისაგან ჭეშმარიტისა",
    formulaKa: "ძე არის „ერთარსი მამისა“ (Homoousios) — შობილი და არა ქმნილი; ჩამოყალიბდა ნიკეის მრწამსის პირველი ნაწილი და აღდგომის საერთო თარიღი.",
    formulaEn: "Confessed the Son as 'consubstantial with the Father' (Homoousios)—begotten, not made—establishing the core of the Nicene Creed.",
    keyFathersKa: ["წმ. ათანასე ალექსანდრიელი", "წმ. ნიკოლოზ მირონ-ლუკიელი", "წმ. სპირიდონ ტრიმიფუნტელი"],
    keyFathersEn: ["St. Athanasius of Alexandria", "St. Nicholas of Myra", "St. Spyridon of Trimythous"],
    georgianReceptionKa: "ნიკეის I კრებას ესწრებოდა ბიჭვინთის (პიტიუნტის) ეპისკოპოსი სტრატოფილე — ქართული ეკლესიის მსოფლიო კრებაზე მონაწილეობის უძველესი დოკუმენტური დასტური.",
    georgianReceptionEn: "Bishop Stratophilus of Pityus (Bichvinta) attended Nicaea I—the earliest documented witness of Georgia's participation in an Ecumenical Council.",
    refs: [
      { bookCode: "JHN", chapter: 1, verse: 1, labelKa: "იოან. 1:1", labelEn: "John 1:1" },
      { bookCode: "WIS", chapter: 7, verse: 26, labelKa: "სიბრძნ. 7:26", labelEn: "Wis 7:26" },
    ],
  },
  {
    id: "constantinople-381",
    numeral: "II",
    year: "381",
    locationKa: "კონსტანტინოპოლი",
    locationEn: "Constantinople",
    titleKa: "კონსტანტინოპოლის I მსოფლიო კრება",
    titleEn: "First Council of Constantinople",
    crisisKa: "მაკედონიანელთა (სულიწმიდის მებრძოლთა) სწავლება, რომელიც უარყოფდა სულიწმიდის სრულ ღვთაებრიობას.",
    crisisEn: "The Pneumatomachi ('Spirit-fighters') denied the full divinity and personhood of the Holy Spirit.",
    formulaOriginal: "Τὸ Πνεῦμα τὸ Ἅγιον, τὸ Κύριον, τὸ Ζωοποιόν · უფალი და ცხოველსმყოფელი",
    formulaKa: "დაასრულა ნიკეა-კონსტანტინოპოლის სარწმუნოების სიმბოლო (მრწამსი): სამი იპოსტასი ერთ ღვთაებრივ არსებაში — კაპადოკიელ მამათა თეოლოგიური ტრიუმფი.",
    formulaEn: "Completed the Niceno-Constantinopolitan Creed, affirming the Holy Spirit as Lord and Giver of Life within the Cappadocian Trinitarian synthesis.",
    keyFathersKa: ["წმ. გრიგოლ ღვთისმეტყველი", "წმ. გრიგოლ ნოსელი", "წმ. მელეტი ანტიოქიელი"],
    keyFathersEn: ["St. Gregory of Nazianzus", "St. Gregory of Nyssa", "St. Meletius of Antioch"],
    georgianReceptionKa: "კაპადოკიელი მამების ტერმინოლოგია (ბუნება/იპოსტასი) ქართულ საღვთისმეტყველო ენაში უზუსტესად დაამკვიდრეს წმ. ექვთიმე და ეფრემ მცირემ.",
    georgianReceptionEn: "Cappadocian Trinitarian vocabulary was rendered into classical Georgian with precision by St. Euthymius and Ephrem Mtsire.",
    refs: [
      { bookCode: "JHN", chapter: 15, verse: 26, labelKa: "იოან. 15:26", labelEn: "John 15:26" },
      { bookCode: "2CO", chapter: 3, verse: 17, labelKa: "2 კორ. 3:17", labelEn: "2 Cor 3:17" },
    ],
  },
  {
    id: "ephesus-431",
    numeral: "III",
    year: "431",
    locationKa: "ეფესო (მცირე აზია)",
    locationEn: "Ephesus (Asia Minor)",
    titleKa: "ეფესოს III მსოფლიო კრება",
    titleEn: "Council of Ephesus",
    crisisKa: "ნესტორიანული სწავლება, რომელიც ქრისტეში ორ განცალკევებულ პირს ჰყოფდა და უარყოფდა ღვთისმშობლის წოდებას (Θεοτόκος).",
    crisisEn: "Nestorianism divided Christ into two separate subjects and rejected calling the Virgin Mary 'Theotokos' (God-bearer).",
    formulaOriginal: "Θεοτόκος · ყოვლადწმიდა ღმრთისმშობელი · ერთი პიროვნება განკაცებული სიტყვისა",
    formulaKa: "დაამტკიცა, რომ იესო ქრისტე ერთი განუყოფელი პიროვნებაა — განკაცებული ღვთის სიტყვა — და ყოვლადწმიდა მარიამი ჭეშმარიტად არის ღვთისმშობელი (Theotokos).",
    formulaEn: "Affirmed the single personal unity of the incarnate Word and formally recognized the Virgin Mary as Theotokos (Mother of God).",
    keyFathersKa: ["წმ. კირილე ალექსანდრიელი", "წმ. მემნონ ეფესელი"],
    keyFathersEn: ["St. Cyril of Alexandria", "St. Memnon of Ephesus"],
    georgianReceptionKa: "ღვთისმშობლისადმი განსაკუთრებული ქართული კულტურული და ლიტურგიკული პატივისცემა („წილხვდომილობა“ და იამბიკოები) უშუალოდ ეფესოს დოგმატს ეყრდნობა.",
    georgianReceptionEn: "Georgia's deep liturgical and artistic devotion to the Theotokos draws directly on the Christology affirmed at Ephesus.",
    refs: [
      { bookCode: "JHN", chapter: 1, verse: 14, labelKa: "იოან. 1:14", labelEn: "John 1:14" },
      { bookCode: "LUK", chapter: 1, verse: 43, labelKa: "ლუკ. 1:43", labelEn: "Luke 1:43" },
    ],
  },
  {
    id: "chalcedon-451",
    numeral: "IV",
    year: "451",
    locationKa: "ქალკედონი (ბოსფორი)",
    locationEn: "Chalcedon (Bosphorus)",
    titleKa: "ქალკედონის IV მსოფლიო კრება",
    titleEn: "Council of Chalcedon",
    crisisKa: "ევტიქის მონოფიზიტიზმი, რომელიც ასწავლიდა, თითქოს ქრისტეს ადამიანური ბუნება ღვთაებრივში გაითქვიფა როგორც წვეთი ოკეანეში.",
    crisisEn: "Eutychian monophysitism claimed Christ's human nature was absorbed into His divinity like a drop in the ocean.",
    formulaOriginal: "Ἀσυγχύτως, ἀτρέπτως, ἀδιαιρέτως, ἀχωρίστως · შეურწყმელად, უცვალებელად, განუყოფელად, განუშორებელად",
    formulaKa: "ქრისტიანული თეოლოგიის ოქროს ფორმულა: ქრისტე არის ერთი პიროვნება ორ სრულ ბუნებაში (სრული ღმერთი და სრული კაცი) — ოთხი აპოფატიკური ზმნიზედით.",
    formulaEn: "The classic Christological Definition: one Person in two full natures—without confusion, without change, without division, without separation.",
    keyFathersKa: ["წმ. ლეონ დიდი (ტომოსი)", "წმ. ანატოლი კონსტანტინოპოლელი"],
    keyFathersEn: ["St. Leo the Great (Tome)", "St. Anatolius of Constantinople"],
    georgianReceptionKa: "VII საუკუნეში კათალიკოს კირიონ I-ის დროს საქართველოს ეკლესიამ მტკიცედ და საბოლოოდ დაამკვიდრა ქალკედონური მართლმადიდებლობა (მცხეთის ჯვრის ეპოქა).",
    georgianReceptionEn: "Under Catholicos Kirion I in the early 7th century (era of Jvari Monastery), the Georgian Church firmly anchored itself in Chalcedonian Orthodoxy.",
    refs: [
      { bookCode: "PHP", chapter: 2, verse: 6, labelKa: "ფილ. 2:6", labelEn: "Phil 2:6" },
      { bookCode: "HEB", chapter: 4, verse: 15, labelKa: "ებრ. 4:15", labelEn: "Heb 4:15" },
    ],
  },
  {
    id: "constantinople-553",
    numeral: "V",
    year: "553",
    locationKa: "კონსტანტინოპოლი",
    locationEn: "Constantinople",
    titleKa: "კონსტანტინოპოლის II (V) მსოფლიო კრება",
    titleEn: "Second Council of Constantinople",
    crisisKa: "ნესტორიანული და ორიგენისტული ტენდენციების ხელახალი გამწვავება ქალკედონის შემდეგ.",
    crisisEn: "Post-Chalcedonian tensions over Nestorian leanings and speculative Origenism.",
    formulaOriginal: "Εἷς τῆς Ἁγίας Τριάδος ἔπαθε σαρκί · ერთი წმიდა სამებისაგან ივნო ხორცითა",
    formulaKa: "დააზუსტა ქალკედონის განსაზღვრება წმ. კირილეს თეოლოგიის შუქზე და დაიცვა ადამიანის სულისა და სხეულის განუყოფელი ღირსება.",
    formulaEn: "Harmonized Chalcedon with Cyril of Alexandria ('One of the Holy Trinity suffered in the flesh') and safeguarded the unity of soul and body.",
    keyFathersKa: ["წმ. ევტიქი კონსტანტინოპოლელი", "იმპ. იუსტინიანე (აია-სოფიას ეპოქა)"],
    keyFathersEn: ["St. Eutychius of Constantinople", "Emperor Justinian (Age of Hagia Sophia)"],
    georgianReceptionKa: "ამ კრების საგალობელი „მხოლოდშობილი ძე“ (O Monogenes) დღემდე საღმრთო ლიტურგიის ყოველ მსახურებაზე იგალობება ქართულ ტაძრებში.",
    georgianReceptionEn: "The Christological hymn 'Only-Begotten Son' from this era remains sung at every Georgian Orthodox Divine Liturgy.",
    refs: [
      { bookCode: "COL", chapter: 2, verse: 9, labelKa: "კოლ. 2:9", labelEn: "Col 2:9" },
      { bookCode: "1CO", chapter: 2, verse: 8, labelKa: "1 კორ. 2:8", labelEn: "1 Cor 2:8" },
    ],
  },
  {
    id: "constantinople-680",
    numeral: "VI",
    year: "680–681",
    locationKa: "კონსტანტინოპოლი",
    locationEn: "Constantinople",
    titleKa: "კონსტანტინოპოლის III (VI) მსოფლიო კრება",
    titleEn: "Third Council of Constantinople",
    crisisKa: "მონოთელიტიზმი — კომპრომისული დოქტრინა, რომელიც ქრისტეში მხოლოდ ერთ (ღვთაებრივ) ნებას აღიარებდა და ადამიანურ თავისუფლებას აუქმებდა.",
    crisisEn: "Monothelitism—an imperial compromise claiming Christ possessed only one will, effectively erasing authentic human freedom.",
    formulaOriginal: "Δύο φυσικὰς θελήσεις · ორი ბუნებითი ნება ჰარმონიაში — ადამიანური თავისუფლება განკურნებულია",
    formulaKa: "წმ. მაქსიმე აღმსარებლის მოწამეობრივი გამარჯვება: ქრისტეს აქვს სრული ღვთაებრივი და სრული ადამიანური ნება — რაც ნიშნავს, რომ მადლი კი არ ანგრევს ადამიანის თავისუფლებას, არამედ კურნავს მას.",
    formulaEn: "Vindicated St. Maximus the Confessor: Christ has both divine and human wills in harmony—grace heals human freedom rather than overriding it.",
    keyFathersKa: ["წმ. მაქსიმე აღმსარებელი", "წმ. სოფრონ იერუსალიმელი", "წმ. მარტინე აღმსარებელი"],
    keyFathersEn: ["St. Maximus the Confessor", "St. Sophronius of Jerusalem", "St. Martin the Confessor"],
    georgianReceptionKa: "წმ. მაქსიმე აღმსარებელმა სიცოცხლის ბოლო წლები საქართველოში (ცაგერში, ლაზიკა) გაატარა და იქვეა დაკრძალული — მისი თეოლოგია უშუალო ქართული სულიერი მემკვიდრეობაა.",
    georgianReceptionEn: "St. Maximus the Confessor spent his final exile and was buried in Lazica/Tsageri, Georgia—making his theology of freedom a direct Georgian heritage.",
    refs: [
      { bookCode: "LUK", chapter: 22, verse: 42, labelKa: "ლუკ. 22:42", labelEn: "Luke 22:42" },
      { bookCode: "JHN", chapter: 6, verse: 38, labelKa: "იოან. 6:38", labelEn: "John 6:38" },
    ],
  },
  {
    id: "nicaea-787",
    numeral: "VII",
    year: "787",
    locationKa: "ნიკეა",
    locationEn: "Nicaea",
    titleKa: "ნიკეის II (VII) მსოფლიო კრება",
    titleEn: "Second Council of Nicaea",
    crisisKa: "ხატმებრძოლეობა (იკონოკლაზმი) — წმინდა ხატებისა და საეკლესიო ხელოვნების განადგურება მატერიის უგულებელყოფის საფუძველზე.",
    crisisEn: "Iconoclasm—the imperial destruction of sacred icons and religious art on the claim that matter cannot convey the divine.",
    formulaOriginal: "Ἡ τῆς εἰκόνος τιμὴ ἐπὶ τὸ πρωτότυπον διαβαίνει · ხატის პატივი პირველსახეზე გადადის",
    formulaKa: "წმ. იოანე დამასკელის თეოლოგიაზე დაყრდნობით გაარჩია პატივისცემა (proskynesis) და მხოლოდ ღვთისადმი თაყვანისცემა (latreia): რადგან ღმერთი განკაცდა, მატერია და ხელოვნება კურთხეულია.",
    formulaEn: "Rooted in St. John of Damascus, distinguished veneration (proskynesis) from worship due to God alone (latreia): because God took flesh, matter and beauty can bear grace.",
    keyFathersKa: ["წმ. იოანე დამასკელი", "წმ. ტარასი კონსტანტინოპოლელი"],
    keyFathersEn: ["St. John of Damascus", "St. Tarasios of Constantinople"],
    georgianReceptionKa: "ქართულმა ოქრომჭედლობამ, ხახულის ხატმა და უბისა-ყინწვისის ფრესკებმა ნიკეის VII კრების ესთეტიკა მსოფლიო ხელოვნების მწვერვალზე აიყვანა.",
    georgianReceptionEn: "Georgian repoussé goldwork (Khakhuli Triptych) and fresco schools (Kintsvisi, Ubisa) brought Nicaea II's theology of beauty to world-class brilliance.",
    refs: [
      { bookCode: "COL", chapter: 1, verse: 15, labelKa: "კოლ. 1:15", labelEn: "Col 1:15" },
      { bookCode: "EXO", chapter: 25, verse: 18, labelKa: "გამ. 25:18", labelEn: "Exod 25:18" },
    ],
  },
  {
    id: "ruis-urbnisi-1103",
    numeral: "GE",
    year: "1103",
    locationKa: "რუისი და ურბნისი (ქართლი)",
    locationEn: "Ruisi & Urbnisi (Kartli, Georgia)",
    titleKa: "რუის-ურბნისის საეკლესიო კრება",
    titleEn: "Council of Ruis-Urbnisi (Georgia)",
    crisisKa: "ფეოდალური ქაოსისა და თურქ-სელჩუკთა შემოსევების შემდეგ საეკლესიო კორუფცია, უღირსი თანამდებობების ყიდვა-გაყიდვა და სამართლებრივი მოშლა.",
    crisisEn: "After feudal fragmentation and invasions, ecclesiastical bribery, unqualified appointments, and civic-moral decline threatened the nation.",
    formulaOriginal: "ძეგლისწერა რუის-ურბნისის კრებისა · არა გვარისშვილობით, არამედ ღირსებითა და სიბრძნით",
    formulaKa: "წმ. დავით აღმაშენებლის, გიორგი ჭყონდიდელისა და არსენ იყალთოელის რეფორმა: უღირსი პირები შეიცვალნენ ღირსეულებით, აიკრძალა ქრთამი და მცირეწლოვანთა ქორწინება — რამაც გახსნა საქართველოს ოქროს ხანა და გელათის აკადემია.",
    formulaEn: "King David IV the Builder, Giorgi Chkondideli, and Arsen Ikaltoeli purged corruption, banned simony and child marriage, and established merit-based integrity—launching Georgia's Golden Age and Gelati Academy.",
    keyFathersKa: ["წმ. მეფე დავით აღმაშენებელი", "წმ. გიორგი ჭყონდიდელი", "წმ. არსენ იყალთოელი"],
    keyFathersEn: ["St. King David IV the Builder", "St. Giorgi Chkondideli", "St. Arsen Ikaltoeli"],
    georgianReceptionKa: "რუის-ურბნისის „ძეგლისწერა“ არის ქართული სახელმწიფოებრივი, სამართლებრივი და ზნეობრივი განახლების უნიკალური ძეგლი, რომელიც 7 მსოფლიო კრების კანონებს ეროვნულ რეფორმასთან აერთიანებს.",
    georgianReceptionEn: "The 'Dzeglistsera' of Ruis-Urbnisi remains a landmark charter of Georgian moral, legal, and institutional renewal grounded in the Seven Ecumenical Councils.",
    refs: [
      { bookCode: "PRO", chapter: 14, verse: 34, labelKa: "იგავ. 14:34", labelEn: "Prov 14:34" },
      { bookCode: "1TI", chapter: 3, verse: 2, labelKa: "1 ტიმ. 3:2", labelEn: "1 Tim 3:2" },
    ],
  },
];
