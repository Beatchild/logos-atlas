export interface GeorgianArchitectureStage {
  id: string;
  stageNum: string;
  year: string;
  typeKa: string;
  typeEn: string;
  monumentKa: string;
  monumentEn: string;
  locationKa: string;
  locationEn: string;
  innovationKa: string;
  innovationEn: string;
  symbolismKa: string;
  symbolismEn: string;
  image?: string;
  nodeId: string;
}

export const GEORGIAN_ARCHITECTURE_EVOLUTION: GeorgianArchitectureStage[] = [
  {
    id: "arch-bolnisi",
    stageNum: "01",
    year: "478–493 AD",
    typeKa: "სამნავიანი ბაზილიკა",
    typeEn: "Three-Nave Basilica",
    monumentKa: "ბოლნისის სიონი",
    monumentEn: "Bolnisi Sioni",
    locationKa: "ქვემო ქართლი",
    locationEn: "Kvemo Kartli",
    innovationKa:
      "მასიური თლილი ტუფის სამნავიანი ბაზილიკა, რომელმაც შემოინახა უძველესი ქართული ასომთავრული სამშენებლო წარწერები და „ბოლნური ჯვრის“ სიმბოლო.",
    innovationEn:
      "Monumental carved tuff three-nave basilica bearing the oldest surviving Asomtavruli building inscriptions and the iconic Bolnisi Cross.",
    symbolismKa: "გრძივი სივრცე, რომელიც მომლოცველს აღმოსავლეთის საკურთხევლისკენ — ამომავალი სინათლისკენ მიუძღვის.",
    symbolismEn: "A longitudinal vessel guiding the pilgrim eastward toward the rising light of the altar.",
    image: "/plates/bolnisi-sioni.jpg",
    nodeId: "st-nino",
  },
  {
    id: "arch-jvari",
    stageNum: "02",
    year: "586–605 AD",
    typeKa: "ტეტრაკონქი · ჯვარ-გუმბათოვანი",
    typeEn: "Tetraconch Cross-Domed",
    monumentKa: "მცხეთის ჯვრის მონასტერი",
    monumentEn: "Jvari Monastery",
    locationKa: "მცხეთა",
    locationEn: "Mtskheta",
    innovationKa:
      "ქართული ხუროთმოძღვრების რევოლუცია: ცენტრალური გუმბათი და ოთხი აფსიდა ბუნებრივად ერწყმის კლდის სილუეტს მტკვრისა და არაგვის შესართავთან.",
    innovationEn:
      "Architectural breakthrough uniting a central dome and four apses organically with the cliff overlooking the Mtkvari and Aragvi rivers.",
    symbolismKa: "ჯვრისა და კოსმოსური გუმბათის სრულყოფილი გეომეტრიული ჰარმონია.",
    symbolismEn: "Perfect geometric harmony between the earthly cross and the dome of heaven.",
    image: "/plates/svetitskhoveli.jpg",
    nodeId: "st-nino",
  },
  {
    id: "arch-tsromi",
    stageNum: "03",
    year: "626–634 AD",
    typeKa: "თავისუფალ ბურჯებზე დაყრდნობილი გუმბათი",
    typeEn: "Freestanding-Pier Cross-in-Square",
    monumentKa: "წრომის ტაძარი",
    monumentEn: "Tsromi Church",
    locationKa: "შიდა ქართლი",
    locationEn: "Shida Kartli",
    innovationKa:
      "პირველად ქართულ არქიტექტურაში გუმბათი კედლებზე კი არა, ოთხ თავისუფლად მდგომ ბურჯზე დაეყრდნო — რითაც ინტერიერი გაიხსნა და სინათლით აივსო.",
    innovationEn:
      "First Georgian church to rest its dome on four freestanding piers rather than walls, flooding the interior with airy light.",
    symbolismKa: "სიმსუბუქისა და შინაგანი თავისუფლების არქიტექტურული დაბადება.",
    symbolismEn: "The birth of spacious interior light and structural grace.",
    nodeId: "st-nino",
  },
  {
    id: "arch-oshki",
    stageNum: "04",
    year: "963–973 AD",
    typeKa: "ტაო-კლარჯეთის მონუმენტური სკოლა",
    typeEn: "Tao-Klarjeti Monumental School",
    monumentKa: "ოშკის ლავრა",
    monumentEn: "Oshki Cathedral",
    locationKa: "ისტორიული ტაო",
    locationEn: "Historic Tao",
    innovationKa:
      "მაღალი პროპორციები, დეკორატიული თაღედი, ფერადი ქვების მონაცვლეობა და ქვაზე კვეთილი სკულპტურული რელიეფები.",
    innovationEn:
      "Soaring proportions, blind exterior arcading, polychrome masonry, and rich sculptural stone reliefs.",
    symbolismKa: "არქიტექტურა და ქართული მწიგნობრობა (978 წ. ოშკის ბიბლია) ერთ სულიერ სივრცეში.",
    symbolismEn: "Architecture and manuscript scholarship (978 Oshki Bible) united in one lavra.",
    nodeId: "giorgi-mtatsmindeli",
  },
  {
    id: "arch-bagrati",
    stageNum: "05",
    year: "1003 AD",
    typeKa: "საკათედრო ტრიკონქი",
    typeEn: "Grand Royal Cathedral",
    monumentKa: "ბაგრატის ტაძარი",
    monumentEn: "Bagrati Cathedral",
    locationKa: "ქუთაისი · იმერეთი",
    locationEn: "Kutaisi · Imereti",
    innovationKa:
      "ერთიანი საქართველოს პირველი მეფის, ბაგრატ III-ის მიერ აგებული გრანდიოზული საკათედრო ტაძარი — ქართული ოქროს ხანის გახსნა.",
    innovationEn:
      "Monumental royal cathedral commissioned by Bagrat III, inaugurating Georgia's unified Golden Age.",
    symbolismKa: "ქვეყნის კულტურული და სულიერი ერთიანობის ქვის მანიფესტი.",
    symbolismEn: "Stone manifesto of Georgia's cultural and spiritual unity.",
    nodeId: "david-builder",
  },
  {
    id: "arch-svetitskhoveli",
    stageNum: "06",
    year: "1010–1029 AD",
    typeKa: "კლასიკური ქართული საკათედრო კანონი",
    typeEn: "Classical Georgian Cathedral Canon",
    monumentKa: "სვეტიცხოველი",
    monumentEn: "Svetitskhoveli Cathedral",
    locationKa: "მცხეთა",
    locationEn: "Mtskheta",
    innovationKa:
      "ხუროთმოძღვარ არსუკისძის მიერ შექმნილი სრულყოფილი პროპორციები, დეკორატიული თაღების რიტმი და ფასადის ქვაზე კვეთილი სიმბოლიკა.",
    innovationEn:
      "Master Arsukisdze's supreme synthesis of vertical majesty, rhythmic facade arcades, and carved theological reliefs.",
    symbolismKa: "საქართველოს სულიერი გული და უფლის კვართის საუკუნოვანი სავანე.",
    symbolismEn: "Spiritual axis of Georgia housing the sacred Tunic of Christ.",
    image: "/plates/svetitskhoveli.jpg",
    nodeId: "st-nino",
  },
  {
    id: "arch-alaverdi-samtavisi",
    stageNum: "07",
    year: "1020–1030 AD",
    typeKa: "ცად ატყორცნილი ფასადის ჯვარი",
    typeEn: "Soaring Verticality & Facade Cross",
    monumentKa: "ალავერდი და სამთავისი",
    monumentEn: "Alaverdi & Samtavisi",
    locationKa: "კახეთი და შიდა ქართლი",
    locationEn: "Kakheti & Shida Kartli",
    innovationKa:
      "ალავერდის 50-მეტრიანი ვერტიკალი და სამთავისის აღმოსავლეთ ფასადის დიდი ორნამენტული ჯვარი — ქართული კლასიკური ტაძრის საბოლოო ფორმულა.",
    innovationEn:
      "Alaverdi's 50-meter vertical ascent and Samtavisi's iconic carved eastern facade cross set the classic canon for centuries.",
    symbolismKa: "დედამიწიდან ზეცისკენ აღმართული ლოცვა ქვაში.",
    symbolismEn: "A prayer in carved stone rising effortlessly toward heaven.",
    image: "/plates/alaverdi-monastery.jpg",
    nodeId: "ephrem-mtsire",
  },
  {
    id: "arch-gelati",
    stageNum: "08",
    year: "1106–1130 AD",
    typeKa: "მონასტერი-უნივერსიტეტი (ოქროს ხანა)",
    typeEn: "Monastery-Academy Ensemble",
    monumentKa: "გელათის მონასტერი და აკადემია",
    monumentEn: "Gelati Monastery & Academy",
    locationKa: "ქუთაისი · იმერეთი",
    locationEn: "Kutaisi · Imereti",
    innovationKa:
      "ტაძარი, აკადემიის სალექციო დარბაზი, კარიბჭე და ქვის მოზაიკა ერთ მთლიან ანსამბლში — დავით აღმაშენებლის „სხვა ათენი“.",
    innovationEn:
      "Cathedral, university lecture hall, golden apse mosaic, and royal gate unified into David IV's 'Second Athens.'",
    symbolismKa: "რწმენის, ფილოსოფიისა და მეცნიერების არქიტექტურული ერთობა.",
    symbolismEn: "Architectural unity of worship, philosophy, and science.",
    image: "/plates/gelati-monastery.jpg",
    nodeId: "david-builder",
  },
];
