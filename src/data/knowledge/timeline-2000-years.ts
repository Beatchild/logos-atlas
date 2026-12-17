export type TimelineEraBucket = "c1_3" | "c4_6" | "c7_10" | "c11_13" | "c14_18" | "c19_21";
export type TimelineTrack = "world" | "georgia";

export interface Timeline2000Event {
  id: string;
  year: string;
  era: TimelineEraBucket;
  track: TimelineTrack;
  titleKa: string;
  titleEn: string;
  descKa: string;
  descEn: string;
  nodeId: string;
}

type RawTimelineRow = [
  string,
  string,
  TimelineEraBucket,
  TimelineTrack,
  string,
  string,
  string,
  string,
  string
];

const RAW_TIMELINE_60: RawTimelineRow[] = [
  // === I-III c. (10) ===
  ["pentecost-33", "33 AD", "c1_3", "world", "სულთმოფენობა იერუსალიმში", "Pentecost in Jerusalem", "მოციქულთა ეკლესიის დაბადება და სახარების ქადაგების დასაწყისი ყველა ენაზე.", "Birth of the Apostolic Church and proclamation of the Gospel across languages.", "luke"],
  ["andrew-georgia-40", "40–55 AD", "c1_3", "georgia", "ანდრია პირველწოდებული საქართველოში", "St. Andrew in Georgia", "მოციქული ანდრია და სიმონ კანანელი ქადაგებენ კოლხეთსა და დასავლეთ საქართველოში.", "Apostles Andrew and Simon the Zealot preach in Colchis and western Georgia.", "st-nino"],
  ["paul-athens-50", "50 AD", "c1_3", "world", "პავლე მოციქული ათენის არეოპაგზე", "Paul at the Areopagus", "ქრისტიანობისა და ბერძნული ფილოსოფიის პირველი დიდი შეხვედრა („უცნობი ღმერთი“).", "The landmark meeting of Christian proclamation and Greek philosophy in Athens.", "paul-athens"],
  ["gospel-mark-65", "65–70 AD", "c1_3", "world", "მარკოზის სახარების დაწერა", "Gospel of Mark Composed", "პირველი კანონიკური სახარება, შექმნილი პეტრე მოციქულის ქადაგების მიხედვით.", "The earliest canonical Gospel, preserving Peter's vivid apostolic witness.", "mark"],
  ["john-ephesus-95", "90–95 AD", "c1_3", "world", "იოანეს სახარება და გამოცხადება", "John's Gospel & Revelation", "ლოგოსის პროლოგი ეფესოში და კუნძულ პატმოსის გამოცხადება.", "The Logos Prologue in Ephesus and the apocalyptic vision on Patmos.", "revelation"],
  ["ignatius-107", "107 AD", "c1_3", "world", "ეგნატე ანტიოქიელის ეპისტოლეები", "Letters of St. Ignatius", "ევქარისტიული ეკლესიისა და ერთიანობის ადრეული მოწმობა რომის გზაზე.", "Early witness to Eucharistic unity written on the road to martyrdom in Rome.", "chrysostom"],
  ["clement-alex-190", "190 AD", "c1_3", "world", "ალექსანდრიის კატეხეტიკური სკოლა", "Alexandrian School Founded", "კლიმენტი ალექსანდრიელი ფილოსოფიას რწმენის პედაგოგად აცხადებს.", "Clement of Alexandria welcomes Greek philosophy as a tutor leading toward Christ.", "clement-alexandria"],
  ["tertullian-200", "200 AD", "c1_3", "world", "ტერტულიანე და ლათინური თეოლოგია", "Tertullian's Latin Theology", "კართაგენში იქმნება ლათინური საღვთისმეტყველო ტერმინები (Trinitas, Persona).", "Carthage gives birth to foundational Latin theology (Trinitas, Persona).", "tertullian"],
  ["antony-desert-270", "270 AD", "c1_3", "world", "წმ. ანტონი დიდი და მონაზვნობა", "St. Antony & Monasticism", "ეგვიპტის უდაბნოში იბადება ქრისტიანული მონაზვნური ტრადიცია.", "Christian monasticism is born in the Egyptian desert under Antony the Great.", "evagrius"],
  ["catacombs-art-280", "280 AD", "c1_3", "world", "კატაკომბების ადრეული სიმბოლიკა", "Early Catacomb Iconography", "კეთილი მწყემსისა და თევზის (ΙΧΘΥΣ) სიმბოლოები დევნის ეპოქაში.", "Good Shepherd and Ichthys symbols flourish underground during Roman persecutions.", "andrei-rublev"],

  // === IV-VI c. (12) ===
  ["edict-milan-313", "313 AD", "c4_6", "world", "მილანის ედიქტი", "Edict of Milan", "კონსტანტინე დიდი აცხადებს რელიგიურ თავისუფლებას რომის იმპერიაში.", "Emperor Constantine proclaims religious freedom across the Roman Empire.", "athanasius"],
  ["nicaea-325", "325 AD", "c4_6", "world", "ნიკეის I მსოფლიო კრება", "First Council of Nicaea", "318 მამა ამტკიცებს მრწამსს („ერთარსი“) — მონაწილეობს ბიჭვინთის ეპისკოპოსი სტრატოფილე.", "318 Fathers define the Nicene Creed; Bishop Stratophilus of Pitsunda signs from Georgia.", "athanasius"],
  ["georgia-baptism-326", "326–337 AD", "c4_6", "georgia", "ქართლის გაქრისტიანება (წმ. ნინო)", "Conversion of Kartli (St. Nino)", "მეფე მირიანი და დედოფალი ნანა ქრისტიანობას სახელმწიფო რელიგიად აცხადებენ მცხეთაში.", "King Mirian and Queen Nana proclaim Christianity the state religion of Kartli at Mtskheta.", "st-nino"],
  ["cappadocians-370", "370–381 AD", "c4_6", "world", "კაპადოკიელი მამების ოქროს ათწლეული", "Cappadocian Golden Decade", "ბასილი დიდი, გრიგოლ ღვთისმეტყველი და გრიგოლ ნოსელი აყალიბებენ პიროვნების თეოლოგიას.", "Basil, Gregory of Nazianzus, and Gregory of Nyssa articulate Trinitarian personhood.", "basil-great"],
  ["constantinople-381", "381 AD", "c4_6", "world", "კონსტანტინოპოლის II მსოფლიო კრება", "Council of Constantinople", "სრულდება ნიკეა-კონსტანტინოპოლის მრწამსი სულიწმიდის შესახებ დოგმატით.", "Completes the Nicene-Constantinopolitan Creed affirming the divinity of the Holy Spirit.", "gregory-nazianzus"],
  ["augustine-confessions-397", "397 AD", "c4_6", "world", "ავგუსტინეს „აღსარებანი“", "Augustine's Confessions", "იბადება მსოფლიო ლიტერატურის პირველი ღრმა ფსიქოლოგიური ავტობიოგრაფია.", "Birth of the first deep psychological spiritual autobiography in world literature.", "augustine"],
  ["bir-el-qutt-430", "430 AD", "c4_6", "georgia", "ბირ ელ-ყუტის ქართული წარწერები", "Bir el-Qutt Georgian Inscriptions", "პეტრე იბერის მონასტერში იერუსალიმთან იქმნება უძველესი ქართული ასომთავრული მოზაიკები.", "Oldest surviving Georgian Asomtavruli mosaic inscriptions at Peter the Iberian's monastery near Jerusalem.", "st-nino"],
  ["chalcedon-451", "451 AD", "c4_6", "world", "ქალკედონის IV მსოფლიო კრება", "Council of Chalcedon", "ყალიბდება ქრისტოლოგიური ფორმულა ორი ბუნების შეურევნელი და განუყოფელი ერთობის შესახებ.", "Defines the Chalcedonian formula of Christ's divine and human natures united without confusion.", "chalcedon-451"],
  ["shushanik-476", "476–483 AD", "c4_6", "georgia", "„შუშანიკის წამება“ და ბოლნისის სიონი", "Martyrdom of Shushanik & Bolnisi", "იაკობ ცურტაველი წერს ქართული ლიტერატურის პირველ ძეგლს; შენდება ბოლნისის სიონი (478–493).", "Iakob Tsurtaveli writes Georgia's oldest literary work; Bolnisi Sioni basilica is inscribed.", "st-nino"],
  ["assyrian-fathers-550", "550–570 AD", "c4_6", "georgia", "ცამეტი ასურელი მამა საქართველოში", "Thirteen Assyrian Fathers", "იოანე ზედაზნელი, დავით გარეჯელი, შიო მღვიმელი აარსებენ ქართულ სამონასტრო ქსელს.", "John of Zedazeni, David of Gareji, and companions establish Georgia's monastic network.", "ephrem-syrian"],
  ["jvari-mtskheta-586", "586–604 AD", "c4_6", "georgia", "მცხეთის ჯვრის ტაძარი", "Jvari Monastery at Mtskheta", "სტეფანოზ I აშენებს ქართული ჯვარ-გუმბათოვანი არქიტექტურის სრულყოფილ შედევრს.", "Stephanos I builds the timeless archetype of Georgian cross-domed church architecture.", "st-nino"],
  ["dionysius-500", "500 AD", "c4_6", "world", "არეოპაგიტული კორპუსი", "Corpus Areopagiticum", "დიონისე არეოპაგელის ტექსტები საუკუნეებით განსაზღვრავს აღმოსავლეთისა და დასავლეთის მისტიკას.", "Pseudo-Dionysius's apophatic mysticism shapes both Byzantine and Latin medieval thought.", "dionysius"],

  // === VII-X c. (10) ===
  ["maximus-lazica-662", "662 AD", "c7_10", "georgia", "წმ. მაქსიმე აღმსარებელი ცაგერში", "St. Maximus in Lazica (Georgia)", "ბიზანტიის უდიდესი ღვთისმეტყველი სიცოცხლის ბოლო დღეებს საქართველოში (ლეჩხუმში) ატარებს.", "Byzantium's greatest theologian spends his final exile and rests in Tsageri, western Georgia.", "maximus"],
  ["abo-tbilisi-786", "786 AD", "c7_10", "georgia", "წმ. აბო თბილელის წამება", "Martyrdom of Abo of Tbilisi", "იოანე საბანისძე აღწერს არაბი ყრმის თავისუფალ არჩევანს ქრისტიანობისა და ქართლისადმი.", "Ioane Sabanisdze chronicles the Arab perfumer who became patron saint of Tbilisi.", "david-builder"],
  ["nicaea2-787", "787 AD", "c7_10", "world", "ნიკეის VII მსოფლიო კრება (ხატთაყვანისცემა)", "Seventh Ecumenical Council", "საბოლოოდ მტკიცდება ხატწერის ღვთისმეტყველება განკაცების საიდუმლოზე დაყრდნობით.", "Vindicates sacred iconography as a direct consequence of the Incarnation.", "andrei-rublev"],
  ["khandzta-800", "782–861 AD", "c7_10", "georgia", "წმ. გრიგოლ ხანძთელი და ტაო-კლარჯეთი", "Grigol of Khandzta & Tao-Klarjeti", "ტაო-კლარჯეთში იქმნება 12 მონასტრისა და სკრიპტორიუმის ძლევამოსილი სულიერი ცენტრი.", "Twelve monasteries and scriptoria flourish across Tao-Klarjeti under Grigol of Khandzta.", "giorgi-mtatsmindeli"],
  ["adish-897", "897 AD", "c7_10", "georgia", "ადიშის ოთხთავი", "Adishi Gospels Completed", "შატბერდში იწერება უძველესი სრული დათარიღებული ქართული ოთხთავი.", "Oldest complete dated Georgian Gospel codex copied at Shatberdi and preserved in Svaneti.", "giorgi-mtatsmindeli"],
  ["merchule-951", "951 AD", "c7_10", "georgia", "გიორგი მერჩულეს ქართლის ფორმულა", "Giorgi Merchule's Manifesto", "იწერება „გრიგოლ ხანძთელის ცხოვრება“ — ეროვნული ერთიანობის კულტურული დეკლარაცია.", "Life of Grigol of Khandzta defines Georgia through shared Georgian liturgical language.", "giorgi-mtatsmindeli"],
  ["sinai-zosime-970", "970–986 AD", "c7_10", "georgia", "იოანე ზოსიმე სინას მთაზე", "Ioane Zosime at Mount Sinai", "სინას მთაზე იქმნება „ქებაჲ და დიდებაჲ ქართულისა ენისაჲ“ და ლიტურგიკული კალენდრები.", "Composes 'Praise of the Georgian Language' and preserves priceless manuscripts at Sinai.", "ioane-zosime"],
  ["oshki-978", "978 AD", "c7_10", "georgia", "ოშკის (ათონის) ბიბლია", "Oshki Bible (Mount Athos)", "ოშკში იწერება ქართული ძველი აღთქმის უძველესი სრული კრებული ათონის მონასტრისთვის.", "Oldest complete Georgian Old Testament codex copied at Oshki for Iviron on Mount Athos.", "giorgi-mtatsmindeli"],
  ["iviron-980", "980 AD", "c7_10", "georgia", "ათონის ივერთა მონასტრის დაარსება", "Founding of Iviron on Athos", "იოანე, ექვთიმე და თორნიკე ერისთავი აარსებენ ქართული მწერლობის ევროპულ ცენტრს.", "Georgian founders establish Iviron Monastery—translating 160+ works under St. Ekvtime.", "ekvtime-mtatsmindeli"],
  ["kyiv-baptism-988", "988 AD", "c7_10", "world", "კიევის რუსეთის გაქრისტიანება", "Baptism of Kyivan Rus'", "ბიზანტიური ქრისტიანობა და ლიტურგიკული კულტურა ვრცელდება აღმოსავლეთ ევროპაში.", "Byzantine Christianity and liturgical art spread across Eastern Europe.", "andrei-rublev"],

  // === XI-XIII c. (10) ===
  ["svetitskhoveli-1010", "1010–1029 AD", "c11_13", "georgia", "სვეტიცხოვლის დიდი ტაძარი", "Svetitskhoveli Cathedral Rebuilt", "ხუროთმოძღვარი არსუკისძე აგებს საქართველოს მთავარ საკათედრო ტაძარს მცხეთაში.", "Master architect Arsukisdze builds Georgia's monumental patriarchal cathedral in Mtskheta.", "giorgi-mtatsmindeli"],
  ["cross-jerusalem-1038", "1038–1056 AD", "c11_13", "georgia", "იერუსალიმის ჯვრის მონასტერი", "Monastery of the Cross, Jerusalem", "პროხორე შავთელი აშენებს ქართველთა მთავარ სავანეს წმინდა მიწაზე.", "Prokhore Shavteli builds Georgia's premier monastic center in the Holy Land.", "giorgi-mtatsmindeli"],
  ["schism-1054", "1054 AD", "c11_13", "world", "დიდი სქიზმა (რომი და კონსტანტინოპოლი)", "The Great Schism", "დასავლეთისა და აღმოსავლეთის ეკლესიების გაყოფა; გიორგი მთაწმინდელი მშვიდობისკენ მოუწოდებს.", "Rift between Rome and Constantinople; Giorgi Mtatsmindeli counsels reconciliation.", "giorgi-mtatsmindeli"],
  ["ruis-urbnisi-1103", "1103 AD", "c11_13", "georgia", "რუის-ურბნისის დიდი კრება", "Council of Ruis-Urbnisi", "დავით აღმაშენებელი ატარებს ეკლესიისა და სახელმწიფოს ძირეულ რეფორმას.", "King David IV initiates sweeping moral and institutional reform launching the Golden Age.", "david-builder"],
  ["gelati-1106", "1106 AD", "c11_13", "georgia", "გელათის აკადემიის დაარსება", "Gelati Academy Founded", "დავით აღმაშენებელი აარსებს უმაღლეს ფილოსოფიურ-საღვთისმეტყველო სკოლას („სხვა ათენი“).", "David IV founds Gelati Academy where Ioane Petritsi and Arsen Ikaltoeli teach.", "petritsi"],
  ["vardzia-1185", "1185 AD", "c11_13", "georgia", "ვარძიის კლდეში ნაკვეთი მონასტერი", "Vardzia Cave Monastery", "თამარ მეფის ეპოქაში იკურთხება კლდეში ნაკვეთი 13-სართულიანი ქალაქ-მონასტერი.", "Consecrated under Queen Tamar—a 13-story rock-hewn monastic city in Samtskhe.", "david-builder"],
  ["rustaveli-1200", "1200 AD", "c11_13", "georgia", "შოთა რუსთაველის „ვეფხისტყაოსანი“", "Shota Rustaveli's Epic", "ქართული ოქროს ხანის პოეტური და ფილოსოფიური სინთეზი სიყვარულსა და მეგობრობაზე.", "Poetic and philosophical summit of Georgia's Golden Age.", "petritsi"],
  ["aquinas-summa-1265", "1265–1274 AD", "c11_13", "world", "თომა აკვინელის „თეოლოგიის სუმა“", "Aquinas's Summa Theologiae", "დასავლური სქოლასტიკის მწვერვალი რწმენისა და გონების ჰარმონიაზე.", "Summit of Western scholasticism harmonizing Christian revelation with Aristotle.", "aquinas"],
  ["dante-comedy-1308", "1308–1320 AD", "c11_13", "world", "დანტეს „ღვთაებრივი კომედია“", "Dante's Divine Comedy", "შუა საუკუნეების კოსმოსისა და სულიერი აღმასვლის უდიდესი პოემა.", "Monumental poetic journey through Inferno, Purgatorio, and Paradiso.", "dante"],
  ["palamas-1351", "1351 AD", "c11_13", "world", "ისიქაზმის გამარჯვება (გრიგოლ პალამა)", "Hesychast Councils (Palamas)", "კონსტანტინოპოლის კრებები ამტკიცებს წმ. გრიგოლ პალამას სწავლებას უქმნელ ნათელზე.", "Councils of Constantinople affirm St. Gregory Palamas's theology of Uncreated Light.", "palamas"],

  // === XIV-XVIII c. (8) ===
  ["rublev-trinity-1425", "1425 AD", "c14_18", "world", "ანდრია რუბლიოვის „წმინდა სამება“", "Andrei Rublev's Trinity Icon", "მართლმადიდებლური ხატწერის უმაღლესი ვიზუალური პოემა სიყვარულის თანაზიარებაზე.", "The supreme visual theology of Trinitarian hospitality and stillness.", "andrei-rublev"],
  ["cusa-1440", "1440 AD", "c14_18", "world", "ნიკოლოზ კუზელის „განსწავლული არცოდნა“", "Nicholas of Cusa's Learned Ignorance", "რენესანსული ფილოსოფიისა და უსასრულობის მათემატიკური თეოლოგიის დასაწყისი.", "Bridges medieval apophaticism and modern cosmological reflection.", "nicolas-cusa"],
  ["gutenberg-1455", "1455 AD", "c14_18", "world", "გუტენბერგის პირველი ნაბეჭდი ბიბლია", "Gutenberg Printed Bible", "ბეჭდვის გამოგონება ბიბლიასა და წიგნს ყველასთვის ხელმისაწვდომს ხდის.", "Movable-type printing transforms global access to Scripture and learning.", "jerome"],
  ["kepler-galileo-1610", "1610–1619 AD", "c14_18", "world", "გალილეი და კეპლერი: კოსმოსის კანონები", "Galileo & Kepler's Cosmos", "ტელესკოპი და პლანეტათა ჰარმონია ახალ დიალოგს იწყებს მეცნიერებასა და რწმენას შორის.", "Telescopic astronomy and planetary laws reshape dialogue between science and faith.", "kepler"],
  ["pascal-pensees-1654", "1654–1662 AD", "c14_18", "world", "ბლეზ პასკალის „აზრები“ (Pensées)", "Blaise Pascal's Pensées", "მათემატიკოსი აყალიბებს „გულის ლოგიკას“ თანამედროვე სკეპტიციზმის პირისპირ.", "Mathematician articulates the 'logic of the heart' facing modern skepticism.", "pascal"],
  ["vakhtang-print-1709", "1709 AD", "c14_18", "georgia", "ვახტანგ VI-ის თბილისის სტამბა", "First Georgian Printing Press", "თბილისში იბეჭდება პირველი ქართული სახარება (1709) და „ვეფხისტყაოსანი“ (1712).", "King Vakhtang VI prints the first Georgian Gospel (1709) and Rustaveli's epic (1712) in Tbilisi.", "ilia-chavchavadze"],
  ["bach-matthew-1727", "1727 AD", "c14_18", "world", "ბახის „მათეს ვნებანი“", "Bach's St. Matthew Passion", "ევროპული სასულიერო მუსიკის მწვერვალი ლაიფციგში.", "Pinnacle of European sacred polyphony premiered in Leipzig.", "bach"],
  ["guramishvili-1787", "1787 AD", "c14_18", "georgia", "დავით გურამიშვილის „დავითიანი“", "Davit Guramishvili's Davitiani", "სულიერი პოეზიისა და ისტორიული სინანულის შედევრი ქართულ ლიტერატურაში.", "Masterpiece of Georgian spiritual poetry, pedagogy, and historical lament.", "ilia-chavchavadze"],

  // === XIX-XXI c. (10) ===
  ["kierkegaard-1843", "1843 AD", "c19_21", "world", "სერენ კირკეგორის „შიში და ძრწოლა“", "Kierkegaard's Fear and Trembling", "თანამედროვე ქრისტიანული ეგზისტენციალიზმის დაბადება კოპენჰაგენში.", "Birth of modern Christian existentialism focusing on authentic personal choice.", "kierkegaard"],
  ["mendel-1865", "1865 AD", "c19_21", "world", "გრეგორ მენდელი და გენეტიკის დაბადება", "Gregor Mendel's Genetics", "ავგუსტინელი ბერი ბრნოში აღმოაჩენს მემკვიდრეობითობის ფუნდამენტურ კანონებს.", "Augustinian friar discovers the mathematical laws of heredity in his monastery garden.", "mendel"],
  ["dostoevsky-1880", "1880 AD", "c19_21", "world", "დოსტოევსკის „ძმები კარამაზოვები“", "The Brothers Karamazov", "თავისუფლების, ეჭვისა და ქრისტიანული თანაგრძნობის უღრმესი რომანი.", "Deepest modern literary exploration of freedom, doubt, and active compassion.", "dostoevsky"],
  ["ilia-vazha-1885", "1860–1915 AD", "c19_21", "georgia", "ილია ჭავჭავაძე და ვაჟა-ფშაველა", "Ilia Chavchavadze & Vazha-Pshavela", "ქართული სამოქალაქო ეროვნული აღორძინება და „სტუმარ-მასპინძლის“ სახარებისეული ეთიკა.", "Georgian civic renewal and Vazha's Gospel-inspired ethics of hospitality and conscience.", "vazha-pshavela"],
  ["autocephaly-1917", "1917 AD", "c19_21", "georgia", "საქართველოს ეკლესიის ავტოკეფალიის აღდგენა", "Restoration of Georgian Autocephaly", "სვეტიცხოველში 12 მარტს აღდგება საქართველოს ეკლესიის საუკუნოვანი ავტოკეფალია.", "On March 12 at Svetitskhoveli, Georgia restores its historic ecclesiastical autocephaly.", "ekvtime-takaishvili"],
  ["peradze-1942", "1942 AD", "c19_21", "georgia", "წმ. გრიგოლ ფერაძის თავგანწირვა აუშვიცში", "St. Grigol Peradze at Auschwitz", "ქართველი პატროლოგი სიცოცხლეს სწირავს თანამებრძოლი მრავალშვილიანი მამის გადასარჩენად.", "Georgian scholar sacrifices his life in Auschwitz to save a fellow prisoner.", "grigol-peradze"],
  ["bonhoeffer-1945", "1945 AD", "c19_21", "world", "დიტრიხ ბონჰოფერი და სინდისის წინააღმდეგობა", "Dietrich Bonhoeffer's Witness", "ნაციზმის წინააღმდეგ მორალური წინააღმდეგობისა და „ძვირფასი მადლის“ სიმბოლო.", "Enduring witness of moral courage and 'costly grace' against totalitarianism.", "bonhoeffer"],
  ["mlk-1963", "1963 AD", "c19_21", "world", "მარტინ ლუთერ კინგი და მშვიდობიანი სამართლიანობა", "Martin Luther King Jr.", "მთაზე ქადაგებისა და ამოს წინასწარმეტყველის ძალით სამოქალაქო უფლებების მოპოვება.", "Transforms civil rights history through the Sermon on the Mount and prophetic justice.", "mlk"],
  ["mamardashvili-1984", "1984–1990 AD", "c19_21", "georgia", "მერაბ მამარდაშვილის თბილისური ლექციები", "Mamardashvili's Tbilisi Lectures", "თავისუფალი აზრისა და ცნობიერების ძალისხმევის ფილოსოფია საქართველოში.", "Philosophy of conscious freedom and moral awakening in late 20th-century Tbilisi.", "mamardashvili"],
  ["digital-logos-2026", "2026 AD", "c19_21", "world", "ციფრული ეპოქა და ადამიანური ღირსება", "AI Era & Human Dignity", "ხელოვნური ინტელექტის საუკუნეში 3,500-წლიანი სიბრძნისა და ბიბლიის ცოცხალი ატლასი.", "Preserving 3,500 years of Scripture, patristics, and human dignity in the age of AI.", "turing"],
];

export const MASTER_TIMELINE_2000: Timeline2000Event[] = RAW_TIMELINE_60.map(
  ([id, year, era, track, titleKa, titleEn, descKa, descEn, nodeId]) => ({
    id,
    year,
    era,
    track,
    titleKa,
    titleEn,
    descKa,
    descEn,
    nodeId,
  })
);
