export interface LiturgicalColorEntry {
  id: string;
  hex: string;
  relatedNodeId: string;
  ka: { colorName: string; whenUsed: string; meaning: string };
  en: { colorName: string; whenUsed: string; meaning: string };
}

export interface GreatFastEntry {
  number: string;
  season: string;
  relatedNodeId: string;
  ka: { name: string; duration: string; truePurpose: string };
  en: { name: string; duration: string; truePurpose: string };
}

export interface ParablePlotTwist {
  number: string;
  ref: string;
  relatedNodeId: string;
  ka: { title: string; setup: string; plotTwist: string };
  en: { title: string; setup: string; plotTwist: string };
}

export interface HistoricalMythVsReality {
  number: string;
  relatedNodeId: string;
  ka: { myth: string; reality: string; evidence: string };
  en: { myth: string; reality: string; evidence: string };
}

/** 1A. Six Liturgical Colors of the Church Year */
export const LITURGICAL_COLORS: LiturgicalColorEntry[] = [
  { id: "white", hex: "#F3EFE6", relatedNodeId: "palamas",
    ka: { colorName: "თეთრი", whenUsed: "აღდგომა, შობა, ნათლისღება, ფერისცვალება", meaning: "შეუქმნელი სინათლე, სიხარული და ახალი სიცოცხლე." },
    en: { colorName: "White", whenUsed: "Pascha, Nativity, Theophany, Transfiguration", meaning: "Uncreated light, joy, and new creation." } },
  { id: "gold", hex: "#C8A464", relatedNodeId: "chrysostom",
    ka: { colorName: "ოქროსფერი", whenUsed: "კვირა დღეები და მოციქულთა დღესასწაულები", meaning: "მარადიულობა, დიდება და სინათლის სითბო." },
    en: { colorName: "Gold", whenUsed: "Sundays & Feasts of the Apostles", meaning: "Eternity, glory, and warmth of grace." } },
  { id: "blue", hex: "#2E5A88", relatedNodeId: "luke",
    ka: { colorName: "ცისფერი (ლურჯი)", whenUsed: "ღვთისმშობლის დღესასწაულები (ხარება, მარიამობა)", meaning: "ციური სიწმინდე და მშვიდი სინაზე (ყინწვისის ფრესკის ფერი)." },
    en: { colorName: "Blue", whenUsed: "Feasts of the Theotokos (Annunciation, Dormition)", meaning: "Heavenly purity and serene tenderness." } },
  { id: "green", hex: "#2F6B4F", relatedNodeId: "gregory-nazianzus",
    ka: { colorName: "მწვანე", whenUsed: "ბზობა, სულთმოფენობა და წმინდა მამების დღეები", meaning: "სულიწმინდის მაცოცხლებელი ძალა და სულიერი გაზაფხული." },
    en: { colorName: "Green", whenUsed: "Palm Sunday, Pentecost & Monastic Saints", meaning: "Life-giving breath of the Holy Spirit and renewal." } },
  { id: "red", hex: "#8B2635", relatedNodeId: "justin-martyr",
    ka: { colorName: "წითელი (მეწამული)", whenUsed: "აღდგომის პერიოდი, ჯვართამაღლება, მოწამეები (წმ. გიორგი, წმ. ქეთევანი)", meaning: "უპირობო სიყვარული და გამბედაობა სიმართლისთვის." },
    en: { colorName: "Red / Crimson", whenUsed: "Paschal season, Cross & Martyrs (St. George, St. Ketevan)", meaning: "Self-giving love and courage for truth." } },
  { id: "purple", hex: "#4B3B5C", relatedNodeId: "evagrius",
    ka: { colorName: "მუქი იისფერი / შავი", whenUsed: "დიდი მარხვის სამუშაო დღეები და ვნების შვიდეული", meaning: "სიჩუმე, შინაგანი დაკვირვება და სინანული." },
    en: { colorName: "Deep Purple / Dark", whenUsed: "Great Lent weekdays & Holy Week", meaning: "Stillness, inner watchfulness, and repentance." } },
];

/** 1B. Four Great Fasting Seasons */
export const FOUR_GREAT_FASTS: GreatFastEntry[] = [
  { number: "01", season: "გაზაფხული", relatedNodeId: "evagrius",
    ka: { name: "დიდი მარხვა", duration: "40 დღე + ვნების შვიდეული", truePurpose: "წლის სულიერი გაზაფხული: არა დიეტა, არამედ წყენის პატიება, სიჩუმე, ლოცვა და ღარიბების დახმარება." },
    en: { name: "Great Lent", duration: "40 Days + Holy Week", truePurpose: "Spiritual springtime: never a mere diet, but forgiveness, stillness, and generosity." } },
  { number: "02", season: "ზაფხული", relatedNodeId: "paul-athens",
    ka: { name: "პეტრე-პავლობის მარხვა", duration: "სულთმოფენობიდან 12 ივლისამდე", truePurpose: "მოციქულთა გაბედული მსახურებისა და ადამიანებთან დიალოგის გახსენება." },
    en: { name: "Apostles' Fast", duration: "After Pentecost to July 12", truePurpose: "Honors the Apostles' courage and outreach across cultures." } },
  { number: "03", season: "აგვისტო", relatedNodeId: "luke",
    ka: { name: "მარიამობის მარხვა", duration: "14–27 აგვისტო (2 კვირა)", truePurpose: "მშვიდი მზადება ფერისცვალებისა და ღვთისმშობლის მიძინების დღესასწაულისთვის." },
    en: { name: "Dormition Fast", duration: "August 14–27 (2 Weeks)", truePurpose: "Quiet preparation for the Transfiguration and Dormition." } },
  { number: "04", season: "ზამთარი", relatedNodeId: "luke",
    ka: { name: "შობის მარხვა", duration: "28 ნოემბერი – 6 იანვარი (40 დღე)", truePurpose: "მოლოდინის, სიკეთისა და სითბოს პერიოდი წლის ყველაზე ბნელ და ცივ კვირებში." },
    en: { name: "Nativity Fast", duration: "Nov 28 – Jan 6 (40 Days)", truePurpose: "Forty days of generosity and expectancy leading into Christmas light." } },
];

/** 2. Twelve Great Parables & Their Surprising Plot Twists */
export const TWELVE_PARABLES_TWISTS: ParablePlotTwist[] = [
  { number: "01", ref: "ლუკ. 10:25–37", relatedNodeId: "luke",
    ka: { title: "კეთილი სამარიელი", setup: "ვინ დაეხმარება გზაზე დაშავებულ მგზავრს?", plotTwist: "მორწმუნე ელიტა გვერდს უვლის, ხოლო ყველასგან ათვალწუნებული უცხოელი (სამარიელი) ხდება მოწყალების გმირი." },
    en: { title: "The Good Samaritan", setup: "Who stops for a wounded stranger?", plotTwist: "Respected insiders walk by; the despised outsider becomes the model of love." } },
  { number: "02", ref: "ლუკ. 15:11–32", relatedNodeId: "luke",
    ka: { title: "უძღები შვილი", setup: "უმცროსი შვილი მემკვიდრეობას ფლანგავს და შერცხვენილი ბრუნდება.", plotTwist: "მამა ლექციას კი არ უკითხავს — შორიდანვე გარბის შესახვედრად და სიხარულით ეხვევა." },
    en: { title: "The Prodigal Son", setup: "A runaway son returns broke and ashamed.", plotTwist: "Instead of lecturing, the father runs down the road to embrace him." } },
  { number: "03", ref: "მათ. 13:3–23", relatedNodeId: "matthew-sermon",
    ka: { title: "მთესველი", setup: "მთესველი თესლს ყრის გზაზე, კლდეზე, ეკლებში და კეთილ მიწაზე.", plotTwist: "თესლი ყველასთვის უხვად იყრება — განსხვავება მხოლოდ გულის გახსნილობაშია." },
    en: { title: "The Sower", setup: "Seed falls on path, rock, thorns, and fertile soil.", plotTwist: "Grace is scattered generously everywhere; the soil is our openness." } },
  { number: "04", ref: "ლუკ. 15:4–7", relatedNodeId: "luke",
    ka: { title: "დაკარგული ცხვარი", setup: "მწყემსს 100 ცხვარიდან ერთი დაეკარგა.", plotTwist: "ტოვებს 99-ს და იმ ერთადერთის მოსაძებნად მიდის — თითოეული პიროვნება შეუცვლელია." },
    en: { title: "The Lost Sheep", setup: "One sheep out of 100 wanders off.", plotTwist: "The shepherd leaves the 99 to find the one — every single person is irreplaceable." } },
  { number: "05", ref: "მათ. 13:31–32", relatedNodeId: "matthew-sermon",
    ka: { title: "მდოგვის მარცვალი", setup: "როგორ იწყება ღვთის სამეფო?", plotTwist: "არა იმპერიული ხმაურით, არამედ თვალისთვის შეუმჩნეველი პატარა თესლით, რომელიც დიდ ხედ იქცევა." },
    en: { title: "The Mustard Seed", setup: "How does God's kingdom grow?", plotTwist: "Not through imperial spectacle, but from the tiniest quiet seed." } },
  { number: "06", ref: "მათ. 13:44", relatedNodeId: "matthew-sermon",
    ka: { title: "მინდორში დაფარული განძი", setup: "მუშა შემთხვევით საგანძურს პოულობს.", plotTwist: "მოვალეობის გამო კი არა, „სიხარულით“ ყიდის ყველაფერს ამ განძის შესაძენად." },
    en: { title: "Hidden Treasure in a Field", setup: "A laborer stumbles on buried treasure.", plotTwist: "He gives up everything not out of grim duty, but out of sheer joy." } },
  { number: "07", ref: "მათ. 25:14–30", relatedNodeId: "matthew-sermon",
    ka: { title: "ტალანტების იგავი", setup: "სამ მონას სხვადასხვა ნიჭი (ტალანტი) გადაეცემა.", plotTwist: "მესამეს მხოლოდ იმიტომ კი არ საყვედურობენ, რომ წააგო — არამედ იმიტომ, რომ შიშისგან ნიჭი მიწაში ჩამარხა." },
    en: { title: "The Talents", setup: "Three stewards receive resources to invest.", plotTwist: "Fear that buries one's gift is the real failure — courage is rewarded." } },
  { number: "08", ref: "ლუკ. 18:9–14", relatedNodeId: "luke",
    ka: { title: "მეზვერე და ფარისეველი", setup: "ორი ადამიანი შედის ტაძარში სალოცავად.", plotTwist: "თვითკმაყოფილი „მართალი“ ცარიელი ბრუნდება, ხოლო თავმდაბალი მეზვერე („შემიწყალე“) — გამართლებული." },
    en: { title: "Pharisee & Tax Collector", setup: "Two men enter the Temple to pray.", plotTwist: "Boastful perfection leaves empty; honest humility goes home healed." } },
  { number: "09", ref: "მათ. 18:23–35", relatedNodeId: "matthew-sermon",
    ka: { title: "უმოწყალო მონა", setup: "მეფე მონას უზარმაზარ ვალს პატიობს.", plotTwist: "მონა გადის გარეთ და მეგობარს მცირე ვალის გამო ახრჩობს — შეხსენება, რომ მიტევება გაზიარებისთვისაა." },
    en: { title: "The Unforgiving Servant", setup: "A king cancels a staggering debt.", plotTwist: "Refusing to pass mercy onward locks us back inside our own prison." } },
  { number: "10", ref: "მათ. 20:1–16", relatedNodeId: "matthew-sermon",
    ka: { title: "ვენახის მუშაკები", setup: "ზოგი დილიდან მუშაობს, ზოგი — ბოლო საათში მოდის.", plotTwist: "მეპატრონე ყველას სრულ დღიურ საზღაურს აძლევს: ღმერთის გულუხვობა ვაჭრობაზე დიდია." },
    en: { title: "Workers in the Vineyard", setup: "Latecomers work only one hour.", plotTwist: "Everyone receives a full wage — grace overflows strict bookkeeping." } },
  { number: "11", ref: "ლუკ. 16:19–31", relatedNodeId: "chrysostom",
    ka: { title: "მდიდარი და ლაზარე", setup: "უსახელო მდიდარი ყოველდღე ნადიმობს, ჭიშკართან კი ღარიბი ლაზარე წევს.", plotTwist: "მდიდარი არც კი ცემდა ლაზარეს — მისი დანაშაული უბრალოდ „ვერდამჩნევა“ (გულგრილობა) იყო." },
    en: { title: "Rich Man & Lazarus", setup: "A wealthy man feasts daily past a beggar at his gate.", plotTwist: "He never harmed Lazarus directly — his sin was simply never noticing him." } },
  { number: "12", ref: "მათ. 25:1–13", relatedNodeId: "matthew-sermon",
    ka: { title: "ათი ქალწული", setup: "ათივე ელოდება ქორწილს, მაგრამ ხუთს ლამპარში ზეთი გაუთავდა.", plotTwist: "შინაგან მზადყოფნასა და სიკეთის გამოცდილებას ბოლო წამს სხვისგან ვერ ისესხებ." },
    en: { title: "The Ten Virgins", setup: "Ten wait for the wedding banquet.", plotTwist: "Inner character and compassion cannot be borrowed at the last second." } },
];

/** 3. Ten Historical Myths vs. Evidence-Based Reality */
export const TEN_MYTHS_VS_REALITY: HistoricalMythVsReality[] = [
  { number: "01", relatedNodeId: "kepler",
    ka: { myth: "„შუა საუკუნეებში ქრისტიანებს ეგონათ, რომ დედამიწა ბრტყელია.“", reality: "არც წმინდა ბასილი, არც ავგუსტინე, არც თომა აკვინელი და არც დანტე არ ფიქრობდნენ ასე — დედამიწის სფერულობა ანტიკური ხანიდან საყოველთაოდ იყო ცნობილი.", evidence: "დანტეს „ღვთაებრივი კომედია“ (1320) და ბედა ღირსის (VIII ს.) ტრაქტატები სფერულ დედამიწაზე." },
    en: { myth: "'Medieval Christians believed the Earth was flat.'", reality: "Virtually every educated medieval scholar — Basil, Augustine, Bede, Aquinas, Dante — knew the Earth is spherical.", evidence: "Dante's Divine Comedy (1320) and Bede's 8th-century astronomical treatises." } },
  { number: "02", relatedNodeId: "lemaitre",
    ka: { myth: "„ეკლესია ყოველთვის მეცნიერების მტერი იყო.“", reality: "თანამედროვე გენეტიკა (მენდელი), დიდი აფეთქების თეორია (ლემეტრი), პლანეტების კანონები (კეპლერი) და ალბათობის თეორია (პასკალი) მორწმუნე მეცნიერებმა შექმნეს.", evidence: "ჟორჟ ლემეტრი (1927), გრეგორ მენდელი (1865), გელათის აკადემია (1106)." },
    en: { myth: "'Christianity and science have always been at war.'", reality: "Modern genetics (Mendel), Big Bang cosmology (Lemaître), planetary laws (Kepler), and probability (Pascal) were pioneered by devout believers.", evidence: "Georges Lemaître (1927), Gregor Mendel (1865), Gelati Academy (1106)." } },
  { number: "03", relatedNodeId: "nicaea-325",
    ka: { myth: "„ნიკეის კრებამ (325 წ.) მოიგონა და გადაარჩია ბიბლიის წიგნები.“", reality: "ნიკეის კრებას ბიბლიის წიგნების სიაზე საერთოდ არ უმსჯელია! ოთხი სახარება და პავლეს წერილები უკვე II საუკუნეში (ირინეოსი, 180 წ.) საყოველთაოდ იყო აღიარებული.", evidence: "ნიკეის კრების 20 კანონი და მურატორის კანონი (II ს.)." },
    en: { myth: "'The Council of Nicaea (325) invented the Bible canon.'", reality: "Nicaea never even voted on the biblical canon; the Four Gospels and Paul's letters were universally used by 180 AD.", evidence: "Acts of Nicaea (325) and St. Irenaeus (180 AD)." } },
  { number: "04", relatedNodeId: "qumran",
    ka: { myth: "„ბიბლიის ტექსტი საუკუნეებში ‘გაფუჭებული ტელეფონივით’ შეიცვალა.“", reality: "1947 წელს აღმოჩენილი მკვდარი ზღვის (ყუმრანის) ესაიას გრაგნილი (ძვ.წ. II ს.) 95%-ზე მეტით ზუსტად ემთხვევა 1000 წლით გვიანდელ ხელნაწერებს.", evidence: "ყუმრანის ესაიას დიდი გრაგნილი (1QIsa) და Codex Sinaiticus (IV ს.)." },
    en: { myth: "'Scripture mutated like a game of telephone.'", reality: "The Dead Sea Isaiah Scroll (2nd c. BC) matches manuscripts 1,000 years later with astonishing textual stability.", evidence: "Great Isaiah Scroll (Qumran) & Codex Sinaiticus (4th c.)." } },
  { number: "05", relatedNodeId: "john-damascus",
    ka: { myth: "„ხატის პატივისცემა ხისა და საღებავის თაყვანისცემაა.“", reality: "ნიკეის VII კრებამ (787 წ.) მკაფიოდ გამიჯნა: თაყვანისცემა მხოლოდ ღმერთს ეკუთვნის, ხოლო ხატის პატივისცემა ისეთივეა, როგორც საყვარელი ადამიანის ფოტოს პატივისცემა.", evidence: "წმ. ბასილი დიდი (IV ს.) და წმ. იოანე დამასკელი (VIII ს.)." },
    en: { myth: "'Honoring an icon means worshiping wood and paint.'", reality: "Nicaea II (787) explicitly distinguished worship (God alone) from honor passing to the person depicted — like cherishing a loved one's portrait.", evidence: "St. Basil (4th c.) & St. John of Damascus (8th c.)." } },
  { number: "06", relatedNodeId: "st-nino",
    ka: { myth: "„ქრისტიანობა მხოლოდ დასავლეთ ევროპული რელიგიაა.“", reality: "ქრისტიანობა ახლო აღმოსავლეთში დაიბადა და IV საუკუნეშივე აყვავდა საქართველოში, სომხეთში, ეთიოპიაში, ეგვიპტეში, სირიაში, ინდოეთსა და VII ს. ჩინეთში.", evidence: "ბოლნისის სიონი (493), ეთიოპიის აქსუმი (IV ს.), სიანის სტელა ჩინეთში (635)." },
    en: { myth: "'Christianity is purely a Western European religion.'", reality: "Born in the Middle East, it flourished by the 4th–7th centuries in Georgia, Armenia, Ethiopia, Nubia, Syria, India, and Tang China.", evidence: "Bolnisi Sioni (493), Aksum (4th c.), Xi'an Stele in China (635)." } },
  { number: "07", relatedNodeId: "peter-iberian",
    ka: { myth: "„ქართული მწერლობა და თარგმანები გვიან შუა საუკუნეებში დაიწყო.“", reality: "იერუსალიმში 430 წლის ქართული წარწერა და სინას მთის V–VII სს. ხანმეტი პალიმფსესტები ამტკიცებს, რომ ქართული ბიბლია V საუკუნეში უკვე არსებობდა!", evidence: "ბირ ელ-ყუტის წარწერა (430 წ.) და სინას ხანმეტი პალიმფსესტები." },
    en: { myth: "'Georgian Christian literature began late.'", reality: "The 430 AD Georgian inscription in Jerusalem and 5th-century Sinai Khanmeti palimpsests prove Georgian biblical literacy flourished from the 5th century.", evidence: "Bir el-Qutt inscription (430 AD) & Sinai Palimpsests." } },
  { number: "08", relatedNodeId: "basil-great",
    ka: { myth: "„მონასტერი მხოლოდ სამყაროსგან გაქცევა და უმოქმედობა იყო.“", reality: "მონასტრებმა შექმნეს პირველი საჯარო საავადმყოფოები, უნივერსიტეტები (გელათი, იყალთო), ბიბლიოთეკები, მექანიკური საათები და ქართული ქვევრის მარნები.", evidence: "ბასილიადა (372), გელათის აკადემია (1106), ალავერდის მარანი (1011)." },
    en: { myth: "'Monasteries were merely passive escapes from society.'", reality: "Monasteries pioneered public hospitals, universities (Gelati), libraries, mechanical clocks, and agricultural preservation.", evidence: "Basiliad (372), Gelati Academy (1106), Alaverdi Cellar (1011)." } },
  { number: "09", relatedNodeId: "irenaeus",
    ka: { myth: "„ადრეულ ქრისტიანებს ადამიანის სხეული და სიხარული სძულდათ.“", reality: "პირიქით — ეკლესიამ მკაცრად დაგმო გნოსტიციზმი, რომელსაც მატერია ბოროტებად მიაჩნდა. წმ. ირინეოსმა დაწერა: „ღვთის დიდება ცოცხალი ადამიანია“.", evidence: "წმ. ირინეოსი (II ს.) და კონსტანტინოპოლის V კრება (553)." },
    en: { myth: "'Early Christians hated the physical body and earthly joy.'", reality: "The Church explicitly rejected Gnosticism's hatred of matter; St. Irenaeus declared 'The glory of God is a human being fully alive.'", evidence: "St. Irenaeus (180 AD) & Fifth Ecumenical Council (553)." } },
  { number: "10", relatedNodeId: "st-macrina",
    ka: { myth: "„ადრეულ ქრისტიანულ აზროვნებაში ქალებს ხმა არ ჰქონდათ.“", reality: "აღდგომის პირველი მოწმეები ქალები იყვნენ; წმ. ნინომ მოაქცია საქართველო; წმ. მაკრინე იყო ბასილისა და გრიგოლ ნოსელის ფილოსოფიური მასწავლებელი.", evidence: "იოანე 20, წმ. გრიგოლ ნოსელის „მაკრინეს ცხოვრება“, ჰილდეგარდ ბინგენელი." },
    en: { myth: "'Women had no voice in early Christian thought.'", reality: "Women were the first witnesses of Easter, St. Nino enlightened Georgia, and St. Macrina was the philosophical mentor of St. Basil and St. Gregory of Nyssa.", evidence: "John 20, Life of St. Macrina (4th c.), St. Hildegard of Bingen." } },
];
