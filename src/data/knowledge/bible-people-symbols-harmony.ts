export interface BiblicalCharacter {
  id: string;
  testament: "ot" | "nt";
  era: string;
  keyRef: string;
  relatedNodeId: string;
  ka: {
    name: string;
    role: string;
    story: string;
    whyMatters: string;
  };
  en: {
    name: string;
    role: string;
    story: string;
    whyMatters: string;
  };
}

export interface SacredSymbol {
  id: string;
  glyph: string;
  category: "georgian" | "christogram" | "nature" | "iconography";
  relatedNodeId: string;
  ka: {
    name: string;
    origin: string;
    meaning: string;
    whereSeen: string;
  };
  en: {
    name: string;
    origin: string;
    meaning: string;
    whereSeen: string;
  };
}

export interface GospelHarmonyEvent {
  order: number;
  category: "all4" | "synoptic" | "unique";
  matthew: string;
  mark: string;
  luke: string;
  john: string;
  relatedNodeId: string;
  ka: {
    event: string;
    meaning: string;
  };
  en: {
    event: string;
    meaning: string;
  };
}

/**
 * 1. Who's Who in the Bible — 24 Key Figures (12 OT + 12 NT)
 */
export const BIBLICAL_CHARACTERS: BiblicalCharacter[] = [
  // Old Testament (12)
  {
    id: "abraham",
    testament: "ot",
    era: "~1900 ძვ.წ.",
    keyRef: "დაბ. 12:1–3",
    relatedNodeId: "gen-1",
    ka: {
      name: "აბრაამი",
      role: "რწმენისა და სტუმართმოყვარეობის მამამთავარი",
      story: "დატოვა მშობლიური ური უცნობი გზის სასარგებლოდ და მამრეს მუხასთან სამი უცნობი მგზავრი გულუხვად მიიღო (რუბლიოვის „სამების“ სიუჟეტი).",
      whyMatters: "აჩვენებს, რომ რწმენა გაბედული ნაბიჯია უცნობ მომავალში და უცხო ადამიანის პატივისცემაში.",
    },
    en: {
      name: "Abraham",
      role: "Patriarch of Faith & Hospitality",
      story: "Left Ur for an unknown land and welcomed three mysterious travelers at Mamre (immortalized in Rublev's Trinity icon).",
      whyMatters: "Models faith as courageous trust and radical hospitality toward strangers.",
    },
  },
  {
    id: "sarah",
    testament: "ot",
    era: "~1900 ძვ.წ.",
    keyRef: "დაბ. 18:12–14",
    relatedNodeId: "gen-1",
    ka: {
      name: "სარა",
      role: "აბრაამის მეუღლე და ისააკის დედა",
      story: "როცა მოხუცებულობაში შვილის შეძენა აუწყეს, გულწრფელად გაეცინა — სწორედ ამიტომ დაარქვეს შვილს „ისააკი“ („სიცილი“).",
      whyMatters: "გვახსენებს, რომ ბიბლია არ მალავს ადამიანურ ეჭვს და მას სიხარულად აქცევს.",
    },
    en: {
      name: "Sarah",
      role: "Matriarch & Mother of Isaac",
      story: "Laughed honestly when promised a child in old age — inspiring her son's name, Isaac ('laughter').",
      whyMatters: "Shows Scripture embraces honest human surprise and turns doubt into joy.",
    },
  },
  {
    id: "joseph-ot",
    testament: "ot",
    era: "~1700 ძვ.წ.",
    keyRef: "დაბ. 50:20",
    relatedNodeId: "gen-1",
    ka: {
      name: "იოსებ მშვენიერი",
      role: "ძმებისგან გაყიდული, მაგრამ მიმტევებელი",
      story: "ძმებმა მონად გაყიდეს ეგვიპტეში, უსამართლოდ მოხვდა ციხეში, მაგრამ შიმშილობისას საკუთარი ოჯახი გადაარჩინა და ძმებს აპატია.",
      whyMatters: "„თქვენ ბოროტი განიზრახეთ ჩემთვის, მაგრამ ღმერთმა სიკეთედ აქცია“ — პატიების ერთ-ერთი უძლიერესი ამბავი.",
    },
    en: {
      name: "Joseph (Son of Jacob)",
      role: "Forgiving Leader in Egypt",
      story: "Sold into slavery by his brothers and falsely imprisoned, he rose to save the region from famine and forgave his family.",
      whyMatters: "Embodies forgiveness that breaks cycles of revenge.",
    },
  },
  {
    id: "moses",
    testament: "ot",
    era: "~1250 ძვ.წ.",
    keyRef: "გამ. 3:14; 20:1",
    relatedNodeId: "exodus",
    ka: {
      name: "მოსე",
      role: "გამათავისუფლებელი და წინასწარმეტყველი",
      story: "ენაბლუ მწყემსი, რომელმაც შეუწველი მაყვლოვანის წინაშე მოწოდება მიიღო, ხალხი ეგვიპტის მონობიდან გამოიყვანა და ათი მცნება გადასცა.",
      whyMatters: "თავისუფლებისა და კანონის უზენაესობის მსოფლიო სიმბოლო.",
    },
    en: {
      name: "Moses",
      role: "Liberator & Lawgiver",
      story: "A hesitant shepherd called at the Burning Bush who led Israel out of Egyptian slavery and received the Ten Commandments.",
      whyMatters: "Foundational figure of liberation, conscience, and moral law.",
    },
  },
  {
    id: "ruth",
    testament: "ot",
    era: "~1100 ძვ.წ.",
    keyRef: "რუთ. 1:16",
    relatedNodeId: "luke",
    ka: {
      name: "რუთი",
      role: "ერთგულების მაგალითი",
      story: "უცხოელი ქვრივი, რომელმაც მარტო დარჩენილი დედამთილი ნაომი არ მიატოვა და მეფე დავითის დიდი ბებია გახდა.",
      whyMatters: "ამტკიცებს, რომ სიკეთე და ერთგულება ეროვნულ საზღვრებზე მაღლა დგას.",
    },
    en: {
      name: "Ruth",
      role: "Model of Steadfast Loyalty",
      story: "A Moabite widow who stood by her grieving mother-in-law Naomi and entered the lineage of King David.",
      whyMatters: "Proves loyalty and kindness transcend ethnic and social boundaries.",
    },
  },
  {
    id: "david",
    testament: "ot",
    era: "~1000 ძვ.წ.",
    keyRef: "ფსალმ. 50:12",
    relatedNodeId: "ps-110",
    ka: {
      name: "მეფე დავითი",
      role: "მწყემსი, პოეტი და მეფე",
      story: "უმცროსი მწყემსი, რომელმაც გოლიათი დაამარცხა, იერუსალიმი გააერთიანა და ფსალმუნთა წიგნის პოეტური გული შექმნა.",
      whyMatters: "ბიბლია მის მძიმე შეცდომებსაც არ მალავს — და სწორედ მის გულწრფელ სინანულს (50-ე ფსალმუნი) აქცევს მაგალითად.",
    },
    en: {
      name: "King David",
      role: "Shepherd, Poet & Monarch",
      story: "Youngest shepherd who faced Goliath, united Jerusalem, and shaped the poetic heart of the Psalms.",
      whyMatters: "Remembered not for perfection, but for radical honesty and repentance (Psalm 51).",
    },
  },
  {
    id: "solomon",
    testament: "ot",
    era: "~950 ძვ.წ.",
    keyRef: "3 მეფ. 3:9",
    relatedNodeId: "proverbs",
    ka: {
      name: "მეფე სოლომონი",
      role: "სიბრძნის მეფე",
      story: "როცა ღმერთმა არჩევანი შესთავაზა, სიმდიდრის ნაცვლად „მოსმენის უნარიანი გული“ და სიბრძნე ითხოვა.",
      whyMatters: "მას უკავშირდება იგავნი, ქებათა ქება და სიბრძნის ლიტერატურის ტრადიცია.",
    },
    en: {
      name: "King Solomon",
      role: "Builder of the Temple & Sage",
      story: "Asked God not for wealth or power, but for a 'listening heart' to discern truth and justice.",
      whyMatters: "Patron figure of Proverbs, Song of Songs, and biblical wisdom.",
    },
  },
  {
    id: "elijah",
    testament: "ot",
    era: "~860 ძვ.წ.",
    keyRef: "3 მეფ. 19:12",
    relatedNodeId: "isa-53",
    ka: {
      name: "ელია წინასწარმეტყველი",
      role: "უშიშარი წინასწარმეტყველი",
      story: "ტირანი მეფეების წინაშე უშიშრად იცავდა სიმართლეს; გადაღლილმა და სასოწარკვეთილმა ღმერთი ქარიშხალში კი არა, „ნაზი სიოს სიჩუმეში“ იპოვა.",
      whyMatters: "მოსესთან ერთად ჩნდება ქრისტეს ფერისცვალების მთაზე.",
    },
    en: {
      name: "Prophet Elijah",
      role: "Voice Against Tyranny",
      story: "Confronted corrupt rulers, then in exhaustion discovered God not in earthquake or fire, but in a gentle whisper.",
      whyMatters: "Appears beside Moses at Christ's Transfiguration on Mount Tabor.",
    },
  },
  {
    id: "job-char",
    testament: "ot",
    era: "სიბრძნის ეპოქა",
    keyRef: "იობ. 38:4",
    relatedNodeId: "job",
    ka: {
      name: "იობი",
      role: "გულწრფელი მაძიებელი ტანჯვაში",
      story: "ყველაფერი დაკარგა და არ დაემორჩილა მეგობრების მშრალ თეორიებს — პირდაპირ ღმერთს დაუსვა ყველაზე მწვავე კითხვები.",
      whyMatters: "ამტკიცებს, რომ ტკივილში გულწრფელი კითხვა რწმენის მტერი არ არის.",
    },
    en: {
      name: "Job",
      role: "Honest Questioner Amid Suffering",
      story: "Lost everything yet refused simplistic religious clichés, demanding an honest encounter with God.",
      whyMatters: "Proves that sincere questioning in grief is honored by God.",
    },
  },
  {
    id: "isaiah-char",
    testament: "ot",
    era: "~740 ძვ.წ.",
    keyRef: "ეს. 53:5",
    relatedNodeId: "isa-53",
    ka: {
      name: "ესაია წინასწარმეტყველი",
      role: "მშვიდობისა და მესიის მახარობელი",
      story: "იწინასწარმეტყველა სამყარო, სადაც „მახვილებს სახნისებად გამოჭედავენ“ და ტანჯული მსახური სხვების ტკივილს იტვირთებს.",
      whyMatters: "ახალ აღთქმაში ყველაზე ხშირად ციტირებული წინასწარმეტყველი.",
    },
    en: {
      name: "Prophet Isaiah",
      role: "Visionary of Peace & the Servant",
      story: "Envisioned swords beaten into plowshares and the Suffering Servant who heals through self-giving.",
      whyMatters: "The prophet most quoted across the Gospels and Liturgy.",
    },
  },
  {
    id: "esther-char",
    testament: "ot",
    era: "~470 ძვ.წ.",
    keyRef: "ესთ. 4:14",
    relatedNodeId: "septuagint",
    ka: {
      name: "დედოფალი ესთერი",
      role: "გამბედაობის სიმბოლო",
      story: "სპარსეთის სამეფო კარზე საკუთარი სიცოცხლის რისკით ამხილა შეთქმულება და მთელი ერი გადაარჩინა.",
      whyMatters: "„ვინ იცის, იქნებ სწორედ ამ ჟამისთვის ხარ აქ“ — სამოქალაქო გამბედაობის კლასიკური სიტყვა.",
    },
    en: {
      name: "Queen Esther",
      role: "Heroine of Moral Courage",
      story: "Risked her own life at the Persian court to expose a genocidal plot and rescue her people.",
      whyMatters: "'Perhaps you were made for such a time as this' — timeless call to courage.",
    },
  },
  {
    id: "daniel-char",
    testament: "ot",
    era: "~550 ძვ.წ.",
    keyRef: "დან. 7:13",
    relatedNodeId: "daniel",
    ka: {
      name: "დანიელი",
      role: "სინდისის თავისუფლება იმპერიაში",
      story: "ბაბილონში გადასახლებული განათლებული ახალგაზრდა, რომელმაც ლომების ხაროს შიშითაც არ უღალატა თავის რწმენას.",
      whyMatters: "მისი „ძე კაცისას“ ხილვა სახარებების ცენტრალური სახე გახდა.",
    },
    en: {
      name: "Daniel",
      role: "Integrity Under Empire",
      story: "An exiled scholar in Babylon who kept his conscience intact even facing the lions' den.",
      whyMatters: "His vision of the 'Son of Man' became Jesus' signature self-description.",
    },
  },

  // New Testament (12)
  {
    id: "mary-theotokos",
    testament: "nt",
    era: "I ს.",
    keyRef: "ლუკ. 1:38, 46–55",
    relatedNodeId: "luke",
    ka: {
      name: "ყოვლადწმინდა ღვთისმშობელი მარიამი",
      role: "თავისუფალი თანხმობის („იყავნ“) სიმბოლო",
      story: "ნაზარეთელი ახალგაზრდა ქალი, რომელმაც გაბრიელ მთავარანგელოზის ხარებაზე თავისუფლად უპასუხა: „იყოს ჩემდა სიტყვისაებრ შენისა“.",
      whyMatters: "მისი საგალობელი („ადიდებს სული ჩემი უფალსა“) ამაყთა დამხობასა და მდაბალთა ამაღლებაზე მთელი სახარების გასაღებია.",
    },
    en: {
      name: "Mary the Theotokos",
      role: "Mother of Christ · Voice of Free Consent",
      story: "A young woman of Nazareth whose free 'yes' at the Annunciation opened history to the Incarnation.",
      whyMatters: "Her Magnificat (Luke 1:46–55) sings of mercy lifting up the humble.",
    },
  },
  {
    id: "john-baptist",
    testament: "nt",
    era: "I ს.",
    keyRef: "იოან. 1:29; 3:30",
    relatedNodeId: "mark",
    ka: {
      name: "იოანე ნათლისმცემელი",
      role: "წინამორბედი · ხიდი ორ აღთქმას შორის",
      story: "იორდანეს უდაბნოში ქადაგებდა გულწრფელ სინანულს, მონათლა იესო და ჰეროდეს უსამართლობის მხილებას შეეწირა.",
      whyMatters: "„მას ეკუთვნის ზრდა, მე კი — შემცირება“ — ჭეშმარიტი თავმდაბლობის მაგალითი.",
    },
    en: {
      name: "John the Baptist",
      role: "The Forerunner · Bridge of the Testaments",
      story: "Preached renewal at the Jordan, baptized Jesus, and spoke truth to King Herod's power.",
      whyMatters: "'He must increase, I must decrease' — portrait of selfless humility.",
    },
  },
  {
    id: "peter",
    testament: "nt",
    era: "I ს.",
    keyRef: "მათ. 16:16; იოან. 21:17",
    relatedNodeId: "matthew-sermon",
    ka: {
      name: "პეტრე მოციქული",
      role: "მეთევზე და მოციქულთა თავი",
      story: "იმპულსური, ცოცხალი მეთევზე, რომელმაც შიშისგან სამჯერ უარყო იესო, მაგრამ აღდგომის შემდეგ სიყვარულით აღდგა და ეკლესიის ბურჯად იქცა.",
      whyMatters: "გვასწავლის, რომ მძიმე დაცემაც კი არ არის საბოლოო წერტილი.",
    },
    en: {
      name: "Apostle Peter",
      role: "Fisherman & Pillar of the Early Church",
      story: "Warm, impulsive fisherman who denied Jesus in fear yet was restored by love into a fearless witness.",
      whyMatters: "Shows that even our deepest failure can be healed into strength.",
    },
  },
  {
    id: "paul",
    testament: "nt",
    era: "I ს. (5–67 წწ.)",
    keyRef: "1 კორ. 13; საქმ. 17",
    relatedNodeId: "paul-athens",
    ka: {
      name: "პავლე მოციქული",
      role: "წარმართთა მოციქული და მოაზროვნე",
      story: "განათლებული ფარისეველი და ქრისტიანთა მდევნელი, რომელიც დამასკოს გზაზე შეიცვალა და სახარება ათენსა და რომამდე მიიტანა.",
      whyMatters: "მისი 13 ეპისტოლე (განსაკუთრებით 1 კორ. 13 და რომაელთა) მსოფლიო ფილოსოფიის ფუნდამენტია.",
    },
    en: {
      name: "Apostle Paul",
      role: "Apostle to the Nations & Thinker",
      story: "Learned persecutor transformed on the road to Damascus who brought the Gospel to Athens and Rome.",
      whyMatters: "Authored Romans, 1 Corinthians 13, and Galatians — shaping global ethics and freedom.",
    },
  },
  {
    id: "john-evangelist",
    testament: "nt",
    era: "I ს.",
    keyRef: "იოან. 1:1; 1 იოან. 4:8",
    relatedNodeId: "john-1",
    ka: {
      name: "იოანე ღვთისმეტყველი",
      role: "„სიყვარულის მოციქული“",
      story: "მეოთხე სახარების, სამი ეპისტოლისა და გამოცხადების ავტორი; ღრმა სიბერეში მხოლოდ ერთ ფრაზას იმეორებდა: „შვილებო, გიყვარდეთ ერთმანეთი“.",
      whyMatters: "გააერთიანა ებრაული წერილი და ბერძნული „ლოგოსი“.",
    },
    en: {
      name: "John the Evangelist",
      role: "Apostle of Love & the Logos",
      story: "Author of the Fourth Gospel and Revelation; in old age repeated one sentence: 'Little children, love one another.'",
      whyMatters: "Bridged Hebrew Scripture and Greek philosophy in the prologue of John 1.",
    },
  },
  {
    id: "mary-magdalene",
    testament: "nt",
    era: "I ს.",
    keyRef: "იოან. 20:11–18",
    relatedNodeId: "john-1",
    ka: {
      name: "მარიამ მაგდალინელი",
      role: "„მოციქულთა მოციქული“ · აღდგომის პირველი მოწმე",
      story: "ჯვარცმის დროს ერთგულად დარჩა გოლგოთაზე და გახდა პირველი ადამიანი, ვინც აღდგომილი ქრისტე იხილა და მოციქულებს ახარა.",
      whyMatters: "იმ ეპოქაში, როცა ქალის ჩვენებას სასამართლოც არ იღებდა, სახარებამ აღდგომის მთავარ მოწმედ ქალი დააყენა.",
    },
    en: {
      name: "Mary Magdalene",
      role: "Apostle to the Apostles · First Witness of Easter",
      story: "Stood faithfully at the Cross and became the very first person to meet the risen Christ and tell the Apostles.",
      whyMatters: "Her witness stands as a powerful historical hallmark of the Gospels' authenticity.",
    },
  },
  {
    id: "matthew",
    testament: "nt",
    era: "I ს.",
    keyRef: "მათ. 5:3–12",
    relatedNodeId: "matthew-sermon",
    ka: {
      name: "მათე მახარებელი",
      role: "ყოფილი მეზვერე და პირველი სახარების ავტორი",
      story: "საზოგადოებისგან გარიყული გადასახადების ამკრეფი, რომელმაც იესოს მოწოდებაზე ყველაფერი დატოვა და შემოგვინახა მთაზე ქადაგება.",
      whyMatters: "აჩვენებს, რომ სულიერი სიღრმე ყველასთვის ღიაა.",
    },
    en: {
      name: "Matthew the Evangelist",
      role: "Former Tax Collector & Gospel Author",
      story: "A socially despised tax collector who answered Jesus' call and preserved the Sermon on the Mount.",
      whyMatters: "Shows that transformation is open to anyone regardless of status.",
    },
  },
  {
    id: "luke-char",
    testament: "nt",
    era: "I ს.",
    keyRef: "ლუკ. 15:11–32",
    relatedNodeId: "luke",
    ka: {
      name: "ლუკა მახარებელი",
      role: "ექიმი, ისტორიკოსი და პირველი ხატმწერი (ტრადიციით)",
      story: "ბერძენი ექიმი და პავლე მოციქულის თანამგზავრი, რომელმაც დაწერა ლუკას სახარება და საქმე მოციქულთა.",
      whyMatters: "შემოგვინახა კეთილი სამარიელისა და უძღები შვილის იგავები.",
    },
    en: {
      name: "Luke the Evangelist",
      role: "Physician & Historian",
      story: "Greek physician and companion of Paul who authored both Luke's Gospel and the Book of Acts.",
      whyMatters: "Preserved the Good Samaritan, Prodigal Son, and Mary's Magnificat.",
    },
  },
  {
    id: "martha-mary",
    testament: "nt",
    era: "I ს.",
    keyRef: "ლუკ. 10:38–42",
    relatedNodeId: "luke",
    ka: {
      name: "მართა და მარიამი (ბეთანიელები)",
      role: "მოქმედება და მოსმენა",
      story: "ორი და ბეთანიიდან: მართა ზრუნავს სტუმრების გამასპინძლებაზე, მარიამი კი მშვიდად უსმენს იესოს სიტყვას.",
      whyMatters: "ქრისტიანული ცხოვრების ორი ფრთის — აქტიური მსახურებისა და მდუმარე ყურადღების — კლასიკური სახე.",
    },
    en: {
      name: "Martha & Mary of Bethany",
      role: "Action & Contemplation",
      story: "Two sisters welcoming Jesus: Martha busies herself with hospitality while Mary listens attentively.",
      whyMatters: "Iconic balance of active service and quiet contemplation.",
    },
  },
  {
    id: "stephen",
    testament: "nt",
    era: "~35 ახ.წ.",
    keyRef: "საქმ. 7:60",
    relatedNodeId: "paul-athens",
    ka: {
      name: "წმინდა სტეფანე პირველმოწამე",
      role: "პირველი დიაკვანი და მოწამე",
      story: "იერუსალიმში ღარიბებზე ზრუნავდა; ქვებით ჩაქოლვისას ქრისტეს სიტყვები გაიმეორა: „უფალო, ნუ შეურაცხ ამათ ამ ცოდვას“.",
      whyMatters: "მის სიმშვიდეს იქვე მდგარი ახალგაზრდა სავლე (მომავალი პავლე მოციქული) უყურებდა.",
    },
    en: {
      name: "St. Stephen the Protomartyr",
      role: "First Deacon & First Martyr",
      story: "Served the poor in Jerusalem and prayed for his attackers' forgiveness as he died.",
      whyMatters: "Young Saul (later St. Paul) witnessed Stephen's extraordinary grace.",
    },
  },
  {
    id: "james-jerusalem",
    testament: "nt",
    era: "I ს.",
    keyRef: "იაკ. 2:17",
    relatedNodeId: "james",
    ka: {
      name: "იაკობ მართალი (იერუსალიმის ეპისკოპოსი)",
      role: "საქმიანი რწმენის მასწავლებელი",
      story: "იერუსალიმის პირველი ეპისკოპოსი, რომელმაც მოციქულთა კრებაზე კარი გაუღო ყველა ხალხს და დაწერა პრაქტიკული სიბრძნის ეპისტოლე.",
      whyMatters: "გვახსენებს, რომ რწმენა კონკრეტული სიკეთითა და სამართლიანობით მოწმდება.",
    },
    en: {
      name: "James the Just",
      role: "First Bishop of Jerusalem",
      story: "Led the Jerusalem church, welcomed non-Jewish believers at the Council of Jerusalem, and wrote the Epistle of James.",
      whyMatters: "Insists that genuine faith always shows itself in practical compassion.",
    },
  },
  {
    id: "timothy",
    testament: "nt",
    era: "I ს.",
    keyRef: "2 ტიმ. 1:7",
    relatedNodeId: "paul-athens",
    ka: {
      name: "ტიმოთე მოციქული",
      role: "ახალგაზრდა მოწაფე და პავლეს მემკვიდრე",
      story: "პავლე მოციქულის უერთგულესი ახალგაზრდა მეგობარი და ეფესოს ეპისკოპოსი.",
      whyMatters: "მას მისწერა პავლემ სიტყვები, რომელიც ყველა ახალგაზრდას აძლიერებს: „ღმერთმა არ მოგვცა შიშის სული“.",
    },
    en: {
      name: "Timothy",
      role: "Young Disciple & Bishop of Ephesus",
      story: "St. Paul's devoted young protégé and spiritual son who shepherded the church in Ephesus.",
      whyMatters: "Recipient of 'God gave us not a spirit of fear, but of power and love.'",
    },
  },
];

/**
 * 2. Christian & Georgian Iconographic Symbols Field Guide (20 Symbols)
 */
export const SACRED_SYMBOLS_GUIDE: SacredSymbol[] = [
  {
    id: "bolnisi-cross",
    glyph: "✠",
    category: "georgian",
    relatedNodeId: "st-nino",
    ka: {
      name: "ბოლნური ჯვარი",
      origin: "V ს. · ბოლნისის სიონი",
      meaning: "წრეში ჩასმული გაშლილბოლოებიანი ჯვარი — ქრისტეს სინათლე, რომელიც სამყაროს ოთხივე მხარეს ეფინება.",
      whereSeen: "ბოლნისის სიონის კედლები, საქართველოს ეროვნული სიმბოლიკა.",
    },
    en: {
      name: "Bolnisi Cross",
      origin: "5th c. · Bolnisi Sioni, Georgia",
      meaning: "A cross flared within a circle — Christ's light radiating to all four corners of creation.",
      whereSeen: "Bolnisi Sioni stonework and Georgia's national heritage.",
    },
  },
  {
    id: "grapevine-cross",
    glyph: "☨",
    category: "georgian",
    relatedNodeId: "st-nino",
    ka: {
      name: "წმინდა ნინოს ვაზის ჯვარი",
      origin: "IV ს. · მცხეთა",
      meaning: "ოდნავ დახრილი მკლავების მქონე ვაზის რტოების ჯვარი — „მე ვარ ვაზი ჭეშმარიტი“ (იოან. 15:1) და ქართული ვაზის კულტურის ერთიანობა.",
      whereSeen: "სიონის საკათედრო ტაძარი (თბილისი), ქართული ეკლესიის ემბლემა.",
    },
    en: {
      name: "St. Nino's Grapevine Cross",
      origin: "4th c. · Mtskheta, Georgia",
      meaning: "Slightly drooping arms woven from grapevine branches — linking John 15 ('I am the true vine') with Georgia's ancient viticulture.",
      whereSeen: "Sioni Cathedral in Tbilisi and across Georgian sacred art.",
    },
  },
  {
    id: "ic-xc-nika",
    glyph: "IC XC",
    category: "christogram",
    relatedNodeId: "john-damascus",
    ka: {
      name: "IC XC · NIKA",
      origin: "ბერძნული ქრისტოგრამა",
      meaning: "„იესო ქრისტე იმარჯვებს“ (Ιησούς Χριστός Νικά) — სიცოცხლისა და სიყვარულის გამარჯვება სიკვდილზე.",
      whereSeen: "სეფისკვერი, ხატები, ტაძრის კარები და ძველი ქართული მონეტები.",
    },
    en: {
      name: "IC XC · NIKA",
      origin: "Greek Christogram",
      meaning: "'Jesus Christ Conquers' — the victory of self-giving love over death.",
      whereSeen: "Eucharistic bread (Prosphora), icons, and medieval Georgian coins.",
    },
  },
  {
    id: "chi-rho",
    glyph: "☧",
    category: "christogram",
    relatedNodeId: "nicaea-325",
    ka: {
      name: "ქი-რო (ლაბარუმი)",
      origin: "II–IV სს. · კატაკომბები",
      meaning: "ბერძნული სიტყვის ΧΡΙΣΤΟΣ („ქრისტე“) პირველი ორი ასოს (Χ და Ρ) გადაკვეთა.",
      whereSeen: "ადრეული ქრისტიანული სარკოფაგები, მოზაიკები და ბაზილიკები.",
    },
    en: {
      name: "Chi-Rho (☧)",
      origin: "2nd–4th c. · Early Catacombs",
      meaning: "Interlocking Greek letters Chi (Χ) and Rho (Ρ) — the first two letters of 'Christos.'",
      whereSeen: "Early Christian mosaics, sarcophagi, and basilicas.",
    },
  },
  {
    id: "alpha-omega",
    glyph: "ΑΩ",
    category: "christogram",
    relatedNodeId: "revelation",
    ka: {
      name: "ალფა და ომეგა",
      origin: "გამოცხადება 1:8",
      meaning: "ბერძნული ანბანის პირველი და ბოლო ასოები — ღმერთი არის დროის დასაწყისიც და მიზანიც.",
      whereSeen: "პანტოკრატორის ხატები, სახარების ყდები.",
    },
    en: {
      name: "Alpha & Omega (ΑΩ)",
      origin: "Revelation 1:8",
      meaning: "First and last letters of the Greek alphabet — God encompasses the beginning and fulfillment of history.",
      whereSeen: "Christ Pantocrator icons and Gospel bindings.",
    },
  },
  {
    id: "ichthys",
    glyph: "⋊",
    category: "nature",
    relatedNodeId: "justin-martyr",
    ka: {
      name: "იქთუსი (თევზი)",
      origin: "I–II სს. · რომის კატაკომბები",
      meaning: "ბერძნული აკროსტიქი ΙΧΘΥΣ: „იესო ქრისტე, ღვთის ძე, მაცხოვარი“. დევნის დროს საიდუმლო ამოსაცნობი ნიშანი იყო.",
      whereSeen: "კატაკომბების კედლები და უძველესი ბეჭდები.",
    },
    en: {
      name: "Ichthys (Fish)",
      origin: "1st–2nd c. · Roman Catacombs",
      meaning: "Greek acronym ΙΧΘΥΣ ('Jesus Christ, Son of God, Savior') used as a quiet sign of recognition.",
      whereSeen: "Early catacomb carvings and ancient rings.",
    },
  },
  {
    id: "peacock",
    glyph: "✦",
    category: "nature",
    relatedNodeId: "irenaeus",
    ka: {
      name: "ფარშევანგი",
      origin: "ადრექრისტიანული ხელოვნება",
      meaning: "უკვდავებისა და აღდგომის უძველესი სიმბოლო (ანტიკურ ხანაში სჯეროდათ, რომ ფარშევანგის სხეული უხრწნელია).",
      whereSeen: "საქართველოს ბაზილიკების რელიეფები, ბიზანტიური მოზაიკები.",
    },
    en: {
      name: "Peacock",
      origin: "Early Christian Art",
      meaning: "Ancient symbol of immortality and Resurrection, with its starry feathers evoking heaven.",
      whereSeen: "Early Georgian relief carvings and Ravenna mosaics.",
    },
  },
  {
    id: "pelican",
    glyph: "❖",
    category: "nature",
    relatedNodeId: "aquinas",
    ka: {
      name: "პელიკანი",
      origin: "ფიზიოლოგუსი (II–IV სს.)",
      meaning: "თავგანწირული სიყვარულისა და ევქარისტიის სიმბოლო — გადმოცემით დედა პელიკანი შვილებს საკუთარი სიცოცხლით კვებავს.",
      whereSeen: "შუა საუკუნეების ტაძრების რელიეფები და ხელნაწერები.",
    },
    en: {
      name: "Pelican",
      origin: "Physiologus (2nd–4th c.)",
      meaning: "Symbol of self-giving love and the Eucharist, nourishing its young from its own heart.",
      whereSeen: "Medieval cathedral carvings and illuminated manuscripts.",
    },
  },
  {
    id: "anchor",
    glyph: "⚓",
    category: "nature",
    relatedNodeId: "hebrews",
    ka: {
      name: "ღუზა",
      origin: "ებრაელთა 6:19 · კატაკომბები",
      meaning: "იმედის სიმბოლო ქარიშხლიან ზღვაში — მისი ზედა ნაწილი ფარულად ჯვარს გამოსახავს.",
      whereSeen: "რომის კატაკომბები და ადრეული ქრისტიანული საფლავის ქვები.",
    },
    en: {
      name: "Anchor",
      origin: "Hebrews 6:19 · Catacombs",
      meaning: "Hope that steadies the soul in storms, subtly shaped like a cross.",
      whereSeen: "Early Christian epitaphs and catacombs.",
    },
  },
  {
    id: "lamb",
    glyph: "◌",
    category: "nature",
    relatedNodeId: "isa-53",
    ka: {
      name: "ღვთის კრავი (Agnus Dei)",
      origin: "ესაია 53 · იოანე 1:29",
      meaning: "უდანაშაულო, მშვიდი სიყვარული, რომელიც ძალადობას თავმდაბლობით ამარცხებს.",
      whereSeen: "საკურთხევლის მოზაიკები და ლიტურგიული ჭურჭელი.",
    },
    en: {
      name: "Lamb of God (Agnus Dei)",
      origin: "Isaiah 53 · John 1:29",
      meaning: "Gentle, innocent love overcoming violence from within.",
      whereSeen: "Sanctuary mosaics and liturgical vessels.",
    },
  },
  {
    id: "gold-background",
    glyph: "◈",
    category: "iconography",
    relatedNodeId: "john-damascus",
    ka: {
      name: "ოქროს ფონი ხატზე",
      origin: "ბიზანტიურ-ქართული ხატწერა",
      meaning: "არა ფუფუნება, არამედ „შეუქმნელი ნათელი“ (თაბორის სინათლე) — მარადიულობა, სადაც ჩრდილი აღარ არსებობს.",
      whereSeen: "გელათის მოზაიკა, ხახულის კარედი, კლასიკური ხატები.",
    },
    en: {
      name: "Gold Leaf Background",
      origin: "Byzantine & Georgian Iconography",
      meaning: "Not luxury, but Uncreated Light — eternity where no shadow falls.",
      whereSeen: "Gelati apse mosaic, Khakhuli Triptych, classical icons.",
    },
  },
  {
    id: "lapis-blue",
    glyph: "◉",
    category: "georgian",
    relatedNodeId: "rustaveli",
    ka: {
      name: "ლაპის-ლაზულის ცისფერი",
      origin: "XII–XIII სს. · ყინწვისი, გელათი",
      meaning: "ციური სიწმინდისა და ღვთაებრივი საიდუმლოს ფერი — ავღანეთიდან ჩამოტანილი ძვირფასი მინერალი.",
      whereSeen: "ყინწვისის მთავარანგელოზის ფრესკა.",
    },
    en: {
      name: "Lapis Lazuli Ultramarine",
      origin: "12th–13th c. · Kintsvisi, Gelati",
      meaning: "Color of heavenly transcendence and stillness, ground from precious Afghan lapis lazuli.",
      whereSeen: "The Kintsvisi Archangel fresco.",
    },
  },
  {
    id: "pantocrator-hand",
    glyph: "✋",
    category: "iconography",
    relatedNodeId: "chalcedon-451",
    ka: {
      name: "კურთხევის თითების წყობა",
      origin: "ქალკედონის თეოლოგია",
      meaning: "ხატზე ქრისტეს თითები გამოსახავს ასოებს IC XC, ხოლო სამი შეერთებული თითი — სამებას, ორი აღმართული — ქრისტეს ორ ბუნებას.",
      whereSeen: "სინას პანტოკრატორი, ტაძრის გუმბათები.",
    },
    en: {
      name: "Pantocrator Blessing Gesture",
      origin: "Chalcedonian Iconography",
      meaning: "Christ's fingers spell 'IC XC' while uniting three fingers (Trinity) and two (His divine & human natures).",
      whereSeen: "Sinai Pantocrator icon and church domes.",
    },
  },
  {
    id: "halo",
    glyph: "◯",
    category: "iconography",
    relatedNodeId: "palamas",
    ka: {
      name: "შარავანდედი (ნიმბი)",
      origin: "IV საუკუნიდან",
      meaning: "შინაგანი სინათლე და მადლი, რომელიც წმინდანის სახიდან გამოდის; ქრისტეს ნიმბში ყოველთვის ჯვარი და ასოები Ο ΩΝ („მყოფი“) წერია.",
      whereSeen: "ყველა ხატი და ფრესკა.",
    },
    en: {
      name: "Halo (Nimbus)",
      origin: "4th Century Onward",
      meaning: "Radiant inner grace; Christ's halo uniquely holds a cross inscribed with Ο ΩΝ ('He Who Is').",
      whereSeen: "Icons and church frescoes.",
    },
  },
  {
    id: "evangelist-angel",
    glyph: "Ⅰ",
    category: "iconography",
    relatedNodeId: "matthew-sermon",
    ka: {
      name: "ანგელოზი (მათე მახარებელი)",
      origin: "ეზეკიელი 1 · გამოცხადება 4",
      meaning: "მათეს სახარება იწყება ქრისტეს ადამიანური გენეალოგიით — ამიტომ მისი სიმბოლო ადამიანის სახის მქონე ანგელოზია.",
      whereSeen: "სახარების ყდები, ტაძრის აფრები (გუმბათქვეშა კუთხეები).",
    },
    en: {
      name: "Winged Man / Angel (Matthew)",
      origin: "Ezekiel 1 · Revelation 4",
      meaning: "Matthew opens with Christ's human genealogy, highlighting the Incarnation.",
      whereSeen: "Cathedral pendentives beneath the dome and Gospel covers.",
    },
  },
  {
    id: "evangelist-lion",
    glyph: "Ⅱ",
    category: "iconography",
    relatedNodeId: "mark",
    ka: {
      name: "ფრთოსანი ლომი (მარკოზ მახარებელი)",
      origin: "ეზეკიელი 1 · მარკოზი 1:3",
      meaning: "მარკოზის სახარება იწყება უდაბნოში მღაღადებელი ხმით — სამეფო გამბედაობისა და აღდგომის სიმბოლო.",
      whereSeen: "ვენეციის სან-მარკო, ქართული ოთხთავების მინიატურები.",
    },
    en: {
      name: "Winged Lion (Mark)",
      origin: "Ezekiel 1 · Mark 1:3",
      meaning: "Mark begins with a voice crying in the wilderness — symbol of royal courage and Resurrection.",
      whereSeen: "Georgian illuminated Gospels and St. Mark's Basilica.",
    },
  },
  {
    id: "evangelist-ox",
    glyph: "Ⅲ",
    category: "iconography",
    relatedNodeId: "luke",
    ka: {
      name: "ფრთოსანი ხარი (ლუკა მახარებელი)",
      origin: "ეზეკიელი 1 · ლუკა 1:5",
      meaning: "ლუკა იწყებს ტაძარში ზაქარიას მსახურებით — ხარი მსახურების, მოთმინებისა და მსხვერპლის სიმბოლოა.",
      whereSeen: "გელათისა და ჯრუჭის ოთხთავები.",
    },
    en: {
      name: "Winged Ox (Luke)",
      origin: "Ezekiel 1 · Luke 1:5",
      meaning: "Luke opens in the Jerusalem Temple — the ox symbolizes humble service and sacrifice.",
      whereSeen: "Gelati and Jruchi Gospel miniatures.",
    },
  },
  {
    id: "evangelist-eagle",
    glyph: "Ⅳ",
    category: "iconography",
    relatedNodeId: "john-1",
    ka: {
      name: "არწივი (იოანე მახარებელი)",
      origin: "ეზეკიელი 1 · იოანე 1:1",
      meaning: "იოანეს სახარება არწივივით მაღლა ადის — პირდაპირ მარადიული ლოგოსის სიმაღლიდან იწყებს.",
      whereSeen: "გუმბათქვეშა ფრესკები და ოთხთავების დასაწყისი.",
    },
    en: {
      name: "Eagle (John)",
      origin: "Ezekiel 1 · John 1:1",
      meaning: "John's Gospel soars straight to the eternal Logos, gazing directly into divine light.",
      whereSeen: "Dome pendentives and illuminated Gospel prologues.",
    },
  },
  {
    id: "dove",
    glyph: "🕊",
    category: "nature",
    relatedNodeId: "gen-1",
    ka: {
      name: "მტრედი",
      origin: "დაბადება 8 · მათე 3:16",
      meaning: "ნოეს კიდობნის ზეთისხილის რტო და ნათლისღებაზე სულიწმინდის გარდამოსვლა — მშვიდობისა და ახალი სიცოცხლის ნიშანი.",
      whereSeen: "ნათლისღების ხატები და სანათლავები.",
    },
    en: {
      name: "Dove",
      origin: "Genesis 8 · Matthew 3:16",
      meaning: "Peace after Noah's flood and the Holy Spirit descending at Christ's Baptism.",
      whereSeen: "Theophany icons and baptisteries.",
    },
  },
  {
    id: "burning-bush",
    glyph: "✹",
    category: "georgian",
    relatedNodeId: "exodus",
    ka: {
      name: "შეუწველი მაყვლოვანი",
      origin: "გამოსვლა 3 · სინას მთა",
      meaning: "ცეცხლი, რომელიც ბუჩქს არ წვავს — ღმერთის მყოფობა, რომელიც ადამიანს კი არ ანადგურებს, არამედ ანათებს (ღვთისმშობლის წინასახე).",
      whereSeen: "სინას მთის მონასტერი, ქართული ღვთისმშობლის ხატები.",
    },
    en: {
      name: "The Burning Bush",
      origin: "Exodus 3 · Mount Sinai",
      meaning: "Fire that illuminates without consuming — classic symbol of God's presence and Mary the Theotokos.",
      whereSeen: "Mount Sinai Monastery and icons of the Theotokos.",
    },
  },
];

/**
 * 3. Four-Gospel Harmony Table — 20 Landmark Events
 */
export const GOSPEL_HARMONY_EVENTS: GospelHarmonyEvent[] = [
  { order: 1, category: "unique", matthew: "—", mark: "—", luke: "—", john: "1:1–18", relatedNodeId: "john-1",
    ka: { event: "მარადიული ლოგოსის პროლოგი", meaning: "მხოლოდ იოანე იწყებს კოსმიური სიმაღლიდან: „პირველითგან იყო სიტყვა“." },
    en: { event: "Prologue of the Eternal Logos", meaning: "Unique to John — opens before time with the Word becoming flesh." } },
  { order: 2, category: "unique", matthew: "1:18–2:23", mark: "—", luke: "1:26–2:40", john: "—", relatedNodeId: "luke",
    ka: { event: "ხარება და ქრისტეშობა", meaning: "მათე მოგვითხრობს მოგვების ამბავს, ლუკა — გაბრიელის ხარებასა და მწყემსებს." },
    en: { event: "Annunciation & Nativity", meaning: "Matthew narrates the Magi; Luke preserves the Annunciation and shepherds." } },
  { order: 3, category: "all4", matthew: "3:13–17", mark: "1:9–11", luke: "3:21–22", john: "1:29–34", relatedNodeId: "mark",
    ka: { event: "იესოს ნათლისღება იორდანეში", meaning: "ოთხივე სახარების დასაწყისი წერტილი — სამების გამოცხადება." },
    en: { event: "Baptism in the Jordan", meaning: "Shared across all four Gospels as the opening of Jesus' public ministry." } },
  { order: 4, category: "synoptic", matthew: "4:1–11", mark: "1:12–13", luke: "4:1–13", john: "—", relatedNodeId: "deuteronomy",
    ka: { event: "გამოცდა უდაბნოში", meaning: "იესო უარყოფს პოლიტიკურ ძალაუფლებასა და სანახაობას („არა მხოლოდ პურით“)." },
    en: { event: "Temptation in the Wilderness", meaning: "Jesus rejects political coercion and spectacle, answering from Deuteronomy." } },
  { order: 5, category: "unique", matthew: "—", mark: "—", luke: "—", john: "2:1–11", relatedNodeId: "john-1",
    ka: { event: "კანას ქორწილის სასწაული", meaning: "პირველი სასწაული — სიხარულისა და ქორწინების კურთხევა." },
    en: { event: "Wedding at Cana", meaning: "John's first sign — blessing human joy, celebration, and hospitality." } },
  { order: 6, category: "synoptic", matthew: "5:1–7:29", mark: "—", luke: "6:20–49", john: "—", relatedNodeId: "matthew-sermon",
    ka: { event: "მთაზე ქადაგება და ნეტარებანი", meaning: "ქრისტიანული ეთიკის გული: მშვიდობისმყოფელნი, პატიება და მტრის სიყვარული." },
    en: { event: "Sermon on the Mount & Beatitudes", meaning: "Heart of Christian ethics: mercy, peacemaking, and loving enemies." } },
  { order: 7, category: "unique", matthew: "—", mark: "—", luke: "—", john: "4:1–42", relatedNodeId: "john-1",
    ka: { event: "საუბარი სამარიელ ქალთან", meaning: "ჭასთან საუბარი „ცოცხალ წყალზე“ — ყველა სოციალური ბარიერის დარღვევა." },
    en: { event: "Woman at the Well (Samaria)", meaning: "Dialogue on 'living water' breaking ethnic, religious, and gender barriers." } },
  { order: 8, category: "synoptic", matthew: "8:23–27", mark: "4:35–41", luke: "8:22–25", john: "—", relatedNodeId: "mark",
    ka: { event: "ქარიშხლის დაცხრობა გალილეის ზღვაზე", meaning: "„რატომ გეშინიათ?“ — შინაგანი სიმშვიდე ქაოსის შუაგულში." },
    en: { event: "Calming the Storm", meaning: "'Why are you afraid?' — peace at the center of chaos." } },
  { order: 9, category: "all4", matthew: "14:13–21", mark: "6:30–44", luke: "9:10–17", john: "6:1–15", relatedNodeId: "luke",
    ka: { event: "5000 კაცის დაპურება", meaning: "ერთადერთი სასწაული (აღდგომამდე), რომელიც ოთხივე სახარებაშია — გაზიარებისა და ევქარისტიის წინასახე." },
    en: { event: "Feeding of the Five Thousand", meaning: "The only pre-Resurrection miracle in all four Gospels — foreshadowing the Eucharist." } },
  { order: 10, category: "synoptic", matthew: "17:1–9", mark: "9:2–8", luke: "9:28–36", john: "—", relatedNodeId: "palamas",
    ka: { event: "ფერისცვალება თაბორის მთაზე", meaning: "მოსე და ელია ქრისტეს გვერდით; წმ. გრიგოლ პალამას შეუქმნელი ნათლის საფუძველი." },
    en: { event: "Transfiguration on Mount Tabor", meaning: "Moses and Elijah appear in radiant light — core of Palamite theology." } },
  { order: 11, category: "unique", matthew: "—", mark: "—", luke: "10:25–37", john: "—", relatedNodeId: "luke",
    ka: { event: "კეთილი სამარიელის იგავი", meaning: "მხოლოდ ლუკასთან: მოყვასი არის ნებისმიერი, ვისაც ჩვენი დახმარება სჭირდება." },
    en: { event: "Parable of the Good Samaritan", meaning: "Unique to Luke: defines 'neighbor' through active compassion." } },
  { order: 12, category: "unique", matthew: "—", mark: "—", luke: "15:11–32", john: "—", relatedNodeId: "luke",
    ka: { event: "უძღები შვილის იგავი", meaning: "მხოლოდ ლუკასთან: მამა, რომელიც შორიდანვე გარბის დაკარგული შვილის შესახვედრად." },
    en: { event: "Parable of the Prodigal Son", meaning: "Unique to Luke: the father running to embrace his returning child." } },
  { order: 13, category: "unique", matthew: "—", mark: "—", luke: "—", john: "11:1–44", relatedNodeId: "john-1",
    ka: { event: "ლაზარეს აღდგინება და „იესომ იტირა“", meaning: "მხოლოდ იოანესთან: ბიბლიის უმოკლესი მუხლი („იესომ იტირა“) — ღმერთის ცრემლი მეგობრისთვის." },
    en: { event: "Raising of Lazarus ('Jesus Wept')", meaning: "Unique to John: God sharing human grief before conquering death." } },
  { order: 14, category: "all4", matthew: "21:1–11", mark: "11:1–10", luke: "19:28–40", john: "12:12–19", relatedNodeId: "matthew-sermon",
    ka: { event: "იერუსალიმში შესვლა (ბზობა)", meaning: "ოთხივე სახარებაში: მშვიდობის მეფე შემოდის სახედრით." },
    en: { event: "Triumphal Entry (Palm Sunday)", meaning: "All four Gospels: the King of Peace enters Jerusalem in humility." } },
  { order: 15, category: "unique", matthew: "—", mark: "—", luke: "—", john: "13:1–17", relatedNodeId: "philippians-2",
    ka: { event: "ფეხთა ბანა და ახალი მცნება", meaning: "მხოლოდ იოანესთან: მასწავლებელი მსახურად იხრება მოწაფეების წინაშე." },
    en: { event: "Washing the Disciples' Feet", meaning: "Unique to John: leadership redefined as humble service." } },
  { order: 16, category: "all4", matthew: "26:26–29", mark: "14:22–25", luke: "22:14–20", john: "13–17", relatedNodeId: "chrysostom",
    ka: { event: "საიდუმლო სერობა", meaning: "ევქარისტიის დაწესება და იოანეს 17-ე თავის დიდი ლოცვა ერთობისთვის." },
    en: { event: "The Last Supper", meaning: "Institution of the Eucharist and Jesus' prayer for human unity." } },
  { order: 17, category: "all4", matthew: "26:36–46", mark: "14:32–42", luke: "22:39–46", john: "18:1–11", relatedNodeId: "maximus",
    ka: { event: "გეთსიმანიის ბაღის ლოცვა", meaning: "ადამიანური თავისუფალი ნების მწვერვალი (წმ. მაქსიმე აღმსარებლის მთავარი ტექსტი)." },
    en: { event: "Prayer in Gethsemane", meaning: "Harmony of human free will with divine love." } },
  { order: 18, category: "all4", matthew: "27:32–56", mark: "15:21–41", luke: "23:26–49", john: "19:17–37", relatedNodeId: "isa-53",
    ka: { event: "ჯვარცმა გოლგოთაზე", meaning: "ოთხივე სახარების კულმინაცია: „მამაო, მიუტევე ამათ“." },
    en: { event: "Crucifixion at Golgotha", meaning: "Climax of all four Gospels: answering violence with forgiveness." } },
  { order: 19, category: "all4", matthew: "28:1–10", mark: "16:1–8", luke: "24:1–12", john: "20:1–18", relatedNodeId: "corinthians-13",
    ka: { event: "ცარიელი საფლავი და აღდგომა", meaning: "ოთხივე სახარებაში პირველი მოწმეები მენელსაცხებლე დედები არიან." },
    en: { event: "Empty Tomb & Resurrection", meaning: "In all four Gospels, women are the very first witnesses of Easter." } },
  { order: 20, category: "all4", matthew: "28:16–20", mark: "16:15–19", luke: "24:44–53", john: "21:1–25", relatedNodeId: "paul-athens",
    ka: { event: "გამოცხადებანი და ამაღლება", meaning: "„მე თქვენთან ვარ ყოველდღე“ — მოციქულების გაგზავნა მთელ მსოფლიოში." },
    en: { event: "Great Commission & Ascension", meaning: "'I am with you always' — launching a global message of peace." } },
];
