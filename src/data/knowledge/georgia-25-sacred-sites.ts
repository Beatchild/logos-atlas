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
