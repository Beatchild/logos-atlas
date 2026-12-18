export interface HistoricCouncilEntry {
  id: string;
  scope: "ecumenical" | "georgian";
  year: string;
  placeKa: string;
  placeEn: string;
  titleKa: string;
  titleEn: string;
  decisionKa: string;
  decisionEn: string;
  georgianEchoKa: string;
  georgianEchoEn: string;
  nodeId: string;
}

export interface ProphetApostleEntry {
  id: string;
  group: "prophet" | "apostle" | "evangelist";
  era: string;
  nameKa: string;
  nameEn: string;
  meaningKa: string;
  meaningEn: string;
  messageKa: string;
  messageEn: string;
  signatureRef: string;
  nodeId: string;
}

type CompactCouncil = [
  string,
  "ecumenical" | "georgian",
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string
];

const RAW_COUNCILS: CompactCouncil[] = [
  ["nicaea-1", "ecumenical", "325 AD", "ნიკეა", "Nicaea", "I მსოფლიო კრება (ნიკეის)", "First Council of Nicaea", "დაამტკიცა ნიკეის მრწამსი და ქრისტეს ერთარსობა მამასთან (Homoousios).", "Defined the Nicene Creed and Christ's consubstantiality (Homoousios).", "კრებას ესწრებოდა ბიჭვინთის (პიტიუნტის) ეპისკოპოსი სტრატოფილე — საქართველოს ადრეული ქრისტიანობის უტყუარი მოწმობა.", "Attended by Bishop Stratophilus of Pitsunda—early proof of Georgia's apostolic presence.", "nicaea-325"],
  ["constantinople-1", "ecumenical", "381 AD", "კონსტანტინოპოლი", "Constantinople", "II მსოფლიო კრება", "First Council of Constantinople", "დაასრულა ნიკეა-კონსტანტინოპოლის სარწმუნოების სიმბოლო სულიწმიდის ღვთაებრიობის აღიარებით.", "Completed the Nicene-Constantinopolitan Creed affirming the divinity of the Holy Spirit.", "კაბადოკიელი მამების (გრიგოლ ღვთისმეტყველი, გრიგოლ ნოსელი) თეოლოგია საუკუნეების განმავლობაში ითარგმნებოდა ქართულად.", "Shaped by the Cappadocian Fathers whose works became pillars of Georgian patristics.", "gregory-nazianzus"],
  ["ephesus-431", "ecumenical", "431 AD", "ეფესო", "Ephesus", "III მსოფლიო კრება (ეფესოს)", "Council of Ephesus", "დაამტკიცა ქრისტეს პიროვნების ერთიანობა და ღვთისმშობლის (Theotokos) ტიტული.", "Affirmed the unity of Christ's person and Mary's title as Theotokos.", "საქართველო „ღვთისმშობლის წილხვედრ“ ქვეყნად იწოდება და ღვთისმშობლის ჰიმნოგრაფია ქართული კულტურის გულია.", "Deeply echoed in Georgia's devotion to the Theotokos and Marian hymnography.", "athanasius"],
  ["chalcedon-451", "ecumenical", "451 AD", "ქალკედონი", "Chalcedon", "IV მსოფლიო კრება (ქალკედონის)", "Council of Chalcedon", "ჩამოაყალიბა ორი ბუნების (ღვთაებრივი და ადამიანური) ჰარმონია: „შეურევნელად, უცვალებელად, განუყოფელად, განუშორებელად“.", "Defined Christ's two natures in one person: without confusion, change, division, or separation.", "ქართულმა ეკლესიამ მტკიცედ დაიცვა ქალკედონური ორიენტაცია, რამაც საქართველო ბიზანტიურ-ევროპულ კულტურულ სივრცეს დაუკავშირა.", "Georgia's Chalcedonian alignment anchored the country in the Mediterranean-European cultural sphere.", "chalcedon-451"],
  ["constantinople-2", "ecumenical", "553 AD", "კონსტანტინოპოლი", "Constantinople", "V მსოფლიო კრება", "Second Council of Constantinople", "დააზუსტა ქალკედონის ქრისტოლოგია და ადამიანური ბუნების ღირსება ქრისტეში.", "Clarified Chalcedonian Christology and the full dignity of human nature in Christ.", "ამავე VI საუკუნეში საქართველოში მოვიდნენ ცამეტი ასურელი მამები და დააარსეს დავითგარეჯი, ალავერდი და შიომღვიმე.", "Coincided with the arrival of the Thirteen Assyrian Fathers founding Georgia's great monasteries.", "ephrem-syrian"],
  ["constantinople-3", "ecumenical", "680–681 AD", "კონსტანტინოპოლი", "Constantinople", "VI მსოფლიო კრება", "Third Council of Constantinople", "დაამტკიცა წმ. მაქსიმე აღმსარებლის სწავლება ორი ნების (ღვთაებრივი და ადამიანური თავისუფალი ნების) შესახებ.", "Vindicated St. Maximus the Confessor's theology of Christ's full human free will.", "წმ. მაქსიმე აღმსარებელი სწორედ საქართველოში (ცაგერში) განისვენებს — მისი გამარჯვება ქართული სულიერი სიამაყეა.", "St. Maximus the Confessor rests in Tsageri, Georgia—making this council deeply Georgian.", "maximus"],
  ["nicaea-2", "ecumenical", "787 AD", "ნიკეა", "Nicaea", "VII მსოფლიო კრება (ხატთაყვანისცემის)", "Second Council of Nicaea", "აღადგინა ხატთაყვანისცემა წმ. იოანე დამასკელის თეოლოგიაზე დაყრდნობით: ხილული ხელოვნება წმინდაა.", "Restored veneration of icons based on St. John of Damascus: visible beauty mediates grace.", "საქართველომ არასოდეს მიიღო ხატმებრძოლეობა — სწორედ ამიტომ გადარჩა ტაო-კლარჯეთის, სვანეთისა და ყინწვისის უნიკალური ფრესკები.", "Georgia never embraced iconoclasm, preserving priceless medieval frescoes and icons.", "john-damascus"],
  ["mtskheta-337", "georgian", "~337 AD", "მცხეთა", "Mtskheta", "მცხეთის სამეფო-საეკლესიო კრება", "Royal Conversion Assembly of Mtskheta", "მეფე მირიანმა, დედოფალმა ნანამ და წმ. ნინომ ქრისტიანობა ქართლის სახელმწიფო რელიგიად გამოაცხადეს.", "King Mirian, Queen Nana, and St. Nino proclaimed Christianity as Kartli's state faith.", "დაიწყო სვეტიცხოვლის მშენებლობა და ქართული ქრისტიანული ცივილიზაციის 1,700-წლიანი გზა.", "Inaugurated Svetitskhoveli and 1,700 years of Georgian Christian civilization.", "st-nino"],
  ["mtskheta-480", "georgian", "V ს. (c. 484)", "მცხეთა", "Mtskheta", "ვახტანგ გორგასლის კრება და ავტოკეფალია", "King Vakhtang Gorgasali's Autocephaly Synod", "ქართლის ეკლესიამ მოიპოვა ავტოკეფალია და პირველი კათალიკოსი — პეტრე.", "The Georgian Church attained historic autocephaly under its first Catholicos, Peter.", "ქართული ეკლესია მსოფლიოს ერთ-ერთი უძველესი დამოუკიდებელი საპატრიარქო გახდა.", "Established one of the oldest independent national churches in Christendom.", "st-nino"],
  ["mtskheta-607", "georgian", "607–609 AD", "მცხეთა", "Mtskheta", "კათალიკოს კირიონ I-ის ქალკედონური კრება", "Catholicos Kirion I's Chalcedonian Synod", "საბოლოოდ დაადასტურა ქართული ეკლესიის ერთგულება ქალკედონის მსოფლიო კრებისადმი.", "Decisively affirmed the Georgian Church's fidelity to the Council of Chalcedon.", "გაამყარა საქართველოს კულტურული და თეოლოგიური კავშირი ათენთან, იერუსალიმთან და კონსტანტინოპოლთან.", "Cemented Georgia's scholarly bridge to Jerusalem, Sinai, and Mount Athos.", "chalcedon-451"],
  ["ruis-urbnisi-1104", "georgian", "1103–1104 AD", "რუისი და ურბნისი", "Ruisi & Urbnisi", "რუის-ურბნისის დიდი საეკლესიო კრება", "Great Synod of Ruisi-Urbnisi", "დავით აღმაშენებელმა და გიორგი ჭყონდიდელმა გაატარეს რადიკალური ზნეობრივი და საგანმანათლებლო რეფორმა.", "King David IV and Giorgi Chkondideli enacted sweeping moral, legal, and educational reforms.", "აკრძალა საეკლესიო თანამდებობების ყიდვა, დაამკვიდრა კანონის უზენაესობა და გაუხსნა გზა ქართულ ოქროს ხანას.", "Outlawed simony, elevated merit over privilege, and launched Georgia's Golden Age.", "david-builder"],
  ["gelati-academy-1106", "georgian", "1106–1125 AD", "გელათი", "Gelati", "გელათის აკადემიის საბჭო", "Gelati Academy Council", "შექმნა უნივერსიტეტის სასწავლო პროგრამა (შვიდი თავისუფალი ხელოვნება: გეომეტრია, ასტრონომია, ფილოსოფია, მუსიკა).", "Established Georgia's premier university curriculum covering the Seven Liberal Arts.", "იოანე პეტრიწისა და არსენ იყალთოელის ხელმძღვანელობით გელათი იქცა „სხვა ათენად“.", "Led by Ioane Petritsi and Arsen Ikaltoeli as Georgia's 'Second Athens.'", "petritsi"],
  ["tbilisi-tamar-1184", "georgian", "1184 AD", "თბილისი", "Tbilisi", "თამარ მეფის კრება და სიკვდილით დასჯის გაუქმება", "Queen Tamar's Crown Council", "თამარ მეფის მეფობისას პრაქტიკულად გაუქმდა სიკვდილით დასჯა და სხეულის დასახიჩრება.", "Under Queen Tamar, capital punishment and physical mutilation were effectively abolished.", "XII საუკუნის ევროპაში უპრეცედენტო ჰუმანური სამართლებრივი მიღწევა.", "An unprecedented humanist legal milestone in 12th-century Europe.", "rustaveli"],
  ["bikheti-1540", "georgian", "XVI ს. (1543)", "ბიჭვინთა", "Bichvinta", "დასავლეთ საქართველოს ბიჭვინთის კრება", "Bichvinta Synod of West Georgia", "დაგმო ადამიანთა ტყვედ გაყიდვა და დააწესა უმკაცრესი საეკლესიო სასჯელი მონათვაჭრობაზე.", "Condemned human trafficking and imposed the harshest spiritual penalties on slave trading.", "ეკლესია გახდა ადამიანის თავისუფლებისა და ღირსების მთავარი დამცველი ოსმალურ-სპარსულ ეპოქაში.", "Positioned the Church as the foremost defender of human freedom during imperial invasions.", "sulkhan-saba"],
  ["tbilisi-1709", "georgian", "1709 წ.", "თბილისი", "Tbilisi", "ვახტანგ VI-ის სტამბისა და სახარების კრება", "King Vakhtang VI's Printing Assembly", "თბილისში დაიბეჭდა პირველი ქართული ნაბეჭდი ოთხთავი (1709) და „ვეფხისტყაოსანი“ (1712).", "Printed the first Georgian Gospel (1709) and Knight in the Panther's Skin (1712) in Tbilisi.", "ქართული წიგნის ხელნაწერი ეპოქიდან ბეჭდურ ცივილიზაციაში გადასვლა.", "Transitioned Georgian literature from manuscript scriptoria into print culture.", "sulkhan-saba"],
  ["mtskheta-1748", "georgian", "1748–1755 წწ.", "მცხეთა და თბილისი", "Mtskheta & Tbilisi", "ანტონ I-ის სემინარიების რეფორმა", "Catholicos Anton I's Educational Synod", "დაარსდა თბილისისა (1755) და თელავის (1782) სემინარიები — ახალი ქართული განათლების კერები.", "Founded the Tbilisi (1755) and Telavi (1782) seminaries reviving higher education.", "გააერთიანა კლასიკური ქართული მწიგნობრობა და ევროპული ფილოსოფიური განათლება.", "Reconnected classical Georgian letters with modern European philosophy.", "sulkhan-saba"],
  ["mtskheta-1917", "georgian", "12 მარტი, 1917", "მცხეთა · სვეტიცხოველი", "Mtskheta · Svetitskhoveli", "ავტოკეფალიის აღდგენის ისტორიული კრება", "Historic Restoration of Autocephaly", "106-წლიანი იმპერიული გაუქმების შემდეგ სვეტიცხოველში საზეიმოდ აღდგა საქართველოს ეკლესიის ავტოკეფალია.", "After 106 years of imperial suppression, Georgian Church autocephaly was solemnly restored.", "წმ. კირიონ II აირჩიეს კათალიკოს-პატრიარქად — დამოუკიდებელი საქართველოს (1918) უშუალო წინამორბედი.", "Elected St. Kirion II—directly paving the way for Georgia's 1918 independence.", "ilia-chavchavadze"],
  ["tbilisi-1921", "georgian", "1921–1924 წწ.", "თბილისი და გელათი", "Tbilisi & Gelati", "გელათის III საეკლესიო კრება და გენუის მემორანდუმი", "Gelati III Council & Genoa Appeal", "წმ. ამბროსი ხელაიამ საერთაშორისო საზოგადოებას მიმართა საბჭოთა ოკუპაციისა და სინდისის დევნის წინააღმდეგ.", "Patriarch Ambrosi Khelaia appealed to the Genoa Conference against Soviet occupation.", "ქართული ეკლესიის თავგანწირული მოწმობა თავისუფლებისთვის ტოტალიტარიზმის პირობებში.", "A defining moral witness for national and religious liberty against totalitarianism.", "grigol-peradze"],
  ["constantinople-1990", "georgian", "3 მარტი, 1990", "კონსტანტინოპოლი და თბილისი", "Constantinople & Tbilisi", "მსოფლიო საპატრიარქოს მიერ ავტოკეფალიის საბოლოო აღიარება", "Universal Recognition of Georgian Autocephaly", "მსოფლიო საპატრიარქომ ოფიციალური ტომოსით დაადასტურა საქართველოს ეკლესიის V საუკუნიდან არსებული ავტოკეფალია.", "The Ecumenical Patriarchate issued formal Tomoi confirming Georgia's ancient autocephaly.", "დაგვირგვინდა საუკუნოვანი ბრძოლა ქართული ეკლესიის საერთაშორისო აღიარებისთვის.", "Crowned centuries of scholarship and perseverance with universal canonical recognition.", "ekvtime-takaishvili"],
];

export const HISTORIC_COUNCILS_19: HistoricCouncilEntry[] = RAW_COUNCILS.map(
  ([id, scope, year, placeKa, placeEn, titleKa, titleEn, decisionKa, decisionEn, georgianEchoKa, georgianEchoEn, nodeId]) => ({
    id,
    scope,
    year,
    placeKa,
    placeEn,
    titleKa,
    titleEn,
    decisionKa,
    decisionEn,
    georgianEchoKa,
    georgianEchoEn,
    nodeId,
  })
);

type CompactProphetApostle = [
  string,
  "prophet" | "apostle" | "evangelist",
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string
];

const RAW_PROPHETS_APOSTLES: CompactProphetApostle[] = [
  // === 16 PROPHETS ===
  ["pr-isaiah", "prophet", "ძვ.წ. VIII ს.", "ესაია წინასწარმეტყველი", "Prophet Isaiah", "„უფალია ხსნა“", "'The Lord Is Salvation'", "ძველი აღთქმის „მახარებელი“: მშვიდობის სამეფო (თავი 11) და ტანჯული მსახური (თავი 53).", "The 'Evangelist of the Old Testament': Prince of Peace (ch. 9–11) and Suffering Servant (ch. 53).", "ISA.53.5", "isa-53"],
  ["pr-jeremiah", "prophet", "ძვ.წ. VII–VI სს.", "იერემია წინასწარმეტყველი", "Prophet Jeremiah", "„უფალი აღამაღლებს“", "'The Lord Exalts'", "გულზე დაწერილი ახალი აღთქმისა (31:31) და ჭეშმარიტი თანაგრძნობის წინასწარმეტყველი.", "Prophet of the New Covenant written on the heart (31:31) and honest grief.", "JER.31.31", "jeremiah"],
  ["pr-ezekiel", "prophet", "ძვ.წ. VI ს.", "ეზეკიელ წინასწარმეტყველი", "Prophet Ezekiel", "„ღმერთი აძლიერებს“", "'God Strengthens'", "გამხმარი ძვლების გაცოცხლებისა (თავი 37) და ტაძრიდან გამომავალი სიცოცხლის მდინარის ხილვა.", "Visionary of the Valley of Dry Bones (ch. 37) and the healing river from the temple.", "EZK.37.5", "ezekiel"],
  ["pr-daniel", "prophet", "ძვ.წ. VI ს.", "დანიელ წინასწარმეტყველი", "Prophet Daniel", "„ღმერთია ჩემი მსაჯული“", "'God Is My Judge'", "ბაბილონში სინდისის ერთგულება და „ძე კაცისას“ მარადიული სამეფოს ხილვა.", "Integrity under empire and vision of the eternal Kingdom of the Son of Man.", "DAN.7.13", "daniel"],
  ["pr-hosea", "prophet", "ძვ.წ. VIII ს.", "ოსია წინასწარმეტყველი", "Prophet Hosea", "„ხსნა“", "'Salvation'", "„წყალობა მნებავს და არა მსხვერპლი“ (6:6) — უპირობო, ერთგული სიყვარულის პოეზია.", "'I desire mercy, not sacrifice' (6:6)—a poignant portrait of faithful love.", "HOS.6.6", "amos"],
  ["pr-joel", "prophet", "ძვ.წ. V ს.", "იოელ წინასწარმეტყველი", "Prophet Joel", "„უფალია ღმერთი“", "'The Lord Is God'", "„მოვფენ სულსა ჩემსა ყოველსა ჴორციელსა“ — სულთმოფენობის წინასწარმეტყველება (2:28).", "Prophesied the outpouring of the Spirit upon all people—quoted at Pentecost.", "JOL.2.28", "basil-great"],
  ["pr-amos", "prophet", "ძვ.წ. VIII ს.", "ამოს წინასწარმეტყველი", "Prophet Amos", "„ტვირთმზიდი“", "'Burden-Bearer'", "სოციალური სამართლიანობის მრისხანე ხმა: „იდინოს სამართალმა წყალივით“ (5:24).", "Fierce voice for social justice: 'Let justice roll down like waters' (5:24).", "AMO.5.24", "amos"],
  ["pr-obadiah", "prophet", "ძვ.წ. VI ს.", "აბდია წინასწარმეტყველი", "Prophet Obadiah", "„უფლის მსახური“", "'Servant of the Lord'", "ძველი აღთქმის უმოკლესი წიგნი: სიამაყის დაცემა და ძმური სოლიდარობის მოვალეობა.", "Shortest OT book: warning against arrogance and indifference to a neighbor's suffering.", "OBA.1.15", "amos"],
  ["pr-jonah", "prophet", "ძვ.წ. VIII ს.", "იონა წინასწარმეტყველი", "Prophet Jonah", "„მტრედი“", "'Dove'", "მტრული ქალაქის (ნინევიის) შეწყალება — ღვთის უნივერსალური მოწყალების იგავი.", "Satirical parable proving God's compassion extends even to despised enemies.", "JON.4.11", "jonah"],
  ["pr-micah", "prophet", "ძვ.წ. VIII ს.", "მიქა წინასწარმეტყველი", "Prophet Micah", "„ვინ არის უფლის მსგავსი?“", "'Who Is Like the Lord?'", "ბეთლემის წინასწარმეტყველება (5:2) და ეთიკის ოქროს ფორმულა (6:8).", "Foretold Bethlehem (5:2) and gave the golden ethical triad: justice, mercy, humility (6:8).", "MIC.6.8", "amos"],
  ["pr-nahum", "prophet", "ძვ.წ. VII ს.", "ნაუმ წინასწარმეტყველი", "Prophet Nahum", "„ნუგეში“", "'Comforter'", "არცერთი სასტიკი იმპერია არ არის მარადიული — მშვიდობის მაცნის ნაბიჯები მთებზე.", "Reminds oppressed peoples that brutal empires inevitably fall.", "NAH.1.7", "jeremiah"],
  ["pr-habakkuk", "prophet", "ძვ.წ. VII ს.", "აბაკუმ წინასწარმეტყველი", "Prophet Habakkuk", "„ჩახუტება“", "'Embrace'", "გულწრფელი კითხვა უსამართლობაზე და ფინალური სიხარულის ჰიმნი (3:17–19).", "Honest wrestling with injustice culminating in defiant joy (3:17–19).", "HAB.2.4", "romans"],
  ["pr-zephaniah", "prophet", "ძვ.წ. VII ს.", "სოფონია წინასწარმეტყველი", "Prophet Zephaniah", "„უფალმა დაიფარა“", "'The Lord Has Hidden'", "სიმდაბლისა და სიმართლის ძიება — „გაიხარებს შენზე გალობით“ (3:17).", "Calls for humble integrity and pictures God rejoicing over His people in song.", "ZEP.3.17", "jeremiah"],
  ["pr-haggai", "prophet", "ძვ.წ. 520", "ანგია წინასწარმეტყველი", "Prophet Haggai", "„დღესასწაული“", "'Festive'", "დაანგრიეთ აპათია და ერთად ააშენეთ საერთო სულიერი სახლი.", "Calls a discouraged community out of apathy to rebuild together.", "HAG.2.9", "exodus"],
  ["pr-zechariah", "prophet", "ძვ.წ. 520", "ზაქარია წინასწარმეტყველი", "Prophet Zechariah", "„უფალმა გაიხსენა“", "'The Lord Remembers'", "„არა ძალითა და არა მკლავითა, არამედ სულითა ჩემითა“ (4:6) და მშვიდი მეფის ხილვა (9:9).", "'Not by might nor by power, but by My Spirit' (4:6) and the humble King of Peace.", "ZEC.4.6", "matthew-sermon"],
  ["pr-malachi", "prophet", "ძვ.წ. V ს.", "მალაქია წინასწარმეტყველი", "Prophet Malachi", "„ჩემი მაცნე“", "'My Messenger'", "ძველი აღთქმის ფინალური აკორდი: „ამოგიბრწყინდებათ მზე სიმართლისა“ (4:2).", "Final prophetic bridge to the New Testament: 'The Sun of Righteousness shall rise.'", "MAL.4.2", "malachi"],

  // === 4 EVANGELISTS ===
  ["ev-matthew", "evangelist", "I ს.", "წმ. მათე მახარებელი", "St. Matthew the Evangelist", "„უფლის საჩუქარი“", "'Gift of God'", "ყოფილი მეზვერე, რომელმაც მთაზე ქადაგება და ძველი აღთქმის აღსრულება დაგვიტოვა.", "Former tax collector who preserved the Sermon on the Mount and royal fulfillment.", "MAT.5.3", "matthew-sermon"],
  ["ev-mark", "evangelist", "I ს.", "წმ. მარკოზ მახარებელი", "St. Mark the Evangelist", "ალექსანდრიის ფუძემდებელი", "Founder of Alexandria", "პეტრეს თანამგზავრი — ყველაზე დინამიკური და უშუალო სახარების ავტორი.", "Companion of Peter—author of the vivid, urgent earliest Gospel.", "MRK.10.45", "mark"],
  ["ev-luke", "evangelist", "I ს.", "წმ. ლუკა მახარებელი", "St. Luke the Evangelist", "ექიმი, ისტორიკოსი, მხატვარი", "Physician, Historian & Iconographer", "მოწყალების სახარების (კეთილი სამარიელი, უძღები შვილი) და მოციქულთა საქმის ავტორი.", "Author of Luke-Acts: Gospel of mercy, outsiders, women, and universal joy.", "LUK.15.20", "luke"],
  ["ev-john", "evangelist", "I ს.", "წმ. იოანე ღვთისმეტყველი", "St. John the Theologian", "„უფალი მოწყალეა“", "'The Lord Is Gracious'", "სიყვარულისა და ლოგოსის მახარებელი: „ღმერთი სიყუარული არს“.", "Apostle of Logos and Agape: 'In the beginning was the Word... God is love.'", "JHN.1.1", "john-1"],

  // === 12 APOSTLES (INCLUDING PAUL) ===
  ["ap-peter", "apostle", "I ს.", "წმ. პეტრე მოციქული", "St. Peter the Apostle", "„კლდე“ (კეფა)", "'Rock' (Cephas)", "გალილეველი მეთევზე, რომელიც შეცდომის შემდეგაც სიყვარულით აღდგა და ეკლესიის ბურჯად იქცა.", "Galilean fisherman restored by grace after failure to become a pillar of the Church.", "MAT.16.18", "luke"],
  ["ap-andrew", "apostle", "I ს.", "წმ. ანდრია პირველწოდებული", "St. Andrew the First-Called", "„მამაცი“", "'Courageous'", "საქართველოში (აჭარა, აფხაზეთი, სამცხე) ქრისტიანობის პირველი მქადაგებელი მოციქული.", "First-called Apostle who tradition holds brought the Gospel directly to Georgia.", "JHN.1.41", "st-nino"],
  ["ap-paul", "apostle", "I ს.", "წმ. პავლე მოციქული", "St. Paul the Apostle", "წარმართთა მოციქული", "Apostle to the Nations", "13 ეპისტოლეს ავტორი — რწმენის, თავისუფლების, თანასწორობისა და სიყვარულის თეოლოგი.", "Author of 13 epistles uniting Jewish Scripture, Greek culture, and universal grace.", "1CO.13.13", "paul-athens"],
  ["ap-james-zebedee", "apostle", "I ს.", "წმ. იაკობ ზებედეს ძე", "St. James Son of Zebedee", "ფერისცვალების მოწმე", "Witness of Transfiguration", "იოანე ღვთისმეტყველის ძმა და პირველი მოწამე მოციქულთა შორის.", "Brother of John and first of the Twelve to seal his witness in martyrdom.", "MAT.17.1", "luke"],
  ["ap-philip", "apostle", "I ს.", "წმ. ფილიპე მოციქული", "St. Philip the Apostle", "ბეთსაიდელი", "From Bethsaida", "„მოდი და ნახე“ — იესოსთან შეხვედრის უბრალო და გულწრფელი მოწვევა (იოანე 1:46).", "'Come and see'—the simplest, warmest invitation to discover truth personally.", "JHN.1.46", "john-1"],
  ["ap-bartholomew", "apostle", "I ს.", "წმ. ბართლომე (ნათანაელი)", "St. Bartholomew (Nathanael)", "„უზაკველი ადამიანი“", "'Without Deceit'", "მისიონერი კავკასიასა და ინდოეთში — გულწრფელობისა და სიმართლის სიმბოლო.", "Praised by Jesus as 'without deceit'; preached across the Caucasus and Armenia.", "JHN.1.47", "st-nino"],
  ["ap-thomas", "apostle", "I ს.", "წმ. თომა მოციქული", "St. Thomas the Apostle", "„ტყუპი“ (დიდიმოს)", "'Twin' (Didymus)", "გულწრფელი ძიებისა და კითხვების მოციქული, რომელმაც სახარება ინდოეთამდე ჩაიტანა.", "Patron of honest inquiry whose mission reached all the way to South India.", "JHN.20.28", "john-1"],
  ["ap-james-alphaeus", "apostle", "I ს.", "წმ. იაკობ ალფეს ძე", "St. James Son of Alphaeus", "მდუმარე ერთგულება", "Quiet Faithfulness", "შეუმჩნეველი, მაგრამ ბოლომდე ერთგული მსახურების მაგალითი.", "Emblem of faithful service without seeking fame or spotlight.", "MAT.10.3", "james"],
  ["ap-simon-canaanite", "apostle", "I ს.", "წმ. სიმონ კანანელი", "St. Simon the Zealot", "აფხაზეთის მოციქული", "Apostle of Abkhazia", "ქადაგებდა დასავლეთ საქართველოში და განისვენებს ახალ ათონში (ანაკოფია, აფხაზეთი).", "Preached in western Georgia and rests in Anakopia (New Athos, Abkhazia).", "LUK.6.15", "st-nino"],
  ["ap-jude-thaddaeus", "apostle", "I ს.", "წმ. იუდა თადეოზი", "St. Jude Thaddaeus", "„გულადი“", "'Courageous Heart'", "მისიონერი მესოპოტამიასა და კავკასიაში — უიმედო ვითარებაში იმედის მფარველი.", "Missionary across Mesopotamia and the Caucasus, remembered as patron of hope.", "JHN.14.22", "james"],
  ["ap-matthias", "apostle", "I ს.", "წმ. მატათა მოციქული", "St. Matthias the Apostle", "„უფლის ნიჭი“", "'Gift of the Lord'", "თორმეტ მოციქულთა დასში არჩეული, რომელიც გადმოცემით აჭარაში (გონიოში) განისვენებს.", "Chosen to complete the Twelve; tradition holds he rests at Gonio in Adjara, Georgia.", "ACT.1.26", "st-nino"],
  ["ap-james-just", "apostle", "I ს.", "წმ. იაკობ მართალი (იერუსალიმის)", "St. James the Just", "იერუსალიმის I ეპისკოპოსი", "First Bishop of Jerusalem", "იაკობის ეპისტოლეს ავტორი: „სარწმუნოება საქმეთა გარეშე მკვდარია“.", "Author of the Epistle of James uniting living faith with concrete mercy.", "JAS.2.17", "james"],
];

export const PROPHETS_AND_APOSTLES_32: ProphetApostleEntry[] = RAW_PROPHETS_APOSTLES.map(
  ([id, group, era, nameKa, nameEn, meaningKa, meaningEn, messageKa, messageEn, signatureRef, nodeId]) => ({
    id,
    group,
    era,
    nameKa,
    nameEn,
    meaningKa,
    meaningEn,
    messageKa,
    messageEn,
    signatureRef,
    nodeId,
  })
);
