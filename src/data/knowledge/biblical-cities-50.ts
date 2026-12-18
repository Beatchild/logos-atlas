export type BiblicalCityRegion = "holy-land" | "egypt-mesopotamia" | "mediterranean" | "georgian-bridge";

export interface BiblicalCityEntry {
  id: string;
  region: BiblicalCityRegion;
  era: string;
  nameKa: string;
  nameEn: string;
  summaryKa: string;
  summaryEn: string;
  archaeologyKa: string;
  archaeologyEn: string;
  keyRef: string;
  nodeId: string;
}

type CompactCity = [
  string,
  BiblicalCityRegion,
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

const RAW_CITIES_50: CompactCity[] = [
  // 1–20: Holy Land (Judea & Galilee)
  ["jerusalem", "holy-land", "ძვ.წ. 1000 – XXI ს.", "იერუსალიმი", "Jerusalem", "მეფე დავითის დედაქალაქი, სოლომონის ტაძარი, ჯვარცმა, აღდგომა და სულთმოფენობა — მსოფლიო რელიგიების სულიერი გული.", "Capital of David, Temple of Solomon, Crucifixion, Resurrection, and Pentecost.", "დასავლეთის კედელი, მაცხოვრის აღდგომის ტაძარი და სილოამის აუზი.", "Western Wall, Church of the Holy Sepulchre, and Pool of Siloam.", "PSA.121", "ps-110"],
  ["bethlehem", "holy-land", "ძვ.წ. XI ს. – I ს.", "ბეთლემი", "Bethlehem", "„პურის სახლი“ — რუთისა და მეფე დავითის სამშობლო და იესო ქრისტეს შობის ადგილი.", "‘House of Bread’—homeland of Ruth and King David and birthplace of Jesus Christ.", "შობის ბაზილიკა (IV ს., წმ. ელენე დედოფალი) — მსოფლიოში ერთ-ერთი უძველესი მოქმედი ტაძარი.", "Church of the Nativity (4th c.), one of the oldest continuously used churches.", "LUK.2", "luke"],
  ["nazareth", "holy-land", "I ს.", "ნაზარეთი", "Nazareth", "გალილეის პატარა ქალაქი, სადაც გაიმართა ხარება და სადაც იესომ გაატარა ყრმობა და ახალგაზრდობა.", "Quiet Galilean village of the Annunciation and Jesus’ hidden years of youth.", "პირველი საუკუნის სახლისა და სინაგოგის არქეოლოგიური ნაშთები.", "1st-century domestic remains and Basilica of the Annunciation.", "LUK.4", "luke"],
  ["capernaum", "holy-land", "I ს.", "კაპერნაუმი", "Capernaum", "გალილეის ზღვის ნაპირზე მდებარე მეთევზეთა ქალაქი — იესოს მსახურების მთავარი ბაზა და პეტრეს სახლი.", "Lakeside fishing town serving as Jesus’ ministry headquarters and Peter’s home.", "თეთრი სინაგოგა და წმ. პეტრეს სახლის რვაკუთხა ბიზანტიური ტაძარი.", "Limestone synagogue and octagonal Byzantine church over Peter’s house.", "MRK.2", "mark"],
  ["jericho", "holy-land", "ძვ.წ. 9000 – I ს.", "იერიქონი", "Jericho", "მსოფლიოს ერთ-ერთი უძველესი ქალაქი იორდანეს ველზე — იესო ნავეს ძის შესვლა და ზაქეს შეხვედრა ქრისტესთან.", "Among the oldest inhabited cities on earth; site of Joshua’s entry and Zacchaeus’s welcome.", "თელ ეს-სულთანის ნაქალაქარი და გამოცდის მთის მონასტერი.", "Tell es-Sultan ruins and Mount of Temptation monastery.", "LUK.19", "luke"],
  ["hebron", "holy-land", "ძვ.წ. XIX ს.", "ქებრონი და მამრე", "Hebron & Mamre", "აბრაამის სტუმართმოყვარეობის ადგილი (მამრეს მუხა) და პატრიარქთა განსასვენებელი (მაქფელა).", "Site of Abraham’s Oak of Mamre and the Cave of the Patriarchs.", "ჰეროდეს ეპოქის მონუმენტური ქვის გალავანი.", "Monumental Herodian stonework enclosing Machpelah.", "GEN.18", "gen-1"],
  ["shiloh", "holy-land", "ძვ.წ. XII–XI სს.", "შალომი (სილოამი / შილო)", "Shiloh", "ადგილი, სადაც 300 წელი იდგა აღთქმის კიდობანი და სადაც ანამ ილოცა სამუელისთვის.", "Sanctuary of the Ark for three centuries and site of Hannah’s silent prayer.", "რკინის ხანის საკულტო ტერასები და ადრექრისტიანული მოზაიკები.", "Iron Age sanctuary terraces and Byzantine basilica mosaics.", "1SA.2", "ps-110"],
  ["bethel", "holy-land", "ძვ.წ. XVIII ს.", "ბეთელი", "Bethel", "„ღვთის სახლი“ — იაკობის კიბის ხილვის ადგილი, სადაც ცა და მიწა შეერთდა.", "‘House of God’—where Jacob dreamed of angels ascending a ladder to heaven.", "ბრინჯაოსა და რკინის ხანის სამოსახლო იერუსალიმის ჩრდილოეთით.", "Bronze and Iron Age settlement north of Jerusalem.", "GEN.28", "gen-1"],
  ["samaria", "holy-land", "ძვ.წ. IX ს. – I ს.", "სამარია და სიქარი", "Samaria & Sychar", "იაკობის ჭა, სადაც იესომ სამარიელ ქალს „ცოცხალი წყლის“ საიდუმლო გაუმხილა.", "Site of Jacob’s Well where Jesus revealed ‘living water’ to the Samaritan woman.", "იაკობის ჭა დღემდე მოქმედია ნაბლუსის მახლობლად.", "Jacob’s Well remains accessible near modern Nablus.", "JHN.4", "john-1"],
  ["mount-carmel", "holy-land", "ძვ.წ. IX ს.", "ქარმელის მთა", "Mount Carmel", "ილია წინასწარმეტყველის შეხვედრა ბაალის ქურუმებთან და წვიმის ლოცვა.", "Coastal ridge where Elijah challenged Baal’s prophets and prayed for rain.", "მუჰრაქას მონასტერი და ქარმელის მღვიმეები.", "Muhraka monastery overlooking the Jezreel Valley.", "1KI.19", "exodus"],
  ["mount-tabor", "holy-land", "I ს.", "თაბორის მთა", "Mount Tabor", "გალილეის მარტოხელა მწვერვალი — უფლის ფერისცვალებისა და „თაბორის ნათლის“ ადგილი.", "Distinctive Galilean peak revered as the Mount of Transfiguration.", "ფერისცვალების ბაზილიკა და ბიზანტიური სამლოცველოების ნაშთები.", "Transfiguration basilica and Byzantine chapel remains.", "MAT.17", "palamas"],
  ["sea-of-galilee", "holy-land", "I ს.", "გალილეის (ტიბერიადის) ზღვა", "Sea of Galilee", "ტბა, სადაც მოხდა მოციქულთა მოწოდება, ქარიშხლის დაწყნარება და პეტრეს აღდგენა.", "Freshwater lake of the calling of the disciples, calming of the storm, and breakfast after Easter.", "1986 წელს ნაპოვნი I საუკუნის მეთევზეთა ნავი („გალილეის ნავი“).", "1st-century wooden fishing boat discovered in 1986.", "MRK.4", "mark"],
  ["jordan-river", "holy-land", "ძვ.წ. XIII ს. – I ს.", "მდინარე იორდანე", "Jordan River", "იესო ნავეს ძის გადასვლა, ილიას ამაღლება და ქრისტეს ნათლისღება იოანე ნათლისმცემლისგან.", "River of Joshua’s crossing, Elijah’s departure, and Jesus’ Baptism.", "ბეთანია იორდანეს გაღმა (ალ-მაღტასი, UNESCO).", "Bethany Beyond the Jordan (Al-Maghtas, UNESCO site).", "MAT.3", "matthew-sermon"],
  ["qumran", "holy-land", "ძვ.წ. II ს. – I ს.", "ყუმრანი (მკვდარი ზღვა)", "Qumran (Dead Sea)", "უდაბნოს მღვიმეები, სადაც 1947 წელს აღმოაჩინეს მკვდარი ზღვის გრაგნილები (ესაიას სრული გრაგნილი).", "Desert caves yielding the Dead Sea Scrolls, confirming the faithful preservation of Scripture.", "ესაიას დიდი გრაგნილი (ძვ.წ. II ს.) და სკრიპტორიუმის ნანგრევები.", "Great Isaiah Scroll (2nd c. BC) and ancient scriptorium ruins.", "ISA.40", "qumran"],
  ["beersheba", "holy-land", "ძვ.წ. XIX ს.", "ბეერ-შება", "Beersheba", "„ფიცის ჭა“ — აბრაამისა და ისაკის მშვიდობის აღთქმის ადგილი ნეგევის უდაბნოს კარიბჭეზე.", "‘Well of the Oath’—Abraham and Isaac’s treaty of peace at the edge of the Negev.", "თელ ბეერ-შებას უძველესი წყალმომარაგების სისტემა (UNESCO).", "Ancient water cistern system at Tel Be’er Sheva (UNESCO).", "GEN.22", "gen-1"],
  ["caesarea", "holy-land", "I ს.", "კესარია პალესტინისა", "Caesarea Maritima", "კორნელიოსის მოქცევა (საქმ. 10), პავლეს პატიმრობა და მოგვიანებით ორიგენესა და ევსების ბიბლიოთეკა.", "Port where Cornelius was baptized, Paul stood trial, and Origen & Eusebius built a famed library.", "რომაული თეატრი, აკვედუკი და პილატე პონტოელის ქვის წარწერა.", "Roman theater, aqueduct, and the Pontius Pilate stone inscription.", "ACT.10", "origen"],
  ["mount-olives", "holy-land", "I ს.", "ზეთისხილის (ელეონის) მთა", "Mount of Olives", "იერუსალიმის აღმოსავლეთით მდებარე მთა — უფლის ამაღლებისა და ბზობის დასაწყისის ადგილი.", "Ridge east of Jerusalem marking Palm Sunday, Christ’s lament, and the Ascension.", "ამაღლების სამლოცველო და უძველესი ზეთისხილის კორომები.", "Chapel of the Ascension and ancient olive groves.", "ACT.1", "luke"],
  ["gethsemane", "holy-land", "I ს.", "გეთსიმანიის ბაღი", "Garden of Gethsemane", "„ზეთის საწნახელი“ — ქრისტეს ღამეული ლოცვისა და სულიერი ბრძოლის ადგილი ჯვარცმის წინ.", "‘Oil Press’—site of Christ’s agonizing vigil and surrender before the Cross.", "ათასწლოვანი ზეთისხილის ხეები და ყოველთა ერთა ბაზილიკა.", "Ancient olive trees and Basilica of the Agony.", "MAT.26", "matthew-sermon"],
  ["emmaus", "holy-land", "I ს.", "ემაუსი", "Emmaus", "სოფელი იერუსალიმთან, სადაც აღდგომილმა ქრისტემ ორ მოწაფეს წმინდა წერილი განუმარტა და პურის გატეხვისას ეცნო.", "Village where the Risen Christ opened Scripture and was recognized in the breaking of bread.", "ბიზანტიური ბაზილიკა და წმ. კლეოპას ტრადიცია.", "Byzantine basilica foundations along the road from Jerusalem.", "LUK.24", "luke"],
  ["cana", "holy-land", "I ს.", "გალილეის კანა", "Cana of Galilee", "ქრისტეს პირველი სასწაულის ადგილი — წყლის ღვინოდ ქცევა ქორწილში, სიხარულისა და ოჯახის კურთხევა.", "Site of Jesus’ first sign—turning water into wine at a wedding feast.", "პირველი საუკუნის ქვის ჭურჭელი გალილეის არქეოლოგიაში.", "1st-century stone water jars attested across Galilean digs.", "JHN.2", "john-1"],

  // 21–32: Egypt, Sinai & Mesopotamia
  ["ur-chaldees", "egypt-mesopotamia", "ძვ.წ. XXI–XIX სს.", "ური (ქალდეველთა)", "Ur of the Chaldees", "შუმერული ცივილიზაციის ცენტრი და აბრაამის სამშობლო, საიდანაც დაიწყო რწმენის მოგზაურობა.", "Sumerian metropolis and birthplace of Abraham’s journey of faith.", "ურის დიდი ზიკურატი და სამეფო სამარხები ერაყში.", "Great Ziggurat of Ur and Royal Tombs in southern Iraq.", "GEN.12", "gen-1"],
  ["haran", "egypt-mesopotamia", "ძვ.წ. XIX ს.", "ხარანი", "Haran", "მესოპოტამიის სავაჭრო გზაჯვარედინი, სადაც აბრაამმა მიიღო მოწოდება და იაკობმა შეხვდა რაქელს.", "Ancient crossroads where Abraham received his call and Jacob met Rachel.", "უძველესი სკა-სახლები და ისლამური/ანტიკური უნივერსიტეტის ნანგრევები.", "Historic beehive dwellings and ancient crossroads ruins.", "GEN.12", "gen-1"],
  ["babylon", "egypt-mesopotamia", "ძვ.წ. VI ს.", "ბაბილონი", "Babylon", "გადასახლების ქალაქი, სადაც იწერებოდა დანიელისა და ეზეკიელის წიგნები და ფსალმუნი „მდინარეთა ზედა ბაბილოვნისათა“.", "City of the Exile, Daniel’s courage, and Psalm 137 (‘By the rivers of Babylon’).", "იშთარის კარიბჭე და კიროსის ცილინდრი (გათავისუფლების ედიქტი).", "Ishtar Gate and the Cyrus Cylinder decreeing return from exile.", "DAN.3", "daniel"],
  ["nineveh", "egypt-mesopotamia", "ძვ.წ. VIII ს.", "ნინევე", "Nineveh", "ასურეთის უზარმაზარი დედაქალაქი, რომლის მონანიებამ იონას წიგნში ღვთის უნივერსალური მოწყალება გამოავლინა.", "Assyrian capital whose repentance in Jonah revealed God’s universal mercy.", "აშურბანიფალის თიხის ფირფიტების ბიბლიოთეკა.", "Royal Library of Ashurbanipal’s cuneiform tablets.", "JON.4", "jonah"],
  ["susa", "egypt-mesopotamia", "ძვ.წ. V ს.", "შუშანი (სუზა)", "Susa", "სპარსეთის სამეფო ზამთრის რეზიდენცია — დედოფალ ესთერისა და ნეემიას სამოღვაწეო ასპარეზი.", "Persian royal palace where Queen Esther saved her people and Nehemiah served.", "დარიოსის სასახლის კოლონები (დაცულია ლუვრში).", "Palace of Darius ruins and reliefs preserved in the Louvre.", "EST.4", "daniel"],
  ["goshen", "egypt-mesopotamia", "ძვ.წ. XVII–XIII სს.", "გოშენი (ნილოსის დელტა)", "Land of Goshen", "ნაყოფიერი ველი ეგვიპტეში, სადაც იოსებმა დაასახლა იაკობის ოჯახი და საიდანაც დაიწყო გამოსვლა.", "Fertile Nile Delta region where Jacob’s family settled and the Exodus began.", "პი-რამსესისა და ავარისის არქეოლოგიური ფენები.", "Archaeological strata of Avaris and Pi-Ramesses.", "GEN.45", "exodus"],
  ["mount-sinai", "egypt-mesopotamia", "ძვ.წ. XIII ს. – XXI ს.", "სინას მთა", "Mount Sinai", "ათი მცნების მთა და წმ. ეკატერინეს მონასტერი — მსოფლიოს უძველესი მოქმედი ბიბლიოთეკა ქართული კოლექციით.", "Mountain of the Ten Commandments and St. Catherine’s Monastery with priceless Georgian manuscripts.", "VI საუკუნის იუსტინიანეს ბაზილიკა და ფერისცვალების მოზაიკა.", "6th-century Justinianic basilica and Transfiguration mosaic.", "EXO.20", "exodus"],
  ["alexandria", "egypt-mesopotamia", "ძვ.წ. III ს. – V ს.", "ალექსანდრია", "Alexandria", "სეპტუაგინტის (ძველი აღთქმის ბერძნული თარგმანი), ფილონის, კლიმენტის, ორიგენესა და ათანასე დიდის ქალაქი.", "Birthplace of the Septuagint, Philo, Clement, Origen, and St. Athanasius.", "ალექსანდრიის ბიბლიოთეკის მემკვიდრეობა და კატაკომბები.", "Legacy of the Great Library and ancient Christian catacombs.", "JHN.1", "athanasius"],
  ["damascus", "egypt-mesopotamia", "I ს.", "დამასკო", "Damascus", "პავლე მოციქულის მოქცევის ქალაქი და მოგვიანებით წმ. იოანე დამასკელის სამშობლო.", "City of St. Paul’s conversion and later homeland of St. John of Damascus.", "„სწორი ქუჩა“ (Via Recta) და ანანიას სახლი.", "Street Called Straight and the Chapel of Ananias.", "ACT.9", "john-damascus"],
  ["tyre", "egypt-mesopotamia", "ძვ.წ. X ს. – I ს.", "ტვიროსი", "Tyre", "ფინიკიური პორტი, საიდანაც სოლომონმა ტაძრისთვის კედარი მოიტანა; აქ ქრისტემ ქანაანელი ქალის რწმენა შეაქო.", "Phoenician port supplying cedar for Solomon’s Temple and site of the Canaanite woman’s faith.", "რომაული ჰიპოდრომი და უძველესი ნავსადგური (UNESCO).", "Roman hippodrome and ancient harbor ruins (UNESCO).", "MAT.15", "mark"],
  ["sidon", "egypt-mesopotamia", "ძვ.წ. IX ს. – I ს.", "სიდონი", "Sidon", "ფინიკიური ქალაქი, რომლის მახლობლად სარეფთაში ილია წინასწარმეტყველს უცხოტომელმა ქვრივმა უმასპინძლა.", "Coastal city near Zarephath where a foreign widow sheltered Elijah.", "ზღვის ციხესიმაგრე და ფინიკიური სარკოფაგები.", "Sea Castle and ancient Phoenician sarcophagi.", "LUK.4", "luke"],
  ["mount-ararat", "egypt-mesopotamia", "უძველესი ეპოქა", "არარატის მთა", "Mount Ararat", "ბიბლიური ტრადიციით ნოეს კიდობნის გაჩერების მთები — კავკასიისა და მცირე აზიის გასაყარზე.", "Traditional resting place of Noah’s Ark at the threshold of the Caucasus.", "ვულკანური მასივი (5,137 მ) — წარღვნის შემდგომი ახალი აღთქმის სიმბოლო.", "Volcanic massif (5,137m) symbolizing renewal after the flood.", "GEN.9", "gen-1"],

  // 33–45: Greece, Asia Minor & Rome
  ["antioch", "mediterranean", "I–V სს.", "ანტიოქია (სირიის)", "Antioch on the Orontes", "ქალაქი, სადაც ქრისტეს მოწაფეებს პირველად ეწოდათ „ქრისტიანები“; წმ. იოანე ოქროპირის სამშობლო.", "City where disciples were first called ‘Christians’ and birthplace of John Chrysostom.", "წმ. პეტრეს კლდის ეკლესია და რომაული მოზაიკები.", "Cave Church of St. Peter and celebrated Roman mosaics.", "ACT.11", "chrysostom"],
  ["tarsus", "mediterranean", "I ს.", "ტარსუსი", "Tarsus", "პავლე მოციქულის სამშობლო — სტოიკური ფილოსოფიისა და ბერძნული განათლების უნივერსიტეტის ქალაქი.", "Birthplace of St. Paul—a famed university hub of Stoic philosophy.", "კლეოპატრას კარიბჭე და რომაული გზა.", "Cleopatra’s Gate and ancient paved Roman avenue.", "ACT.9", "romans"],
  ["ephesus", "mediterranean", "I–V სს.", "ეფესო", "Ephesus", "პავლეს ორწლიანი სკოლა, იოანე ღვთისმეტყველის საფლავი და III მსოფლიო კრების (431 წ.) ქალაქი.", "Site of Paul’s ministry, St. John’s legacy, and the 431 Ecumenical Council.", "ცელსუსის ბიბლიოთეკა და 25,000-კაციანი ამფითეატრი.", "Library of Celsus and the 25,000-seat Grand Theater.", "EPH.2", "john-1"],
  ["philippi", "mediterranean", "50 წ.", "ფილიპე", "Philippi", "ევროპაში პირველი ქრისტიანული ეკლესიის დაარსების ადგილი (ლიდიას სახლი) და „სიხარულის ეპისტოლეს“ ადრესატი.", "Site of Europe’s first church (Lydia’s home) and recipient of Philippians.", "ბაზილიკების ნანგრევები და ლიდიას სანათლავი მდინარეზე (UNESCO).", "Early Christian basilicas and Lydia’s baptistery (UNESCO).", "PHP.4", "romans"],
  ["thessalonica", "mediterranean", "50 წ.", "თესალონიკი", "Thessalonica", "ქალაქი, რომელსაც პავლემ ახალი აღთქმის უძველესი წერილი (1 თეს. ~50 წ.) მისწერა; გრიგოლ პალამას კათედრა.", "Recipient of the New Testament’s earliest writing (1 Thess) and later see of Gregory Palamas.", "წმ. დიმიტრის ბაზილიკა და გალერიუსის როტონდა (UNESCO).", "Basilica of St. Demetrios and Galerius Rotunda (UNESCO).", "1TH.5", "palamas"],
  ["athens", "mediterranean", "ძვ.წ. V ს. – I ს.", "ათენი (არეოპაგი)", "Athens (Areopagus)", "სოკრატეს, პლატონისა და არისტოტელეს ქალაქი, სადაც პავლემ „უცნობი ღმერთის“ საკურთხეველზე იქადაგა.", "City of Socrates, Plato, and Aristotle where Paul preached on the Areopagus.", "აკროპოლისი, არეოპაგის კლდე და პავლეს სიტყვის ბრინჯაოს დაფა.", "Acropolis, Areopagus rock, and bronze plaque of Acts 17.", "ACT.17", "socrates"],
  ["corinth", "mediterranean", "51–57 წწ.", "კორინთო", "Corinth", "ორი ზღვის პორტი, სადაც პავლემ დაწერა რომაელთა ეპისტოლე და სიყვარულის ჰიმნის ადრესატი ქალაქი.", "Cosmopolitan port where Paul wrote Romans and addressed 1 Corinthians 13.", "ბემას ტრიბუნა (გალიონის სამსჯავრო) და აპოლონის ტაძარი.", "The Bema judgment seat and Temple of Apollo.", "1CO.13", "romans"],
  ["patmos", "mediterranean", "95 წ.", "კუნძული პატმოსი", "Island of Patmos", "ეგეოსის ზღვის კუნძული, სადაც გადასახლებულმა იოანე ღვთისმეტყველმა დაწერა „გამოცხადება“.", "Aegean island where exiled St. John wrote the Book of Revelation.", "აპოკალიფსის მღვიმე და წმ. იოანეს მონასტერი (UNESCO).", "Cave of the Apocalypse and Monastery of St. John (UNESCO).", "REV.1", "revelation"],
  ["smyrna", "mediterranean", "I–II სს.", "სმირნა", "Smyrna", "გამოცხადების ერთ-ერთი შვიდი ეკლესია და წმ. პოლიკარპე სმირნელის (იოანე მოციქულის მოწაფის) ქალაქი.", "One of Revelation’s Seven Churches and home of St. Polycarp.", "სმირნის ანტიკური აგორა.", "Ancient Agora of Smyrna in modern Izmir.", "REV.2", "irenaeus"],
  ["pergamum", "mediterranean", "ძვ.წ. II ს. – I ს.", "პერგამონი", "Pergamum", "პერგამენტის (ეტრატის) სამშობლო და 200,000-გრაგნილიანი ბიბლიოთეკის ქალაქი.", "Birthplace of parchment (pergamena) and home to a 200,000-scroll library.", "აკროპოლისის თეატრი და ასკლეპიონის სამედიცინო ცენტრი.", "Steep hillside theater and Asclepion healing sanctuary.", "REV.2", "revelation"],
  ["laodicea", "mediterranean", "I ს.", "ლაოდიკია", "Laodicea", "გამოცხადების 3-ე თავის „ნელთბილი“ ქალაქი, რომლის წყალსაცავებიც თბილ წყალს აწვდიდა მოსახლეობას.", "Seventh church of Revelation 3—famed for banking, textiles, and lukewarm aqueduct water.", "უზარმაზარი სტადიონი და ადრექრისტიანული ეკლესია.", "Expansive excavated streets, stadium, and early church.", "REV.3", "revelation"],
  ["cappadocia", "mediterranean", "IV ს.", "კაბადოკია", "Cappadocia", "წმ. ნინოს, წმ. გიორგის, ბასილი დიდის, გრიგოლ ღვთისმეტყველისა და გრიგოლ ნოსელის სამშობლო.", "Cradle of St. Nino, St. George, Basil the Great, and the Gregorys.", "გორემეს კლდის ეკლესიები და მიწისქვეშა ქალაქები (UNESCO).", "Göreme rock-cut churches and underground cities (UNESCO).", "JHN.1", "basil-great"],
  ["rome", "mediterranean", "I–V სს.", "რომი", "Rome", "პეტრესა და პავლეს მოწამეობის ქალაქი, კატაკომბების ხელოვნება და ევროპული ქრისტიანობის დასავლეთი ბურჯი.", "City of Peter and Paul’s witness, catacomb art, and Western Christendom.", "კატაკომბები, წმ. პეტრეს ბაზილიკა და მამერტინის საპყრობილე.", "Early Christian catacombs and St. Peter’s Basilica.", "ROM.8", "romans"],

  // 46–50: Georgian Biblical-Christian Bridge
  ["mtskheta-city", "georgian-bridge", "ძვ.წ. IV ს. – XXI ს.", "მცხეთა (საქართველოს სულიერი გული)", "Mtskheta", "უფლის კვართის, წმ. ნინოს ქადაგების, სვეტიცხოვლისა და ჯვრის მონასტრის წმინდა ქალაქი (UNESCO).", "Georgia’s ancient spiritual capital—Svetitskhoveli, Jvari, and St. Nino’s mission.", "სვეტიცხოველი (XI ს.), ჯვარი (VI ს.) და არმაზის ბილინგვა.", "Svetitskhoveli, Jvari Monastery, and the Armazi bilingual stele.", "JHN.19", "st-nino"],
  ["jerusalem-cross", "georgian-bridge", "V–XI სს.", "იერუსალიმის ქართული ჯვრის მონასტერი", "Georgian Monastery of the Cross", "პროხორე ქართველის მიერ XI საუკუნეში აგებული ქართული კულტურის კერა და შოთა რუსთაველის ფრესკის ადგილი.", "11th-century Georgian center in Jerusalem housing Shota Rustaveli’s historic fresco.", "შოთა რუსთაველის ფრესკა და იერუსალიმის ქართული ხელნაწერების კოლექცია.", "Rustaveli fresco and Jerusalem Georgian manuscript collection.", "PSA.121", "rustaveli"],
  ["athos-iviron", "georgian-bridge", "980 წ. – XXI ს.", "ათონის ივერთა მონასტერი (ივირონი)", "Iviron Monastery (Mount Athos)", "ექვთიმე და გიორგი მთაწმინდელების აკადემია — აქ შეიქმნა ქართული ბიბლიის კანონიკური რედაქცია.", "Georgian monastery on Mount Athos producing the canonical Georgian Bible.", "ოშკის ბიბლია (978 წ.) და 86 ქართული ხელნაწერი ივირონის ბიბლიოთეკაში.", "Oshki Bible (978) and 86 historic Georgian codices at Iviron.", "PSA.118", "ekvtime-mtatsmindeli"],
  ["sinai-georgian", "georgian-bridge", "IX–XI სს.", "სინას ქართული სავანე", "Georgian Scriptorium of Sinai", "იოანე-ზოსიმესა და სინელი ბერების სამწერლო ცენტრი, სადაც დაიწერა „ქებაჲ ქართულისა ენისაჲ“.", "Desert scriptorium of Ioane-Zosime where ‘Praise of the Georgian Language’ was composed.", "864 წლის სინის მრავალთავი და ქართული პალიმფსესტები.", "864 Sinai Polycephalon and Georgian palimpsests.", "EXO.3", "ioane-zosime"],
  ["gelati-city", "georgian-bridge", "1106 წ.", "გელათის აკადემია", "Gelati Academy", "დავით აღმაშენებლის „სხვა ათენი“ — სადაც ბიბლია, პლატონი, პროკლე და ქართული პოლიფონია ერთ მთლიანობად იქცა.", "King David IV’s ‘Second Athens’ uniting Scripture, Neoplatonism, and polyphony.", "გელათის მოზაიკა (XII ს.) და აკადემიის დარბაზი (UNESCO).", "12th-century apse mosaic and Academy hall (UNESCO).", "PRO.3", "david-builder"],
];

export const BIBLICAL_CITIES_50: BiblicalCityEntry[] = RAW_CITIES_50.map(
  ([id, region, era, nameKa, nameEn, summaryKa, summaryEn, archaeologyKa, archaeologyEn, keyRef, nodeId]) => ({
    id,
    region,
    era,
    nameKa,
    nameEn,
    summaryKa,
    summaryEn,
    archaeologyKa,
    archaeologyEn,
    keyRef,
    nodeId,
  })
);
