export interface GospelParable {
  id: string;
  number: string;
  ref: string;
  relatedNodeId: string;
  ka: {
    title: string;
    story: string;
    shock: string;
    echo: string;
    today: string;
  };
  en: {
    title: string;
    story: string;
    shock: string;
    echo: string;
    today: string;
  };
}

export interface MisunderstoodPhrase {
  id: string;
  number: string;
  ref: string;
  originalTerm?: string;
  ka: {
    phrase: string;
    misreading: string;
    context: string;
  };
  en: {
    phrase: string;
    misreading: string;
    context: string;
  };
}

export interface PrayerLine {
  number: string;
  greekTerm: string;
  ka: {
    line: string;
    meaning: string;
    fatherEcho: string;
  };
  en: {
    line: string;
    meaning: string;
    fatherEcho: string;
  };
}

export interface GeorgianMasterpiece {
  id: string;
  century: string;
  relatedNodeId: string;
  ka: {
    title: string;
    author: string;
    coreIdea: string;
    whyGlobal: string;
  };
  en: {
    title: string;
    author: string;
    coreIdea: string;
    whyGlobal: string;
  };
}

export interface ReflectionPair {
  id: string;
  ka: {
    theme: string;
    scriptureQuote: string;
    scriptureRef: string;
    thinkerQuote: string;
    thinkerName: string;
    bridge: string;
  };
  en: {
    theme: string;
    scriptureQuote: string;
    scriptureRef: string;
    thinkerQuote: string;
    thinkerName: string;
    bridge: string;
  };
}

export const GOSPEL_PARABLES: GospelParable[] = [
  {
    id: "prodigal-son",
    number: "01",
    ref: "ლუკა 15:11–32",
    relatedNodeId: "augustine",
    ka: {
      title: "უძღები შვილი და ორი ძმა",
      story: "უმცროსი ვაჟი მემკვიდრეობას ფლანგავს და გაღატაკებული ბრუნდება; მამა შორიდანვე ხედავს, გარბის და ეხვევა. უფროსი, „წესიერი“ ძმა კი გაბრაზებულია და ნადიმზე შესვლაზე უარს ამბობს.",
      shock: "ძველ აღმოსავლეთში ღირსეული უხუცესი მამაკაცი არასოდეს გარბოდა — მამის სირბილი I საუკუნის მსმენელისთვის შოკისმომგვრელი თავმდაბლობა იყო.",
      echo: "რემბრანდტის ცნობილ ტილოზე მამას ერთი ხელი მამაკაცური აქვს, მეორე — დედობრივი; იგავი ერთდროულად აკრიტიკებს უპასუხისმგებლობასაც და ცივ მორალიზმსაც.",
      today: "სახლში დაბრუნება ნებისმიერ წერტილში შეიძლება — მაგრამ არც საკუთარი „სისწორით“ გაბრაზებაა სიყვარული.",
    },
    en: {
      title: "The Prodigal Son & Two Brothers",
      story: "A younger son squanders his inheritance and returns broken; his father runs to embrace him. The dutiful older brother grows bitter and refuses to join the feast.",
      shock: "In the ancient Near East, a dignified patriarch never ran in public — the father's sprint shocked 1st-century listeners as radical humility.",
      echo: "In Rembrandt's painting, the father's two hands are subtly male and female; the story confronts both reckless rebellion and cold moralism.",
      today: "Homecoming is always open — yet resentful self-righteousness can keep you just as far from joy.",
    },
  },
  {
    id: "good-samaritan",
    number: "02",
    ref: "ლუკა 10:25–37",
    relatedNodeId: "levinas",
    ka: {
      title: "კეთილი სამარიელი",
      story: "გაძარცვულ და დაჭრილ მგზავრს რელიგიური მოღვაწეები გვერდს უვლიან, ხოლო უცხოელი სამარიელი ჩერდება, ჭრილობებს უხვევს და სასტუმროს ხარჯსაც იხდის.",
      shock: "სამარიელები იმ დროის იუდეველებისთვის ყველაზე მიუღებელი „უცხოები“ იყვნენ — იესომ გმირად სწორედ ის აირჩია, ვისაც არავინ ელოდა.",
      echo: "ემანუელ ლევინასი სწორედ აქ ხედავს ეთიკის სათავეს: სხვა ადამიანის დაუცველი სახე შენს სტატუსზე და იდენტობაზე მაღლა დგას.",
      today: "კითხვა ის კი არ არის „ვინ არის ჩემი მოყვასი?“, არამედ „ვისთვის გავხდი მე მოყვასი დღეს?“",
    },
    en: {
      title: "The Good Samaritan",
      story: "Religious officials walk past a beaten traveler, while a despised outsider stops, binds his wounds, and pays for his recovery.",
      shock: "Samaritans were bitter ethnic and religious outsiders — casting a Samaritan as the moral hero turned every social prejudice upside down.",
      echo: "Emmanuel Levinas echoes this core insight: the vulnerable face of another human outranks every tribal boundary.",
      today: "The real question is not 'Who qualifies as my neighbor?' but 'Whose neighbor am I willing to become today?'",
    },
  },
  {
    id: "sower",
    number: "03",
    ref: "მარკოზი 4:1–20",
    relatedNodeId: "evagrius",
    ka: {
      title: "მთესველი და ოთხი ნიადაგი",
      story: "მთესველი თესლს უხვად ფანტავს: ზოგი გზაზე ვარდება, ზოგი ქვაზე, ზოგი ეკლებში (საზრუნავებში), ზოგი კი კარგ მიწაზე და ასმაგ ნაყოფს იძლევა.",
      shock: "ჩვეულებრივი გლეხი ასე „უყაირათოდ“ არ თესავდა — მთესველი არ ზოგავს სიტყვას და ყველას თანაბარ შანსს აძლევს.",
      echo: "ევაგრე პონტოელი „ეკლებს“ ყურადღების გაფანტვასა და შფოთვას (აკედიას) უკავშირებს — სიტყვა იქ ხარობს, სადაც შინაგანი სივრცე გაწმენდილია.",
      today: "ერთი და იგივე სიმართლე სხვადასხვანაირად მოქმედებს იმის მიხედვით, რამდენად გახსნილი და მშვიდია ჩვენი ყურადღება.",
    },
    en: {
      title: "The Sower & Four Soils",
      story: "A sower scatters seed generously across path, rock, thorns, and fertile soil — only the open ground yields an abundant harvest.",
      shock: "No cautious farmer wasted seed on rocky ground; the sower's extravagance shows grace offered without stingy calculation.",
      echo: "Evagrius Ponticus linked the 'thorns' to anxious distraction (acedia) — truth takes root where inner attention is cleared.",
      today: "The same truth lands differently depending on how hurried or open our inner soil is.",
    },
  },
  {
    id: "talents",
    number: "04",
    ref: "მათე 25:14–30",
    relatedNodeId: "maximus",
    ka: {
      title: "ტალანტების იგავი",
      story: "სამ მსახურს სხვადასხვა რაოდენობის ოქრო (ტალანტი) ეძლევა; ორი მას საქმეში აბრუნებს და ამრავლებს, მესამე კი შიშის გამო მიწაში მარხავს.",
      shock: "სწორედ ამ იგავიდან შევიდა თანამედროვე ენებში სიტყვა „ტალანტი“ (ნიჭი) — თავდაპირველად ის მხოლოდ წონისა და ფულის ერთეული იყო!",
      echo: "მესამე მსახურის შეცდომა სიზარმაცეზე მეტად შიში იყო — როცა ღმერთსა და სამყაროს მკაცრ ზედამხედველად აღიქვამ, შემოქმედება კვდება.",
      today: "შენი ნიჭი და დრო შიშისგან დასამალი კი არა, სხვების სასიკეთოდ გასამრავლებელი საჩუქარია.",
    },
    en: {
      title: "The Parable of the Talents",
      story: "Three servants receive different sums ('talents'); two invest and multiply them, while the third buries his in the ground out of fear.",
      shock: "The modern word 'talent' (creative gift) entered European languages directly from this parable — originally it was just a heavy unit of currency!",
      echo: "The third servant's real tragedy is fear: when you view life as a harsh trap, creativity freezes.",
      today: "Your abilities are meant to be risked in service and creation, never buried under fear of failure.",
    },
  },
  {
    id: "pharisee-tax-collector",
    number: "05",
    ref: "ლუკა 18:9–14",
    relatedNodeId: "dostoevsky",
    ka: {
      title: "ფარისეველი და მეზვერე",
      story: "ტაძარში ორი კაცი ლოცულობს: პირველი თავის სისწორეს ითვლის და სხვას ზემოდან უყურებს; მეორე კი შორს დგას და მხოლოდ ამბობს — „ღმერთო, მილხინე მე ცოდვილსა“.",
      shock: "მეზვერეები რომაელთა გადასახადის ამკრეფები და საზოგადოებისგან მოძულებულები იყვნენ; იესო კი სწორედ მის გულწრფელობას ამართლებს.",
      echo: "აქედან დაიბადა აღმოსავლური ქრისტიანობის „იესოს ლოცვა“ — არა სიტყვამრავლობა, არამედ წამიერი, სრული გულწრფელობა.",
      today: "საკუთარი თავის სხვასთან შედარება გვაბრმავებს; სიმართლე კი თავმდაბლობით იწყება.",
    },
    en: {
      title: "The Pharisee & the Tax Collector",
      story: "Two men pray in the Temple: one lists his virtues while despising others; the other stands far off and whispers, 'God, be merciful to me.'",
      shock: "Tax collectors were despised collaborators — yet Jesus declares the honest outsider closer to truth than the proud insider.",
      echo: "This single prayer birthed the Eastern Christian 'Jesus Prayer' — stripping away performance in favor of total honesty.",
      today: "Comparing yourself above others blinds the heart; real growth begins with quiet honesty.",
    },
  },
  {
    id: "mustard-seed",
    number: "06",
    ref: "მათე 13:31–32",
    relatedNodeId: "basil-great",
    ka: {
      title: "მდოგვის მარცვალი",
      story: "ყველაზე პატარა მარცვალი, რომელიც მიწაში თითქმის არ ჩანს, იზრდება ისე, რომ მის ტოტებში ჩიტები იბუდებენ.",
      shock: "იმპერიების ეპოქაში ხალხი გიგანტურ კედარსა და პოლიტიკურ ძალას ელოდა — იესომ კი ღვთის სასუფეველი ჩუმ, პატარა მარცვალს შეადარა.",
      echo: "ბასილი დიდის პატარა საავადმყოფო და სინას მთის ერთი გადამწერი ბერი ასევე პატარა მარცვლები იყვნენ, რომლებმაც საუკუნეები შეცვალეს.",
      today: "დიდი ცვლილებები თითქმის ყოველთვის შეუმჩნეველი, ყოველდღიური ერთგულებით იწყება.",
    },
    en: {
      title: "The Mustard Seed",
      story: "A tiny, almost invisible seed grows quietly until birds find shelter in its branches.",
      shock: "Listeners expected a mighty imperial cedar; Jesus compared God's kingdom to a humble garden shrub.",
      echo: "Basil's first hospital and a lone scribe on Mount Sinai began just like that — quiet seeds that outlasted empires.",
      today: "Lasting transformation rarely starts with spectacle; it begins with small, steady faithfulness.",
    },
  },
  {
    id: "lost-sheep",
    number: "07",
    ref: "ლუკა 15:3–7",
    relatedNodeId: "gregory-nyssa",
    ka: {
      title: "დაკარგული ცხვარი (99 და 1)",
      story: "მწყემსი 99 უსაფრთხო ცხვარს ტოვებს და მიდის იმ ერთადერთის მოსაძებნად, რომელიც დაიკარგა — პოვნისას კი მეგობრებს სიხარულის გასაზიარებლად უხმობს.",
      shock: "ეკონომიკური ლოგიკით 99%-ის შენარჩუნება იდეალური შედეგია; სახარების ლოგიკით კი არც ერთი პიროვნება არ არის „სტატისტიკური დანაკარგი“.",
      echo: "გრიგოლ ნოსელი ამ იგავს ადამიანის უნიკალურობას უკავშირებს: ყოველი პიროვნება მთელ სამყაროს უდრის.",
      today: "ადამიანის ღირსება არასოდეს იზომება უმრავლესობის სტატისტიკით — თითოეული ადამიანი შეუცვლელია.",
    },
    en: {
      title: "The Lost Sheep (99 & 1)",
      story: "A shepherd leaves ninety-nine safe sheep to search for the single lost one — and celebrates with friends when it is found.",
      shock: "By cold efficiency, 99% is a triumph; in the Gospel, no single human being is ever acceptable collateral loss.",
      echo: "Gregory of Nyssa reads this as the charter of personhood: one unrepeatable person matters as much as a whole cosmos.",
      today: "Human worth is never reduced to statistics — every single person is irreplaceable.",
    },
  },
];

export const MISUNDERSTOOD_PHRASES: MisunderstoodPhrase[] = [
  {
    id: "eye-for-eye",
    number: "01",
    ref: "გამოსვლა 21:24 · მათე 5:38",
    originalTerm: "Lex Talionis",
    ka: {
      phrase: "„თვალი თვალის წილ“",
      misreading: "ხშირად ჰგონიათ, რომ ეს სასტიკი შურისძიებისკენ მოწოდებაა.",
      context: "უძველეს სამყაროში ერთ წყენაზე მთელ გვარს ანადგურებდნენ. ეს კანონი სინამდვილეში იყო შურისძიების მაქსიმალური ზღვარი („არა იმაზე მეტი, ვიდრე ზიანია“), რომელიც შემდეგ იესომ პატიებით სრულად გადალახა.",
    },
    en: {
      phrase: "'An eye for an eye'",
      misreading: "Often assumed to be an endorsement of cruel personal revenge.",
      context: "In the ancient world, one insult triggered blood feuds wiping out whole clans. This law was actually a strict ceiling limiting retaliation to proportionality — which Jesus later transcended with forgiveness.",
    },
  },
  {
    id: "vanity",
    number: "02",
    ref: "ეკლესიასტე 1:2",
    originalTerm: "הֶבֶל (Hevel)",
    ka: {
      phrase: "„ამაოება ამაოებათა“",
      misreading: "ხშირად ესმით როგორც ნიჰილიზმი — „არაფერს აზრი არ აქვს“.",
      context: "ებრაული სიტყვა Hevel ნიშნავს „ორთქლს“, „ამოსუნთქვას“ ან „ნისლს“. ეკლესიასტე ამბობს, რომ ცხოვრება ხელით დაუჭერელი და წამიერია — ამიტომაც უნდა დავაფასოთ ყოველი წამი და სიყვარული, და არა მხოლოდ ქონების დაგროვება.",
    },
    en: {
      phrase: "'Vanity of vanities'",
      misreading: "Often read as bleak nihilism — 'nothing in life matters.'",
      context: "The Hebrew word Hevel literally means 'vapor,' 'mist,' or 'breath.' Ecclesiastes means life is fleeting and impossible to hoard — inviting us to cherish each present gift rather than chase illusions.",
    },
  },
  {
    id: "poor-in-spirit",
    number: "03",
    ref: "მათე 5:3",
    originalTerm: "Πτωχοὶ τῷ πνεύματι",
    ka: {
      phrase: "„ნეტარ არიან გლახაკნი სულითა“",
      misreading: "ხშირად შეცდომით აკავშირებენ უვიცობასთან ან ინტელექტის ნაკლებობასთან.",
      context: "სინამდვილეში ნიშნავს შინაგან თავმდაბლობასა და გახსნილობას — იმ ადამიანს, ვინც არ ფიქრობს, რომ „უკვე ყველაფერი იცის“ და ამპარტავნებით არ იკეტება (ზუსტად სოკრატეს სიფხიზლის მსგავსად).",
    },
    en: {
      phrase: "'Blessed are the poor in spirit'",
      misreading: "Often misread as praising ignorance or lack of intelligence.",
      context: "It actually names inner humility and openness — refusing smug self-sufficiency so you remain able to receive wisdom, grace, and wonder.",
    },
  },
  {
    id: "judge-not",
    number: "04",
    ref: "მათე 7:1–5",
    originalTerm: "Μὴ κρίνετε",
    ka: {
      phrase: "„ნუ განიკითხავთ“",
      misreading: "ხანდახან ესმით როგორც „სიმართლე და ტყუილი საერთოდ არ უნდა გაარჩიო“.",
      context: "იქვე, 2 წინადადებით ქვემოთ, იესო საუბრობს საკუთარ თვალში დირესა და სხვის თვალში ბეწვზე: აკრძალულია არა კრიტიკული აზროვნება, არამედ ფარისევლური, ზემოდან ყურება და ადამიანის საბოლოოდ ჩამოწერა.",
    },
    en: {
      phrase: "'Judge not'",
      misreading: "Sometimes taken to mean abandoning discernment between truth and harm.",
      context: "Two sentences later, Jesus mentions the plank in your own eye: he rejects hypocritical condemnation and writing people off, not honest moral discernment.",
    },
  },
  {
    id: "turn-other-cheek",
    number: "05",
    ref: "მათე 5:39",
    originalTerm: "Στρέψον αὐτῷ καὶ τὴν ἄλλην",
    ka: {
      phrase: "„მიუშვირე მეორე ლოყაც“",
      misreading: "ხშირად აღიქმება როგორც მონური მორჩილება და უსამართლობის უსიტყვო ატანა.",
      context: "ისტორიულ კონტექსტში მარჯვენა ლოყაზე გარტყმა ხელის ზურგით დამცირება იყო (ბატონის მიერ მსახურისთვის). მეორე ლოყის მიშვერა არაძალადობრივი ღირსების ჟესტი იყო: „შენ ვერ მაიძულებ, დავეცე შენს დონეზე“ (ამ პრინციპმა შთააგონა განდი და მარტინ ლუთერ კინგი).",
    },
    en: {
      phrase: "'Turn the other cheek'",
      misreading: "Often mistaken for passive doormat submission to abuse.",
      context: "A backhand slap on the right cheek was a Roman-era gesture of dominance over an inferior. Offering the left cheek was courageous nonviolent dignity — refusing both retaliation and humiliation (inspiring Gandhi and MLK).",
    },
  },
  {
    id: "render-to-caesar",
    number: "06",
    ref: "მარკოზი 12:17",
    originalTerm: "Τὰ Καίσαρος Καίσαρι",
    ka: {
      phrase: "„მიეცით კეისარს კეისრისა“",
      misreading: "ხშირად იყენებენ სახელმწიფოსადმი ბრმა მორჩილების გასამართლებლად.",
      context: "იესომ მონეტაზე იკითხა: „ვისი ხატია ზედ?“ — კეისრის. მონეტა კეისარს ეკუთვნის, მაგრამ ადამიანი ღვთის ხატია (დაბ. 1:27) — ანუ არც ერთ სახელმწიფოს და იმპერიას არ ეკუთვნის ადამიანის სინდისი!",
    },
    en: {
      phrase: "'Render to Caesar what is Caesar's'",
      misreading: "Often quoted to justify blind obedience to state power.",
      context: "Jesus asked whose image was on the coin: Caesar's. Give Caesar his metal — because humans bear God's image (Gen 1:27), meaning no empire ever owns a human conscience.",
    },
  },
  {
    id: "money-root",
    number: "07",
    ref: "1 ტიმოთე 6:10",
    originalTerm: "Φιλαργυρία",
    ka: {
      phrase: "„ფული ყველა ბოროტების ფესვია“",
      misreading: "ხშირად ციტირებენ არასწორად, თითქოს მატერიალური კეთილდღეობა თავისთავად ცუდია.",
      context: "ორიგინალში წერია არა „ფული“, არამედ „ვერცხლისმოყვარეობა“ (Philargyria — ფულზე მიჯაჭვულობა და გაღმერთება). ფული ინსტრუმენტია; პრობლემა მაშინ ჩნდება, როცა ის ადამიანის ბატონი ხდება.",
    },
    en: {
      phrase: "'Money is the root of all evil'",
      misreading: "Frequently misquoted as condemning all wealth or material prosperity.",
      context: "The Greek text actually says 'the love of money' (Philargyria — obsessive attachment). Money is a tool; harm begins when greed replaces human love.",
    },
  },
  {
    id: "meek-inherit",
    number: "08",
    ref: "მათე 5:5",
    originalTerm: "Πραεῖς (Praeis)",
    ka: {
      phrase: "„ნეტარ არიან თვინიერნი“",
      misreading: "თანამედროვე ყურისთვის „თვინიერი“ ხშირად სუსტს ან უხერხემლოს ნიშნავს.",
      context: "ძველ ბერძნულში Praus ნიშნავდა გაწვრთნილ, ძლიერ ძალას, რომელიც საკუთარ თავს აკონტროლებს (მაგ. გახედნილი ცხენი ან მშვიდი მეფე) — ძალა თავშეკავებისა და სიბრძნის გარეშე კი არა, მართული სიმშვიდე.",
    },
    en: {
      phrase: "'Blessed are the meek'",
      misreading: "In modern speech, 'meek' sounds weak or timid.",
      context: "In classical Greek, Praus meant strength under gentle control (like a trained horse or steady medicine) — inner power governed by wisdom rather than rage.",
    },
  },
  {
    id: "camel-needle",
    number: "09",
    ref: "მარკოზი 10:25",
    ka: {
      phrase: "„აქლემი უფრო ადვილად გაძვრება ნემსის ყუნწში“",
      misreading: "ხშირად ამბობენ, რომ ეს უბრალოდ იერუსალიმის „ვიწრო კარიბჭე“ იყო.",
      context: "ასეთი კარიბჭე არქეოლოგიურად არ არსებობდა — იესო შეგნებულად იყენებს კაშკაშა, იუმორით სავსე ჰიპერბოლას, რათა თქვას: საკუთარი სიმდიდრითა და ძალით ადამიანი ცას ვერ იყიდის — სიცოცხლე მადლის საჩუქარია.",
    },
    en: {
      phrase: "'A camel through the eye of a needle'",
      misreading: "Often softened by a medieval myth about a tiny Jerusalem gate.",
      context: "No such gate existed — Jesus uses vivid, humorous hyperbole to show that nobody can purchase spiritual life through wealth or status; it is always a gift.",
    },
  },
  {
    id: "in-the-beginning",
    number: "10",
    ref: "დაბადება 1:1 · იოანე 1:1",
    originalTerm: "בְּרֵאשִׁית · Ἐν ἀρχῇ",
    ka: {
      phrase: "„დასაბამად შექმნა ღმერთმან“",
      misreading: "ხშირად კითხულობენ როგორც თანამედროვე ფიზიკის სახელმძღვანელოს.",
      context: "ჯერ კიდევ IV–V საუკუნეში ბასილი დიდი და წმ. ავგუსტინე წერდნენ, რომ დაბადება 1 არის სამყაროს აზრის, წესრიგისა და სილამაზის პოეტური ჰიმნი („ვინ და რატომ?“), და არა მეცნიერების კონკურენტი („როგორ?“).",
    },
    en: {
      phrase: "'In the beginning God created'",
      misreading: "Often forced into competing with modern physics textbooks.",
      context: "As early as the 4th–5th centuries, Basil the Great and Augustine read Genesis 1 as a profound hymn of cosmic meaning ('Who and why?') rather than a literal lab report ('How?').",
    },
  },
];

export const LORDS_PRAYER_LINES: PrayerLine[] = [
  {
    number: "01",
    greekTerm: "Πάτερ ἡμῶν (Abba)",
    ka: {
      line: "მამაო ჩვენო, რომელი ხარ ცათა შინა",
      meaning: "ლოცვა იწყება არა „ჩემო“, არამედ „ჩვენო“ — არავინ დგას მარტო; ხოლო „მამაო“ (არამეულად Abba) შინაურულ, უშიშარ ნდობას ნიშნავს.",
      fatherEcho: "გრიგოლ ნოსელი: ღმერთს „მამას“ მხოლოდ მაშინ უწოდებ გულწრფელად, როცა სხვა ადამიანს ძმად და დად ხედავ.",
    },
    en: {
      line: "Our Father in heaven",
      meaning: "It begins with 'Our,' never 'My' — praying immediately places you in solidarity with all humanity, with intimate trust ('Abba').",
      fatherEcho: "Gregory of Nyssa: You can only call God 'Father' honestly when you see other humans as sisters and brothers.",
    },
  },
  {
    number: "02",
    greekTerm: "Ἁγιασθήτω τὸ ὄνομά σου",
    ka: {
      line: "წმიდა იყავნ სახელი შენი",
      meaning: "ღმერთი ისედაც წმინდაა — აქ ვთხოვთ, რომ ჩვენი ცხოვრებითა და საქციელით არ შევლახოთ სიკეთისა და სიმართლის სახელი.",
      fatherEcho: "იოანე ოქროპირი: ადამიანები ხშირად ღმერთზე იმით მსჯელობენ, როგორ ვცხოვრობთ ჩვენ.",
    },
    en: {
      line: "Hallowed be your name",
      meaning: "God's goodness needs no improvement — we ask that our own lives honor truth rather than distort it.",
      fatherEcho: "John Chrysostom: The world reads the meaning of God's name in how we treat one another.",
    },
  },
  {
    number: "03",
    greekTerm: "Ἐλθέτω ἡ βασιλεία σου",
    ka: {
      line: "მოვედინ სუფევა შენი",
      meaning: "„სუფევა“ არ არის შორეული ტერიტორია, არამედ ის მდგომარეობა, სადაც შიშისა და ძალადობის ნაცვლად სიყვარული და სამართლიანობა მეფობს.",
      fatherEcho: "მაქსიმე აღმსარებელი: ღვთის სუფევა იწყება იქ, სადაც ადამიანის გულში მშვიდობა და თავისუფლება შემოდის.",
    },
    en: {
      line: "Your kingdom come",
      meaning: "Not a distant empire, but reality healed — where mercy, truth, and justice replace fear and domination.",
      fatherEcho: "Maximus the Confessor: The kingdom begins wherever peace and uncoerced love take root in a human heart.",
    },
  },
  {
    number: "04",
    greekTerm: "Γενηθήτω τὸ θέλημά σου",
    ka: {
      line: "იყავნ ნება შენი, ვითარცა ცათა შინა, ეგრეცა ქვეყანასა ზედა",
      meaning: "არა ფატალისტური დანებება („რაც მოსახდენია, მოხდეს“), არამედ აქტიური სურვილი, რომ დედამიწაზეც მეტი სინათლე და ზრუნვა იყოს.",
      fatherEcho: "სიმონა ვეილი: ეს არის საკუთარი ეგოცენტრიზმის დაწევა, რათა სამყარო სუფთად დაინახო.",
    },
    en: {
      line: "Your will be done on earth as in heaven",
      meaning: "Not passive fatalism, but an active longing to bring compassion, beauty, and justice down into everyday earth.",
      fatherEcho: "Simone Weil: Consenting to truth beyond ego so reality can be loved cleanly.",
    },
  },
  {
    number: "05",
    greekTerm: "Ἄρτον ἡμῶν τὸν ἐπιούσιον (Epiousios)",
    ka: {
      line: "პური ჩვენი არსობისა მომეც ჩვენ დღეს",
      meaning: "უნიკალური ბერძნული სიტყვა Epiousios ნიშნავს ერთდროულად „დღეისთვის საჭირო პურს“ და „სულიერ საზრდოს“ — სწავლება, რომ დღევანდელი დღით იცხოვრო და არა სიხარბით.",
      fatherEcho: "ბასილი დიდი: თუ შენს კარადაში ზედმეტი პური და სამოსი დევს, ის სხვას ეკუთვნის — აქაც „ჩვენი“ პური წერია და არა „ჩემი“.",
    },
    en: {
      line: "Give us today our daily bread",
      meaning: "The rare Greek word Epiousios means both 'sufficient for today' and 'essential nourishment' — teaching trust over anxious hoarding.",
      fatherEcho: "Basil the Great: Notice it says 'our' bread, not 'my' bread — sharing is built into the grammar of the prayer.",
    },
  },
  {
    number: "06",
    greekTerm: "Ἄφες ἡμῖν τὰ ὀφειλήματα ἡμῶν",
    ka: {
      line: "და მომიტევენ ჩვენ თანანადებნი ჩვენნი, ვითარცა ჩვენ მივუტევებთ",
      meaning: "ერთადერთი სტრიქონი პირობით: პატიების მიღება და სხვისთვის პატიება ერთი ცოცხალი სუნთქვაა — დახურულ მუშტში ახალი საჩუქარი ვერ ჩაეტევა.",
      fatherEcho: "წმ. ავგუსტინე: პატიება არის ხიდი, რომელზეც ადრე თუ გვიან ყველას გვიწევს გადასვლა.",
    },
    en: {
      line: "Forgive us our debts, as we also forgive",
      meaning: "The only line with a mirror built in: receiving mercy and offering mercy are one breath — a clenched fist cannot receive a gift.",
      fatherEcho: "St. Augustine: Forgiveness is the bridge we all eventually need to cross ourselves.",
    },
  },
  {
    number: "07",
    greekTerm: "Ῥῦσαι ἡμᾶς ἀπὸ τοῦ πονηροῦ",
    ka: {
      line: "და ნუ შემიყვანებ ჩვენ განსაცდელსა, არამედ მიხსენ ჩვენ ბოროტისაგან",
      meaning: "გულწრფელი აღიარება, რომ ადამიანი მყიფეა: თხოვნა სიბრძნისა და ძალისა, რომ ცხოვრების გამოცდებში სიმართლე და ადამიანობა არ დავკარგოთ.",
      fatherEcho: "ევაგრე პონტოელი: თავმდაბლობაა იმის ცოდნა, რომ გამოცდას საკუთარი ამპარტავნებით არ უნდა ვეთამაშოთ.",
    },
    en: {
      line: "Lead us not into temptation, but deliver us from evil",
      meaning: "Honest humility about human fragility — asking for clarity and courage so trials never strip away our humanity.",
      fatherEcho: "Evagrius Ponticus: True strength never boasts before a storm; it asks for watchfulness and grace.",
    },
  },
];

export const GEORGIAN_MASTERPIECES: GeorgianMasterpiece[] = [
  {
    id: "shushanik",
    century: "V საუკუნე (476–483)",
    relatedNodeId: "st-nino",
    ka: {
      title: "შუშანიკის წამება",
      author: "იაკობ ცურტაველი",
      coreIdea: "ქართული ლიტერატურის პირველი შემორჩენილი ძეგლი სინამდვილეში არის დრამა პიროვნების თავისუფალ სინდისზე: ქალი უარს ამბობს იმპერიული პოლიტიკის გამო საკუთარი რწმენისა და ღირსების გაყიდვაზე.",
      whyGlobal: "V საუკუნეშივე აყალიბებს იდეას, რომ არც ოჯახური ტირანია და არც იმპერია არ დგას ადამიანის თავისუფალ ნებაზე მაღლა.",
    },
    en: {
      title: "Martyrdom of Queen Shushanik",
      author: "Iakob Tsurtaveli",
      coreIdea: "Georgia's oldest surviving literary work is a fierce drama of personal conscience: a woman refuses to trade her inner freedom and dignity for imperial politics.",
      whyGlobal: "Already in the 5th century, it declares that neither domestic tyranny nor empire owns a human conscience.",
    },
  },
  {
    id: "grigol-khandzteli",
    century: "IX–X საუკუნე",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      title: "გრიგოლ ხანძთელი და ტაო-კლარჯეთი",
      author: "გიორგი მერჩულე",
      coreIdea: "მონასტრები ტაო-კლარჯეთში იყო არა განდეგილი გამოქვაბულები, არამედ ცოცხალი უნივერსიტეტები, ბიბლიოთეკები, ხელნაწერთა სახელოსნოები და საზოგადოებრივი თანადგომის კერები.",
      whyGlobal: "აქ გაჩნდა კულტურული ერთობის ცნობილი ფორმულა — „ქართლად ფრიადი ქვეყანა აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის“.",
    },
    en: {
      title: "Grigol Khandzteli & Tao-Klarjeti",
      author: "Giorgi Merchule",
      coreIdea: "The monasteries of Tao-Klarjeti were not isolated caves, but vibrant schools, libraries, manuscript workshops, and centers of civic care.",
      whyGlobal: "Forged a cultural, language-and-liturgy-based vision of community rather than narrow tribalism.",
    },
  },
  {
    id: "athos-giorgi",
    century: "XI საუკუნე",
    relatedNodeId: "giorgi-mtatsmindeli",
    ka: {
      title: "ათონის ივერთა სკოლა და გიორგი მთაწმინდელი",
      author: "ათონის სალიტერატურო სკოლა",
      coreIdea: "გიორგი მთაწმინდელმა ბერძნული დედნიდან უმაღლესი ფილოლოგიური სიზუსტით თარგმნა ახალი აღთქმა და წმინდა მამები — მისი სახარების ტექსტი დღემდე კლასიკურ სტანდარტად ითვლება.",
      whyGlobal: "ათონის ქართულმა ბიბლიოთეკამ მსოფლიოს შემოუნახა ტექსტები, რომელთა ბერძნული ორიგინალიც კი დაიკარგა.",
    },
    en: {
      title: "Mount Athos Iviron & Giorgi Mtatsmindeli",
      author: "Athonite Literary School",
      coreIdea: "Giorgi Mtatsmindeli translated the New Testament and Church Fathers from Greek with extraordinary philological rigor — his Georgian Gospels remain the classical standard.",
      whyGlobal: "The Georgian library at Mount Athos preserved ancient Christian works whose Greek originals were lost.",
    },
  },
  {
    id: "gelati-petritsi",
    century: "XII საუკუნე",
    relatedNodeId: "petritsi",
    ka: {
      title: "გელათის აკადემია და იოანე პეტრიწი",
      author: "იოანე პეტრიწი",
      coreIdea: "დავით აღმაშენებლის დაარსებულ „მეორე ათენში“ პეტრიწმა თარგმნა და განმარტა ნეოპლატონიკოსი პროკლე — დაამტკიცა, რომ ქართული ენა უმაღლეს ფილოსოფიურ ტერმინებს სრულად იტევს.",
      whyGlobal: "ერთ-ერთი უძლიერესი მცდელობა შუა საუკუნეებში, გაეერთიანებინა ანტიკური ბერძნული ფილოსოფია და ქრისტიანული თეოლოგია.",
    },
    en: {
      title: "Gelati Academy & Ioane Petritsi",
      author: "Ioane Petritsi",
      coreIdea: "At King David's 'Second Athens,' Petritsi translated and commented on the Neoplatonist Proclus — proving Georgian could carry the highest philosophical vocabulary.",
      whyGlobal: "One of the boldest medieval syntheses uniting classical Greek philosophy with Christian theology.",
    },
  },
  {
    id: "vepkhistqaosani",
    century: "XII–XIII საუკუნე",
    relatedNodeId: "rustaveli",
    ka: {
      title: "ვეფხისტყაოსანი — დიონისეს ნათელი და მეგობრობა",
      author: "შოთა რუსთაველი",
      coreIdea: "რუსთაველის სამყაროში ერთმანეთს ხვდება ფსევდო-დიონისე არეოპაგელის ფილოსოფია („ბოროტსა სძლია კეთილმან“), ბიბლიური სიბრძნე და თავისუფალი, თავგანწირული მეგობრობა.",
      whyGlobal: "ევროპულ რენესანსამდე ორი საუკუნით ადრე შექმნილი ჰუმანისტური პოემა, სადაც ადამიანის ღირსება და სიყვარული ცენტრშია.",
    },
    en: {
      title: "The Knight in the Panther's Skin",
      author: "Shota Rustaveli",
      coreIdea: "Weaves Pseudo-Dionysius's metaphysics ('Good has conquered evil'), biblical wisdom, and fearless, self-giving friendship into one epic.",
      whyGlobal: "A humanist masterpiece written two centuries before the Italian Renaissance, celebrating human dignity and love.",
    },
  },
];

export const REFLECTION_PAIRS: ReflectionPair[] = [
  {
    id: "eccl-pascal",
    ka: {
      theme: "დრო და სიჩუმე",
      scriptureQuote: "„ყველაფერს თავისი დრო აქვს, და ყოველ საქმეს — თავისი ჟამი ცის ქვეშ.“",
      scriptureRef: "ეკლესიასტე 3:1",
      thinkerQuote: "„ადამიანის მთელი უბედურება ერთი რამიდან მოდის: მას არ შეუძლია მშვიდად იჯდეს საკუთარ ოთახში.“",
      thinkerName: "ბლეზ პასკალი",
      bridge: "ორივე გვახსენებს, რომ მუდმივი სირბილი დროს არ გვიგრძელებს — აზრი მხოლოდ მაშინ ჩნდება, როცა ჩერდები.",
    },
    en: {
      theme: "Time & Stillness",
      scriptureQuote: "'For everything there is a season, and a time for every matter under heaven.'",
      scriptureRef: "Ecclesiastes 3:1",
      thinkerQuote: "'All of humanity's problems stem from our inability to sit quietly in a room alone.'",
      thinkerName: "Blaise Pascal",
      bridge: "Both remind us that frantic hurry never lengthens life — meaning surfaces when we pause.",
    },
  },
  {
    id: "evagrius-mamardashvili",
    ka: {
      theme: "სიფხიზლე",
      scriptureQuote: "„ყველაფერზე მეტად დაიცავი შენი გული, რადგან მისგან გამოდის სიცოცხლის წყარო.“",
      scriptureRef: "იგავნი 4:23",
      thinkerQuote: "„ადამიანი არის ძალისხმევა დროში — ფიქრი ცოცხალია მხოლოდ მაშინ, როცა არ გძინავს.“",
      thinkerName: "მერაბ მამარდაშვილი",
      bridge: "ბიბლიური „გულის დაცვა“, ევაგრეს „ნეფსისი“ და მამარდაშვილის „ძალისხმევა“ ერთი და იმავე შინაგანი სიფხიზლის სამი სახელია.",
    },
    en: {
      theme: "Wakefulness",
      scriptureQuote: "'Above all else, guard your heart, for everything you do flows from it.'",
      scriptureRef: "Proverbs 4:23",
      thinkerQuote: "'Man is an effort in time — thought stays alive only while you refuse to fall asleep.'",
      thinkerName: "Merab Mamardashvili",
      bridge: "Guarding the heart, Evagrius's watchfulness, and Mamardashvili's effort name the exact same inner wakefulness.",
    },
  },
  {
    id: "job-dostoevsky",
    ka: {
      theme: "გულწრფელობა ტკივილში",
      scriptureQuote: "„ოღონდ ნუ დამაჩუმებთ — მე თვითონ ვეტყვი ყოვლისშემძლეს ჩემს ტკივილს.“",
      scriptureRef: "იობი 13:3",
      thinkerQuote: "„ჩემი ოსანა ეჭვების დიდ ბრძმედშია გამოტარებული.“",
      thinkerName: "ფიოდორ დოსტოევსკი",
      bridge: "ჭეშმარიტი რწმენა ტკივილს არ მალავს — იგი გულწრფელ კითხვებში იბრძმედება.",
    },
    en: {
      theme: "Honesty in Suffering",
      scriptureQuote: "'I desire to speak to the Almighty and to argue my case with God.'",
      scriptureRef: "Job 13:3",
      thinkerQuote: "'My hosanna has passed through a great furnace of doubt.'",
      thinkerName: "Fyodor Dostoevsky",
      bridge: "Living trust never pretends pain isn't real — it is forged through honest questions.",
    },
  },
  {
    id: "psalm-augustine",
    ka: {
      theme: "შინაგანი ძიება",
      scriptureQuote: "„შენ ხარ ჩემი სინათლე და ჩემი სიმშვიდე; ვისი შემეშინდეს?“",
      scriptureRef: "ფსალმუნი 26 (27):1",
      thinkerQuote: "„მშფოთვარეა ჩვენი გული, სანამ შენში არ დაისვენებს.“",
      thinkerName: "წმ. ავგუსტინე",
      bridge: "ადამიანის მოუსვენრობა ხარვეზი კი არა, კომპასია, რომელიც უფრო დიდი სიყვარულისკენ მიგვითითებს.",
    },
    en: {
      theme: "Inner Search",
      scriptureQuote: "'The Lord is my light and my salvation — whom shall I fear?'",
      scriptureRef: "Psalm 27:1",
      thinkerQuote: "'Our hearts are restless until they rest in you.'",
      thinkerName: "St. Augustine",
      bridge: "Human restlessness is not a flaw, but a compass pointing toward deeper love.",
    },
  },
  {
    id: "john-simone-weil",
    ka: {
      theme: "ყურადღება როგორც სიყვარული",
      scriptureQuote: "„სინათლე ბნელში ანათებს და ბნელმა ვერ მოიცვა იგი.“",
      scriptureRef: "იოანე 1:5",
      thinkerQuote: "„ყურადღება არის სულგრძელობის ყველაზე იშვიათი და სუფთა ფორმა.“",
      thinkerName: "სიმონა ვეილი",
      bridge: "როცა სხვა ადამიანს ბოლომდე, წყვეტის გარეშე უსმენ, ბნელში პატარა სინათლეს ანთებ.",
    },
    en: {
      theme: "Attention as Love",
      scriptureQuote: "'The light shines in the darkness, and the darkness has not overcome it.'",
      scriptureRef: "John 1:5",
      thinkerQuote: "'Attention is the rarest and purest form of generosity.'",
      thinkerName: "Simone Weil",
      bridge: "Giving another person your undivided presence is already a quiet light in dark times.",
    },
  },
  {
    id: "genesis-arendt",
    ka: {
      theme: "ახალი დასაწყისი",
      scriptureQuote: "„აჰა, ყოველივეს ახალს ვქმნი.“",
      scriptureRef: "გამოცხადება 21:5",
      thinkerQuote: "„ადამიანები იმისთვის არ იბადებიან, რომ მოკვდნენ — არამედ იმისთვის, რომ ახალი დაიწყონ.“",
      thinkerName: "ჰანა არენდტი",
      bridge: "წარსული არ არის განაჩენი: ყოველი დღე ახალი დასაწყისის თავისუფლებას გვაძლევს.",
    },
    en: {
      theme: "Beginning Anew",
      scriptureQuote: "'Behold, I am making all things new.'",
      scriptureRef: "Revelation 21:5",
      thinkerQuote: "'Men, though they must die, are not born in order to die but in order to begin.'",
      thinkerName: "Hannah Arendt",
      bridge: "The past is never a closed cage; every day holds the freedom to begin anew.",
    },
  },
  {
    id: "corinthians-rustaveli",
    ka: {
      theme: "სიყვარული და გაცემა",
      scriptureQuote: "„სიყვარული სულგრძელია, სიყვარული ქველია... არ ეძიებს თავისას.“",
      scriptureRef: "1 კორინთელთა 13:4–5",
      thinkerQuote: "„რასაცა გასცემ, შენია; რაც არა — დაკარგულია.“",
      thinkerName: "შოთა რუსთაველი",
      bridge: "პავლეს „აგაპე“ და რუსთაველის გულუხვობა ერთ კანონს ამბობს: ნამდვილი სიმდიდრე მხოლოდ გაცემით იზრდება.",
    },
    en: {
      theme: "Love & Generosity",
      scriptureQuote: "'Love is patient, love is kind... it does not insist on its own way.'",
      scriptureRef: "1 Corinthians 13:4–5",
      thinkerQuote: "'What you give away is yours; what you keep is lost.'",
      thinkerName: "Shota Rustaveli",
      bridge: "Paul's Agape and Rustaveli's generosity speak one law: real wealth grows only when shared.",
    },
  },
  {
    id: "philippians-nyssa",
    ka: {
      theme: "უსასრულო ზრდა",
      scriptureQuote: "„წარსულს ვივიწყებ და წინ მდებარესკენ მივისწრაფვი.“",
      scriptureRef: "ფილიპელთა 3:13",
      thinkerQuote: "„სრულყოფილება უძრავი წერტილი კი არა, მარადიული აღმასვლაა.“",
      thinkerName: "წმ. გრიგოლ ნოსელი",
      bridge: "სწავლასა და სიყვარულს ჭერი არ აქვს — ყოველი პასუხი ახალი ჰორიზონტის დასაწყისია.",
    },
    en: {
      theme: "Endless Growth",
      scriptureQuote: "'Forgetting what lies behind and straining forward to what lies ahead.'",
      scriptureRef: "Philippians 3:13",
      thinkerQuote: "'Perfection is not a static finish line, but eternal ascent into greater light.'",
      thinkerName: "St. Gregory of Nyssa",
      bridge: "Wisdom and love never hit a ceiling — every summit opens a wider horizon.",
    },
  },
];
