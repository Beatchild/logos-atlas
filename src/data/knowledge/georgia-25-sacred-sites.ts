export type SacredZoneId = "kartli" | "kakheti" | "west" | "tao" | "diaspora";

export interface GeorgiaSacredSite {
  id: string;
  zone: SacredZoneId;
  century: string;
  unesco?: boolean;
  nameKa: string;
  nameEn: string;
  regionKa: string;
  regionEn: string;
  summaryKa: string;
  summaryEn: string;
  nodeId: string;
}

type RawSacredSite = [
  string,
  SacredZoneId,
  string,
  boolean,
  string,
  string,
  string,
  string,
  string,
  string,
  string
];

const RAW_SACRED_25: RawSacredSite[] = [
  // === KARTLI & MTSKHETA (5) ===
  ["svetitskhoveli", "kartli", "IV / XI ს.", true, "სვეტიცხოველი", "Svetitskhoveli Cathedral", "მცხეთა", "Mtskheta", "საქართველოს სულიერი გული და უფლის კვართის განსასვენებელი — არსუკისძის 1010–1029 წწ. ტაძარი.", "Spiritual heart of Georgia housing the Tunic of Christ; rebuilt by master Arsukisdze (1010–1029).", "st-nino"],
  ["jvari", "kartli", "VI ს. (586)", true, "მცხეთის ჯვარი", "Jvari Monastery", "მცხეთა · არაგვისა და მტკვრის შესართავი", "Mtskheta", "წმ. ნინოს აღმართული ჯვრის ადგილას აგებული ქართული ჯვარ-გუმბათოვანი ხუროთმოძღვრების ეტალონი.", "Masterpiece of early cross-domed architecture crowning the confluence of Mtkvari and Aragvi.", "st-nino"],
  ["samtavro", "kartli", "IV / XI ს.", true, "სამთავროს მონასტერი", "Samtavro Monastery", "მცხეთა", "Mtskheta", "მაყვლოვანი, სადაც წმ. ნინო ლოცულობდა, და მეფე მირიანისა და დედოფალ ნანას განსასვენებელი.", "Site of St. Nino's bramble bush and resting place of King Mirian and Queen Nana.", "st-nino"],
  ["bolnisi-sioni", "kartli", "V ს. (478)", false, "ბოლნისის სიონი", "Bolnisi Sioni Basilica", "ქვემო ქართლი", "Kvemo Kartli", "საქართველოში შემორჩენილი უძველესი ბაზილიკა (478–493) უძველესი ქართული ასომთავრული წარწერებით.", "Oldest surviving basilica in Georgia (478–493), bearing foundational Asomtavruli inscriptions.", "st-nino"],
  ["shio-mgvime", "kartli", "VI ს.", false, "შიომღვიმის მონასტერი", "Shio-Mgvime Monastery", "მცხეთის მუნიციპალიტეტი", "Near Mtskheta", "ასურელი მამის, წმ. შიოს მიერ დაარსებული მონასტერი და დავით აღმაშენებლის საგანგებო მფარველობის სავანე.", "Founded by Assyrian Father St. Shio and cherished by King David IV the Builder.", "ephrem-syrian"],

  // === KAKHETI & EAST (5) ===
  ["davit-gareji", "kakheti", "VI ს.", false, "დავითგარეჯის ლავრა", "Davit Gareji Lavra", "გარეჯის უდაბნო · კახეთი", "Gareji Desert, Kakheti", "წმ. დავით გარეჯელის დაარსებული კლდეში ნაკვეთი 20-მდე მონასტრისა და უნიკალური ფრესკების კომპლექსი.", "Rock-hewn desert monastic complex founded by St. David of Gareji, famous for luminous frescoes.", "ephrem-syrian"],
  ["alaverdi", "kakheti", "VI / XI ს.", false, "ალავერდის საკათედრო ტაძარი", "Alaverdi Cathedral", "ალაზნის ველი · კახეთი", "Alazani Valley, Kakheti", "წმ. იოსებ ალავერდელის სავანე და XI ს. 50-მეტრიანი ტაძარი — ქართული ქვევრის ღვინის სამონასტრო კერა.", "Founded by St. Joseph of Alaverdi; soaring 11th-century cathedral and historic monastic winery.", "ephrem-mtsire"],
  ["nekresi", "kakheti", "IV / VI ს.", false, "ნეკრესის მონასტერი", "Nekresi Monastery", "ყვარელი · კახეთი", "Kvareli, Kakheti", "საქართველოს ერთ-ერთი უძველესი IV საუკუნის მცირე ბაზილიკა და წმ. აბიბოს ნეკრესელის კათედრა.", "Houses one of Georgia's oldest 4th-century basilicas and the seat of St. Abibos of Nekresi.", "st-nino"],
  ["bodbe", "kakheti", "IV / IX ს.", false, "ბოდბის წმ. ნინოს მონასტერი", "Bodbe Monastery", "სიღნაღი · კახეთი", "Sighnaghi, Kakheti", "ქართველთა განმანათლებლის, წმინდა ნინოს განსასვენებელი და კახეთის მეფეთა კურთხევის ადგილი.", "Resting place of St. Nino, Enlightener of Georgia, overlooking the Alazani Valley.", "st-nino"],
  ["gergeti", "kakheti", "XIV ს.", false, "გერგეტის სამება", "Gergeti Trinity Church", "ყაზბეგი · 2,170 მ", "Kazbegi · 2,170 m", "მყინვარწვერის ფონზე აღმართული ტაძარი, სადაც შემოსევებისას მცხეთის ჯვარი და სიწმინდეები ინახებოდა.", "Perched at 2,170m below Mount Kazbek; historic alpine sanctuary guarding Mtskheta's relics.", "ekvtime-takaishvili"],

  // === WEST GEORGIA & SVANETI (5) ===
  ["gelati", "west", "XII ს. (1106)", true, "გელათის მონასტერი და აკადემია", "Gelati Monastery & Academy", "ქუთაისი · იმერეთი", "Kutaisi, Imereti", "დავით აღმაშენებლის „სხვა ათენი“, ოქროსფერი მოზაიკა და პეტრიწის ფილოსოფიური სკოლა.", "King David IV's 'Second Athens', home to golden mosaics and Ioane Petritsi's philosophy.", "david-builder"],
  ["bagrati", "west", "XI ს. (1003)", false, "ბაგრატის ტაძარი", "Bagrati Cathedral", "ქუთაისი · იმერეთი", "Kutaisi, Imereti", "ერთიანი საქართველოს პირველი მეფის, ბაგრატ III-ის მიერ 1003 წელს აგებული ერთიანობის სიმბოლო.", "Built in 1003 by Bagrat III as the monumental emblem of a unified Georgian kingdom.", "david-builder"],
  ["nikortsminda", "west", "XI ს. (1014)", false, "ნიკორწმინდა", "Nikortsminda Cathedral", "რაჭა", "Racha", "ქვაზე კვეთილი თეოლოგიის შედევრი — მეორედ მოსვლისა და ფერისცვალების რელიეფები ფასადზე.", "Masterpiece of stone-carved theology featuring Transfiguration and Last Judgment reliefs.", "andrei-rublev"],
  ["katskhi", "west", "VI–X სს.", false, "კაცხის სვეტი", "Katskhi Pillar", "ჭიათურა · იმერეთი", "Chiatura, Imereti", "40-მეტრიანი ბუნებრივი კირქვის სვეტი უძველესი მესვეტეობისა და განმარტოებული ლოცვის ეკლესიით.", "40-meter natural limestone monolith crowned by a stylite hermitage chapel.", "john-climacus"],
  ["ubisa", "west", "IX / XIV ს.", false, "უბისის მონასტერი", "Ubisa Monastery", "იმერეთი", "Imereti", "გრიგოლ ხანძთელის დაარსებული მონასტერი და XIV ს. მხატვარ დამიანეს ბრწყინვალე ფრესკები.", "Founded by Grigol of Khandzta; renowned for 14th-century painter Damiane's luminous frescoes.", "andrei-rublev"],

  // === TAO-KLARJETI & SAMTSKHE (5) ===
  ["vardzia", "tao", "XII ს. (1185)", false, "ვარძია", "Vardzia Cave Monastery", "სამცხე-ჯავახეთი", "Samtskhe-Javakheti", "თამარ მეფის კლდეში ნაკვეთი 13-სართულიანი ქალაქ-მონასტერი და ღვთისმშობლის მიძინების ფრესკა.", "Queen Tamar's 13-story rock-cut monastic city with iconic 12th-century royal frescoes.", "david-builder"],
  ["sapara", "tao", "X–XIV სს.", false, "საფარის მონასტერი", "Sapara Monastery", "ახალციხე · სამცხე", "Akhaltsikhe, Samtskhe", "სამცხის ათაბაგთა (ჯაყელთა) სულიერი ცენტრი და წმ. საბას XIV საუკუნის მხატვრობა.", "Mountain monastery of the Jakeli princes featuring refined 14th-century frescoes.", "david-builder"],
  ["khandzta", "tao", "VIII ს. (782)", false, "ხანძთის მონასტერი", "Khandzta Monastery", "კლარჯეთი (ისტორიული ტაო-კლარჯეთი)", "Klarjeti (Historic Tao-Klarjeti)", "წმ. გრიგოლ ხანძთელის დაარსებული მთავარი ლავრა — ქართული ეროვნულ-კულტურული აღორძინების აკვანი.", "Principal lavra of St. Grigol of Khandzta—cradle of Georgia's 9th–10th c. cultural revival.", "giorgi-mtatsmindeli"],
  ["oshki", "tao", "X ს. (963)", false, "ოშკის ლავრა", "Oshki Monastery", "ტაო (ისტორიული ტაო-კლარჯეთი)", "Tao (Historic Tao-Klarjeti)", "სადაც 978 წელს შეიქმნა ათონის (ოშკის) ბიბლია — გრანდიოზული X საუკუნის სამლოცველო კომპლექსი.", "Monumental 10th-century cathedral and scriptorium where the 978 Oshki Bible was copied.", "giorgi-mtatsmindeli"],
  ["zarzma", "tao", "VIII / XIV ს.", false, "ზარზმის მონასტერი", "Zarzma Monastery", "ადიგენი · სამცხე", "Adigeni, Samtskhe", "წმ. სერაპიონ ზარზმელის დაარსებული მონასტერი — გრიგოლ ხანძთელის მოწაფეთა სკოლა.", "Founded by St. Serapion of Zarzma in the school of Grigol of Khandzta.", "giorgi-mtatsmindeli"],

  // === GEORGIAN DIASPORA SPIRITUAL CENTERS (5) ===
  ["iviron", "diaspora", "X ს. (980)", true, "ათონის ივერთა მონასტერი", "Iviron Monastery (Mount Athos)", "ათონის მთა · საბერძნეთი", "Mount Athos, Greece", "ექვთიმე და გიორგი მთაწმინდელების ევროპული აკადემია, სადაც 160-ზე მეტი თხზულება ითარგმნა.", "European academy of Ekvtime and Giorgi Mtatsmindeli, translating 160+ classical works.", "ekvtime-mtatsmindeli"],
  ["cross-monastery-site", "diaspora", "XI ს. (1038)", false, "იერუსალიმის ჯვრის მონასტერი", "Monastery of the Cross", "იერუსალიმი · წმინდა მიწა", "Jerusalem, Holy Land", "პროხორე შავთელის აგებული ქართული სავანე, სადაც შოთა რუსთაველის უნიკალური ფრესკაა შემონახული.", "Built by Prokhore Shavteli; preserves the famed historic fresco of Shota Rustaveli.", "giorgi-mtatsmindeli"],
  ["sinai-catherine", "diaspora", "VI–XI სს.", true, "სინას წმ. ეკატერინეს მონასტერი", "St. Catherine's (Mount Sinai)", "სინას ნახევარკუნძული · ეგვიპტე", "Sinai Peninsula, Egypt", "იოანე ზოსიმესა და ქართველი ბერების ბიბლიოთეკა — უძველესი ქართული პალიმფსესტების საცავი.", "Home of Ioane Zosime and one of the world's richest collections of Old Georgian manuscripts.", "ioane-zosime"],
  ["petritsoni-bachkovo", "diaspora", "XI ს. (1083)", false, "პეტრიწონის (ბაჩკოვოს) მონასტერი", "Petritsoni (Bachkovo) Monastery", "როდოპის მთები · ბულგარეთი", "Rhodope Mountains, Bulgaria", "გრიგოლ ბაკურიანისძის მიერ 1083 წელს დაარსებული ქართული სემინარია, სადაც იოანე პეტრიწი მოღვაწეობდა.", "Founded in 1083 by Grigol Bakurianisdze; seminary where philosopher Ioane Petritsi taught.", "petritsi"],
  ["black-mountain-site", "diaspora", "XI ს.", false, "შავი მთის ქართული სავანეები", "Black Mountain Monasteries", "ანტიოქიის შემოგარენი", "Near Antioch", "წმ. ეფრემ მცირისა და გიორგი მთაწმინდელის სამთარგმნელო სკოლა, სადაც ალავერდის ოთხთავი შეიქმნა.", "Cosmopolitan scriptoria where Ephrem Mtsire created Georgia's scholarly translation standard.", "ephrem-mtsire"],

  // === ADDITIONAL 25 SACRED MONUMENTS (EXPANDING TO 50 TOTAL) ===
  // Kartli, Mtskheta-Mtianeti & Shida Kartli (5)
  ["kintsvisi", "kartli", "XII–XIII სს.", false, "ყინწვისის მონასტერი", "Kintsvisi Monastery", "ქარელი · შიდა ქართლი", "Kareli, Shida Kartli", "მსოფლიო მნიშვნელობის XIII ს. ლაჟვარდისფერი „ყინწვისის მთავარანგელოზის“ ფრესკისა და თამარ მეფის პორტრეტის სავანე.", "Home to the world-renowned 13th-century lapis-blue Kintsvisi Archangel fresco and royal portraits.", "andrei-rublev"],
  ["samtavisi", "kartli", "XI ს. (1030)", false, "სამთავისის ტაძარი", "Samtavisi Cathedral", "კასპი · შიდა ქართლი", "Kaspi, Shida Kartli", "ხუროთმოძღვარ ილარიონ სამთავნელის 1030 წ. შედევრი — აღმოსავლეთ ფასადის დიდი ორნამენტული ჯვრის კანონი.", "1030 masterpiece by Hilarion Samtavneli establishing the classic Georgian ornamental cross facade.", "david-builder"],
  ["ateni-sioni", "kartli", "VII ს.", false, "ატენის სიონი", "Ateni Sioni", "გორი · ტანას ხეობა", "Gori, Tana Valley", "მცხეთის ჯვრის ტიპის VII ს. ტეტრაკონქი უნიკალური XI ს. ფრესკებითა და IX–XI სს. ისტორიული წარწერებით.", "7th-century Jvari-type tetraconch celebrated for 11th-century frescoes and historic wall inscriptions.", "st-nino"],
  ["tsromi", "kartli", "VII ს. (626)", false, "წრომის ტაძარი", "Tsromi Church", "ხაშური · შიდა ქართლი", "Khashuri, Shida Kartli", "ქართულ ხუროთმოძღვრებაში პირველი თავისუფლად მდგომ ბურჯებზე დაყრდნობილი ჯვარ-გუმბათოვანი ტაძარი.", "Pioneering 7th-century cross-in-square church resting its dome on four freestanding piers.", "st-nino"],
  ["bethania", "kartli", "XII–XIII სს.", false, "ბეთანიის მონასტერი", "Betania Monastery", "ვერეს ხეობა · თბილისის ახლოს", "Vere Valley, near Tbilisi", "გიორგი III-ის, თამარ მეფისა და ლაშა-გიორგის უნიკალური XIII საუკუნის ფრესკებით განთქმული მონასტერი.", "Secluded forest monastery preserving rare 13th-century royal frescoes of Queen Tamar.", "david-builder"],

  // Kakheti & East (5)
  ["ikalto", "kakheti", "VI / XII ს.", false, "იყალთოს მონასტერი და აკადემია", "Ikalto Monastery & Academy", "თელავი · კახეთი", "Telavi, Kakheti", "წმ. ზენონ იყალთოელის სავანე და არსენ იყალთოელის აკადემია — სადაც გადმოცემით შოთა რუსთაველი სწავლობდა.", "Founded by St. Zenon; home to Arsen Ikaltoeli's Academy where tradition holds Rustaveli studied.", "arsen-ikaltoeli"],
  ["gremi", "kakheti", "XVI ს. (1565)", false, "გრემის მთავარანგელოზთა ტაძარი", "Gremi Archangels Complex", "ყვარელი · კახეთი", "Kvareli, Kakheti", "კახეთის სამეფოს XVI საუკუნის დედაქალაქის ციტადელი და აგურის ხუროთმოძღვრების გამორჩეული ძეგლი.", "16th-century citadel church of the Kingdom of Kakheti rising above the Alazani plain.", "sulkhan-saba"],
  ["shuamta", "kakheti", "V–XVI სს.", false, "ძველი და ახალი შუამთა", "Old & New Shuamta", "თელავი · კახეთი", "Telavi, Kakheti", "V ს. ბაზილიკა, VII ს. ჯვრის ტიპის ტაძარი და XVI ს. დედოფალ თინათინის დაარსებული ახალი მონასტერი.", "Pair of monasteries spanning 5th-century basilica roots to 16th-century royal renaissance.", "st-nino"],
  ["ninotsminda-kakheti", "kakheti", "VI ს. (575)", false, "ნინოწმინდის ტაძარი", "Ninotsminda Cathedral", "საგარეჯო · კახეთი", "Sagarejo, Kakheti", "ქართული ტეტრაკონქის უადრესი ნიმუში, რომელიც წინ უსწრებს მცხეთის ჯვრის არქიტექტურულ ფორმას.", "Early 6th-century tetraconch architectural precursor to Mtskheta's Jvari Monastery.", "st-nino"],
  ["ananuri", "kakheti", "XVII ს.", false, "ანანურის ციხე-მონასტერი", "Ananuri Fortress & Church", "არაგვის ხეობა · დუშეთი", "Aragvi Valley, Dusheti", "არაგვის ერისთავთა რეზიდენცია და 1689 წ. ღვთისმშობლის მიძინების ტაძარი მდიდარი ვაზის ორნამენტებით.", "17th-century Aragvi fortress overlooking Zhinvali with intricate carved vine-and-cross facades.", "sulkhan-saba"],

  // West Georgia, Svaneti, Samegrelo & Racha (5)
  ["martvili", "west", "VII–X სს.", false, "მარტვილის (ჭყონდიდის) მონასტერი", "Martvili (Chkondidi) Monastery", "მარტვილი · სამეგრელო", "Martvili, Samegrelo", "წმ. გიორგი ჭყონდიდელის — დავით აღმაშენებლის აღმზრდელისა და მწიგნობართუხუცესის — საეპისკოპოსო კათედრა.", "Historic seat of Giorgi Chkondideli, mentor and chancellor of King David IV the Builder.", "david-builder"],
  ["ushguli-lamaria", "west", "IX–X სს.", true, "უშგულის ლამარია", "Ushguli Lamaria Church", "ზემო სვანეთი · 2,100 მ", "Upper Svaneti · 2,100 m", "შხარას ძირში აღმართული ღვთისმშობლის IX–X სს. ტაძარი, სადაც სვანური საგალობლები და ფრესკები საუკუნეებს გაუძლო.", "Alpine 9th-century church beneath Mount Shkhara preserving Svanetian frescoes and sacred chants.", "ekvtime-takaishvili"],
  ["motsameta", "west", "VIII / XI ს.", false, "მოწამეთას მონასტერი", "Motsameta Monastery", "წყალტუბო · იმერეთი", "Tskaltubo, Imereti", "წმინდა მოწამე ძმების — დავით და კონსტანტინე მხეიძეების (VIII ს.) სახელზე აგებული მონასტერი წყალწითელას კლდეზე.", "Cliffside sanctuary honoring 8th-century martyr brothers David and Constantine Mkheidze.", "david-builder"],
  ["shemokmedi", "west", "XV–XVI სს.", false, "შემოქმედის მონასტერი", "Shemokmedi Monastery", "ოზურგეთი · გურია", "Ozurgeti, Guria", "ქართული მრავალხმიანი გალობის („შემოქმედის სკოლა“) და გურული საეკლესიო ხელნაწერების უმდიდრესი კერა.", "Historic spiritual seat of the famed Shemokmedi school of Georgian polyphonic chant.", "ekvtime-takaishvili"],
  ["barakoni", "west", "XVIII ს. (1753)", false, "ბარაკონის ღვთისმშობლის ტაძარი", "Barakoni Church", "ამბროლაური · რაჭა", "Ambrolauri, Racha", "ხუროთმოძღვარ ავთანდილ შულავრელის 1753 წ. შედევრი — ძველი ქართული ჯვარ-გუმბათოვანი სკოლის ერთ-ერთი უკანასკნელი ბრწყინვალე ძეგლი.", "1753 Racha cathedral built by Avtandil Shulavreli, uniting classical stone carving with river-valley grace.", "sulkhan-saba"],

  // Tao-Klarjeti, Samtskhe-Javakheti & Adjara (5)
  ["ishkhani", "tao", "VII / XI ს.", false, "იშხნის საკათედრო ტაძარი", "Ishkhani Cathedral", "ტაო (ისტორიული ტაო-კლარჯეთი)", "Tao (Historic Tao-Klarjeti)", "საბა იშხნელის აღდგენილი და XI ს. გუმბათოვანი შედევრი — ტაო-კლარჯეთის საეპისკოპოსო ცენტრი.", "Grand episcopal cathedral restored by St. Saba of Ishkhani, crowned by a luminous 11th-century dome.", "giorgi-mtatsmindeli"],
  ["khakhuli", "tao", "X ს.", false, "ხახულის მონასტერი", "Khakhuli Monastery", "ტაო (ისტორიული ტაო-კლარჯეთი)", "Tao (Historic Tao-Klarjeti)", "დავით III კურაპალატის დაარსებული სავანე, საიდანაც მომდინარეობს მსოფლიო შედევრი — ხახულის ღვთისმშობლის კარედი ხატი.", "10th-century royal lavra that originally housed the celebrated enameled Khakhuli Triptych.", "david-builder"],
  ["opiza", "tao", "VIII ს.", false, "ოპიზის მონასტერი", "Opiza Monastery", "კლარჯეთი (ისტორიული ტაო-კლარჯეთი)", "Klarjeti (Historic Tao-Klarjeti)", "კლარჯეთის უძველესი მონასტერი და ბექა და ბეშქენ ოპიზართა ოქრომჭედლობის სკოლის აკვანი.", "Oldest monastery of Klarjeti and cradle of the famed Opizari goldsmithing tradition.", "giorgi-mtatsmindeli"],
  ["timotesubani", "tao", "XII–XIII სს.", false, "ტიმოთესუბნის მონასტერი", "Timotesubani Monastery", "ბორჯომი · სამცხე", "Borjomi, Samtskhe", "შალვა ახალციხელის ეპოქის XIII ს. ტაძარი სრულად შემონახული, საოცრად ნათელი თამარის ეპოქის ფრესკებით.", "13th-century brick domed church preserving one of the most complete fresco ensembles of Queen Tamar's era.", "andrei-rublev"],
  ["skhalta", "tao", "XIII ს.", false, "სხალთის მონასტერი", "Skhalta Monastery", "ზემო აჭარა", "Upper Adjara", "აჭარაში შემორჩენილი ერთადერთი შუა საუკუნეების დარბაზული ტაძარი ბრწყინვალე XIV ს. პალეოლოგოსური ფრესკებით.", "Only surviving medieval church in mountainous Adjara, adorned with 14th-century Palaeologan frescoes.", "ekvtime-takaishvili"],

  // Georgian Diaspora Centers Abroad (5)
  ["st-sabas-lavra", "diaspora", "VI–XI სს.", false, "წმ. საბას ლავრა (პალესტინა)", "Mar Saba Lavra (Judean Desert)", "იუდეის უდაბნო · პალესტინა", "Judean Desert, Palestine", "იოანე ზოსიმესა და ქართველ მამათა სავანე, სადაც უძველესი ქართული ლიტურგიკული იადგარები იწერებოდა.", "Desert lavra where Ioane Zosime and Georgian monks preserved ancient Jerusalem liturgical hymns.", "ioane-zosime"],
  ["bir-el-qutt", "diaspora", "V ს. (430)", false, "ბირ ელ-ყუტის ქართული მონასტერი", "Bir el-Qutt Georgian Monastery", "ბეთლემთან · წმინდა მიწა", "Near Bethlehem, Holy Land", "პეტრე იბერის დაარსებული მონასტერი — აქ აღმოჩნდა 430 წლის უძველესი ქართული ასომთავრული მოზაიკური წარწერები.", "Founded by Peter the Iberian; preserves the oldest known dated Georgian Asomtavruli mosaic inscriptions (c. 430 AD).", "peter-iberian"],
  ["gali-cyprus", "diaspora", "X–XII სს.", false, "ღალიის ქართული მონასტერი (კვიპროსი)", "Ghalia Georgian Monastery (Cyprus)", "პაფოსის მხარე · კვიპროსი", "Paphos Region, Cyprus", "დავით აღმაშენებლისა და თამარ მეფის მფარველობაში მყოფი ქართული სამონასტრო და მწიგნობრული კერა კვიპროსზე.", "Medieval Georgian royal monastery on Cyprus patronized by King David IV and Queen Tamar.", "david-builder"],
  ["chariton-pala-lavra", "diaspora", "IX–XI სს.", false, "ხარიტონის პალავრა (იუდეა)", "Pala Lavra of St. Chariton", "იუდეის უდაბნო · წმინდა მიწა", "Judean Desert, Holy Land", "იოანე ზოსიმეს მიერ გადაწერილი უნიკალური ქართული ხელნაწერებისა და კალენდრების ერთ-ერთი მთავარი ცენტრი.", "Important Judean Desert scriptorium where Georgian scribes copied manuscripts later brought to Mount Sinai.", "ioane-zosime"],
  ["st-nino-paris", "diaspora", "XX ს. (1929)", false, "პარიზის წმ. ნინოს ქართული ეკლესია", "St. Nino Georgian Church (Paris)", "პარიზი · საფრანგეთი", "Paris, France", "წმინდა მღვდელმოწამე გრიგოლ ფერაძის მიერ 1929 წელს დაარსებული ემიგრანტული ქართული სულიერი და სამეცნიერო კერა.", "Founded in 1929 by St. Grigol Peradze as the spiritual and scholarly beacon of the Georgian diaspora in Europe.", "grigol-peradze"],
];

export const GEORGIA_25_SACRED_SITES: GeorgiaSacredSite[] = RAW_SACRED_25.map(
  ([id, zone, century, unesco, nameKa, nameEn, regionKa, regionEn, summaryKa, summaryEn, nodeId]) => ({
    id,
    zone,
    century,
    unesco,
    nameKa,
    nameEn,
    regionKa,
    regionEn,
    summaryKa,
    summaryEn,
    nodeId,
  })
);

export const GEORGIA_50_SACRED_SITES: GeorgiaSacredSite[] = GEORGIA_25_SACRED_SITES;
