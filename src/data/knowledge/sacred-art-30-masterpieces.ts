export type MasterpieceDiscipline = "art" | "architecture" | "music";

export interface SacredMasterpiece {
  id: string;
  discipline: MasterpieceDiscipline;
  year: string;
  creatorKa: string;
  creatorEn: string;
  titleKa: string;
  titleEn: string;
  placeKa: string;
  placeEn: string;
  meaningKa: string;
  meaningEn: string;
  nodeId: string;
}

type RawMasterpiece = [
  string,
  MasterpieceDiscipline,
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

const RAW_MASTERPIECES_30: RawMasterpiece[] = [
  // === ART & ICONOGRAPHY (10) ===
  ["sinai-pantocrator", "art", "VI ს.", "უცნობი ოსტატი", "Unknown Master", "სინას ქრისტე პანტოკრატორი", "Christ Pantocrator of Sinai", "სინას მთა", "Mount Sinai", "ასიმეტრიული ორი თვალი — ერთში ღვთაებრივი სიდიადე, მეორეში ადამიანური თანაგრძნობა (ქალკედონის ქრისტოლოგია ფერებში).", "Asymmetrical eyes uniting divine majesty and human tenderness—Chalcedonian theology in encaustic wax.", "chalcedon-451"],
  ["khakhuli-triptych", "art", "X–XII სს.", "ქართველი ოქრომჭედლები", "Georgian Goldsmiths", "ხახულის კარედის ხატი", "Khakhuli Triptych", "ხახული · გელათი · თბილისი", "Khakhuli / Gelati", "მსოფლიოში უდიდესი ტიხრული მინანქრის ძეგლი, შექმნილი დავით აღმაშენებლისა და დემეტრე I-ის ეპოქაში.", "The world's largest cloisonné enamel icon triptych, crowned in the Golden Age of David IV.", "david-builder"],
  ["gelati-mosaic", "art", "XII ს.", "გელათის ოსტატები", "Gelati Masters", "გელათის ღვთისმშობლის მოზაიკა", "Gelati Apse Mosaic", "გელათი · ქუთაისი", "Gelati, Kutaisi", "ოქროსფერ ფონზე აგებული მონუმენტური მოზაიკა — სინათლის მეტაფიზიკა ქართულ კედლის მხატვრობაში.", "Luminous golden apse mosaic uniting Byzantine splendor with Georgian monumental clarity.", "david-builder"],
  ["kintsvisi-angel", "art", "XIII ს.", "უცნობი ქართველი მხატვარი", "Unknown Georgian Master", "ყინწვისის ანგელოზი", "Angel of Kintsvisi", "ყინწვისი · ქართლი", "Kintsvisi, Kartli", "ლაჟვარდოვან ფონზე გამოსახული აღდგომის მახარობელი ანგელოზი — ქართული ოქროს ხანის ფრესკის სიმბოლო.", "Radiant lapis-lazuli fresco of the Resurrection angel—emblem of Georgia's Golden Age.", "david-builder"],
  ["ateni-sioni", "art", "XI ს.", "ქართული ფრესკის სკოლა", "Georgian Fresco School", "ატენის სიონის ფრესკები", "Ateni Sioni Frescoes", "გორი · ქართლი", "Ateni, Kartli", "წმინდა წერილის სცენებისა და წინასწარმეტყველთა დრამატული პორტრეტების ერთიანი XI საუკუნის ანსამბლი.", "Dramatic 11th-century cycle of prophets and Gospel narratives painted inside a 7th-century dome.", "giorgi-mtatsmindeli"],
  ["ubisa-supper", "art", "XIV ს.", "მხატვარი დამიანე", "Master Damiane", "უბისის „საიდუმლო სერობა“", "Last Supper of Ubisa", "უბისა · იმერეთი", "Ubisa, Imereti", "ქართული პალეოლოგოსური მხატვრობის უნიკალური ექსპრესიულობა და თბილი ადამიანური ფსიქოლოგიზმი.", "Master Damiane's deeply human, expressive 14th-century fresco cycle in Imereti.", "andrei-rublev"],
  ["rublev-trinity", "art", "1425 წ.", "წმ. ანდრია რუბლიოვი", "St. Andrei Rublev", "წმინდა სამება (აბრაამის სტუმართმოყვარეობა)", "Holy Trinity Icon", "ტროიცე-სერგიევის ლავრა", "Sergiyev Posad", "სამი ანგელოზის მდუმარე წრე, რომელიც წინა მხრიდან მაყურებლისკენ იხსნება — სიყვარულის სრულყოფილი გეომეტრია.", "Silent circle of three angels opening toward the viewer—the supreme icon of Trinitarian love.", "andrei-rublev"],
  ["giotto-scrovegni", "art", "1305 წ.", "ჯოტო დი ბონდონე", "Giotto di Bondone", "სკროვენის კაპელის ფრესკები", "Scrovegni Chapel Frescoes", "პადუა · იტალია", "Padua, Italy", "დასავლურ ფერწერაში ადამიანური ემოციის, სივრცისა და სახარებისეული დრამის დაბადება.", "Awakens three-dimensional space and human emotion in Western Gospel narrative painting.", "dante"],
  ["michelangelo-pieta", "art", "1499 წ.", "მიქელანჯელო", "Michelangelo", "პიეტა", "Pietà", "რომი · წმ. პეტრეს ბაზილიკა", "Rome, St. Peter's", "მარმარილოში გამოკვეთილი დედობრივი ტკივილი და მშვიდი თანაგრძნობა, რომელიც დროს აჩერებს.", "Carved marble stillness transforming unbearable grief into luminous compassion.", "dante"],
  ["rembrandt-prodigal", "art", "1669 წ.", "რემბრანდტი", "Rembrandt van Rijn", "უძღები შვილის დაბრუნება", "Return of the Prodigal Son", "ამსტერდამი / პეტერბურგი", "Amsterdam", "მამის ორი განსხვავებული ხელი (ძლიერი და ნაზი) შვილის მხრებზე — პატიების უდიდესი ფერწერული სიმბოლო.", "The father's two hands—one strong, one tender—resting on his son in unconditional forgiveness.", "luke"],

  // === ARCHITECTURE (10) ===
  ["hagia-sophia", "architecture", "537 წ.", "ანთემიოსი და ისიდორე", "Anthemius & Isidore", "აია სოფია (წმინდა სიბრძნე)", "Hagia Sophia", "კონსტანტინოპოლი", "Constantinople", "40 ფანჯარაზე „ჩამოკიდებული“ 55-მეტრიანი გუმბათი — სინათლის არქიტექტურული რევოლუცია.", "55-meter dome floating on a ring of 40 windows—an architectural revolution of light.", "chalcedon-451"],
  ["jvari-arch", "architecture", "586–604 წწ.", "სტეფანოზ I-ის ოსტატი", "Master of Stephanos I", "მცხეთის ჯვრის ტაძარი", "Jvari Monastery", "მცხეთა · საქართველო", "Mtskheta, Georgia", "ტეტრაკონქის სრულყოფილი პროპორცია, რომელიც ბუნებრივ კლდესთან ერთ მთლიან ქანდაკებად იქცევა.", "Perfected tetraconch proportions rising organically out of the rocky cliff above Mtskheta.", "st-nino"],
  ["oshki-arch", "architecture", "963–973 წწ.", "გრიგოლ ოშკელი", "Grigol of Oshki", "ოშკის დიდი ტაძარი", "Oshki Cathedral", "ტაო-კლარჯეთი", "Tao-Klarjeti", "ტრიკონქის გრანდიოზული X საუკუნის ტაძარი, სადაც 978 წელს ათონის ბიბლია გადაიწერა.", "Grand 10th-century triconch cathedral and monastic academy where the Oshki Bible was written.", "giorgi-mtatsmindeli"],
  ["svetitskhoveli-arch", "architecture", "1010–1029 წწ.", "კონსტანტინე არსუკისძე", "Konstantine Arsukisdze", "სვეტიცხოვლის საკათედრო ტაძარი", "Svetitskhoveli Cathedral", "მცხეთა · საქართველო", "Mtskheta, Georgia", "ქართული საეკლესიო ხუროთმოძღვრების გვირგვინი — ჩრდილოეთ ფასადზე გამოკვეთილი ოსტატის ხელით.", "Crowning jewel of Georgian cathedral architecture, signed by master Arsukisdze's sculpted hand.", "giorgi-mtatsmindeli"],
  ["nikortsminda-arch", "architecture", "1014 წ.", "ბაგრატ III-ის ხუროთმოძღვრები", "Architects of Bagrat III", "ნიკორწმინდის ტაძარი", "Nikortsminda Cathedral", "რაჭა · საქართველო", "Racha, Georgia", "ექვსაფსიდიანი გეგმა და ქვის მაქმანებით მოქარგული ფასადი — ქართული რელიეფური პლასტიკის პიკი.", "Hexaconch plan wrapped in intricate stone lacework—summit of Georgian relief sculpture.", "david-builder"],
  ["gelati-arch", "architecture", "1106–1130 წწ.", "დავით აღმაშენებელი", "King David IV", "გელათის ანსამბლი", "Gelati Architectural Ensemble", "ქუთაისი · საქართველო", "Kutaisi, Georgia", "ტაძრისა და უნივერსიტეტის (აკადემიის) ერთიანი არქიტექტურული სივრცე რწმენისა და მეცნიერების კავშირზე.", "Unified ensemble of cathedral and academy embodying the alliance of faith and reason.", "david-builder"],
  ["vardzia-arch", "architecture", "1185 წ.", "გიორგი III და თამარ მეფე", "George III & Queen Tamar", "ვარძიის კლდის ქალაქი", "Vardzia Cave Complex", "სამცხე · საქართველო", "Samtskhe, Georgia", "კლდეში ნაკვეთი 600-ზე მეტი სენაკი, ბიბლიოთეკა და ტაძარი — საინჟინრო და სულიერი სასწაული.", "Over 600 rock-hewn chambers, library, and church carved into Erusheti cliff.", "david-builder"],
  ["chartres-arch", "architecture", "1194–1220 წწ.", "გოთიკის ოსტატები", "Gothic Masters", "შარტრის კათედრალი", "Chartres Cathedral", "შარტრი · საფრანგეთი", "Chartres, France", "ცისფერი ვიტრაჟები და 13-მეტრიანი ქვის ლაბირინთი იატაკზე — „ქვაში გადათარგმნილი სქოლასტიკა“.", "Luminous blue stained glass and stone pilgrimage labyrinth—scholastic theology in stone.", "aquinas"],
  ["duomo-florence", "architecture", "1436 წ.", "ფილიპო ბრუნელესკი", "Filippo Brunelleschi", "სანტა მარია დელ ფიორეს გუმბათი", "Florence Cathedral Dome", "ფლორენცია · იტალია", "Florence, Italy", "მათემატიკური გენიით აგებული ორმაგი გუმბათი — რენესანსული ინჟინერიისა და მშვენიერების სიმბოლო.", "Double-shelled mathematical dome inaugurating Renaissance architecture.", "nicolas-cusa"],
  ["sagrada-familia", "architecture", "1882–2026 წწ.", "ანტონი გაუდი", "Antoni Gaudí", "საგრადა ფამილია", "Sagrada Família", "ბარსელონა · ესპანეთი", "Barcelona, Spain", "ტყის ხეებივით აღმართული სვეტები და ფერადი სინათლის ტყე — ბუნება როგორც ღვთის ტაძარი.", "Branching stone columns and kaleidoscopic forest of light—nature as living temple.", "kepler"],

  // === SACRED MUSIC & CINEMA (10) ===
  ["shen-khar-venakhi-music", "music", "XII ს.", "მეფე დემეტრე I (დამიანე)", "King Demetre I", "შენ ხარ ვენახი (3-ხმიანი გალობა)", "Shen Khar Venakhi (Polyphony)", "საქართველო", "Georgia", "ქართული სამხმიანი პოლიფონიის სიმბოლო — თანახმოვანი აკორდების მარადიული სიმშვიდე.", "Signature jewel of Georgian three-voice sacred polyphony and harmonic serenity.", "david-builder"],
  ["hildegard-chants", "music", "XII ს.", "წმ. ჰილდეგარდ ბინგენელი", "St. Hildegard of Bingen", "Ordo Virtutum (სათნოებათა წესი)", "Ordo Virtutum", "გერმანია", "Germany", "შუა საუკუნეების პირველი მუსიკალური დრამა სულისა და სათნოებების დიალოგზე.", "Earliest surviving medieval musical morality drama celebrating cosmic vitality (viriditas).", "dante"],
  ["palestrina-mass", "music", "1562 წ.", "ჯოვანი და პალესტრინა", "Giovanni da Palestrina", "მისა პაპა მარჩელი", "Missa Papae Marcelli", "რომი · იტალია", "Rome, Italy", "ექვსხმიანი პოლიფონია, რომელმაც სიტყვის სიცხადე და მუსიკალური სიმშვიდე ერთმანეთს შეარიგა.", "Six-voice polyphony balancing crystal-clear sacred text with heavenly counterpoint.", "bach"],
  ["bach-matthew", "music", "1727 წ.", "იოჰან სებასტიან ბახი", "Johann Sebastian Bach", "მათეს ვნებანი (BWV 244)", "St. Matthew Passion", "ლაიფციგი · გერმანია", "Leipzig, Germany", "ორმაგი გუნდი და ორკესტრი, რომელიც სახარების თხრობას ადამიანური სინდისის დრამად აქცევს.", "Double choir and orchestra turning Matthew's Passion into a mirror of human conscience.", "bach"],
  ["handel-messiah", "music", "1741 წ.", "გეორგ ფრიდრიხ ჰენდელი", "George Frideric Handel", "მესია (ალილუია)", "Messiah Oratorio", "დუბლინი · ლონდონი", "Dublin / London", "24 დღეში შექმნილი ბიბლიური ორატორია ესაია წინასწარმეტყველიდან გამოცხადებამდე.", "Composed in 24 days, weaving Isaiah, Psalms, and Revelation into soaring choral triumph.", "bach"],
  ["mozart-requiem", "music", "1791 წ.", "ვოლფგანგ ამადეუს მოცარტი", "Wolfgang Amadeus Mozart", "რეკვიემი (Lacrimosa)", "Requiem in D minor", "ვენა · ავსტრია", "Vienna, Austria", "მოცარტის უკანასკნელი ქმნილება — ადამიანური სევდისა და მარადიული სინათლის მოლოდინის შეხვედრა.", "Mozart's final work confronting mortality with aching tenderness and luminous hope.", "bach"],
  ["gelati-trisagion", "music", "XIX–XX სს.", "წმ. ექვთიმე კერესელიძე", "St. Ekvtime Kereselidze", "ქართული გალობის 5,500 ნოტირებული ჰიმნი", "5,500 Preserved Georgian Chants", "გელათი · მცხეთა", "Gelati / Mtskheta", "ექვთიმე კერესელიძემ და ფილიმონ ქორიძემ გაქრობას გადაარჩინეს ათასწლოვანი ქართული პოლიფონია.", "St. Ekvtime Kereselidze hand-transcribed over 5,500 ancient Georgian chants, saving them from extinction.", "ekvtime-takaishvili"],
  ["tarkovsky-rublev", "music", "1966 წ.", "ანდრეი ტარკოვსკი", "Andrei Tarkovsky", "ანდრია რუბლიოვი (კინოპოემა)", "Andrei Rublev (Film)", "მოსკოვი", "Moscow", "შავ-თეთრი დრამა, რომელიც ფინალში რუბლიოვის ფერადი ხატებით სრულდება — ხელოვნება როგორც სასწაული.", "Black-and-white meditation on artistic silence culminating in radiant color icons.", "tarkovsky"],
  ["part-spiegel", "music", "1978 წ.", "არვო პერტი", "Arvo Pärt", "Spiegel im Spiegel (სარკე სარკეში)", "Spiegel im Spiegel", "ტალინი · ესტონეთი", "Tallinn, Estonia", "ტინტინაბულის სიჩუმე და ორი საკრავის მედიტაცია, შთაგონებული წმინდა მამების ისიქაზმით.", "Minimalist tintinnabuli meditation inspired by hesychast stillness and early chant.", "arvo-part"],
  ["kancheli-styx", "music", "1999 წ.", "გია ყანჩელი", "Giya Kancheli", "სტიქსი (ალტისა და გუნდისთვის)", "Styx (for Viola & Choir)", "თბილისი · ანტვერპენი", "Tbilisi / Antwerp", "სიჩუმესა და ქართულ საეკლესიო ჰარმონიას შორის დაკიდებული XX საუკუნის სულიერი რეკვიემი.", "Haunting 20th-century spiritual bridge between silence, memory, and Georgian sacred harmony.", "arvo-part"],
];

export const SACRED_ART_30_MASTERPIECES: SacredMasterpiece[] = RAW_MASTERPIECES_30.map(
  ([id, discipline, year, creatorKa, creatorEn, titleKa, titleEn, placeKa, placeEn, meaningKa, meaningEn, nodeId]) => ({
    id,
    discipline,
    year,
    creatorKa,
    creatorEn,
    titleKa,
    titleEn,
    placeKa,
    placeEn,
    meaningKa,
    meaningEn,
    nodeId,
  })
);
