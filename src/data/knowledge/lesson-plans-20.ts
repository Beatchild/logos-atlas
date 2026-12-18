export type LessonDiscipline = "literature" | "history" | "scripture" | "philosophy";

export interface LessonPlanEntry {
  id: string;
  discipline: LessonDiscipline;
  duration: string;
  levelKa: string;
  levelEn: string;
  titleKa: string;
  titleEn: string;
  quoteKa: string;
  quoteEn: string;
  stepsKa: [string, string, string];
  stepsEn: [string, string, string];
  discussionQuestionKa: string;
  discussionQuestionEn: string;
  nodeId: string;
}

type CompactLesson = [
  string,
  LessonDiscipline,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  [string, string, string],
  [string, string, string],
  string,
  string,
  string
];

const RAW_LESSONS_20: CompactLesson[] = [
  // 1–5: Georgian Literature
  ["lp-01", "literature", "45 წთ", "X–XII კლასი / უნივერსიტეტი", "High School / Univ.", "შუშანიკის წამება — სინდისის თავისუფლება", "Martyrdom of Shushanik — Freedom of Conscience", "„ჩემდა ჭირნი ესე ლხინ არიან.“", "“These trials for truth are my consolation.”", ["V საუკუნის ქართლის პოლიტიკური კონტექსტი", "პიროვნული ღირსება vs ძალაუფლების ზეწოლა", "წიგნიერება და სახარება შუშანიკის საკანში"], ["5th-century Kartli political context", "Personal dignity vs political coercion", "Literacy and Scripture in Shushanik’s cell"], "რატომ აირჩია იაკობ ცურტაველმა ქალი გმირი ქართული ლიტერატურის პირველ ძეგლად?", "Why is a woman’s conscience the cornerstone of Georgia’s oldest literary work?", "st-nino"],
  ["lp-02", "literature", "45 წთ", "X–XII კლასი", "High School", "გიორგი მერჩულე — კულტურული ერის ფორმულა", "Giorgi Merchule — Culture as Nationhood", "„ქართლად ფრიადი ქუეყანაჲ აღირაცხების...“", "“Georgia is wherever the liturgy is celebrated in Georgian.”", ["ტაო-კლარჯეთის 12 მონასტრის საგანმანათლებლო ქსელი", "ენა როგორც ერის გამაერთიანებელი", "მშვიდობიანი აღმშენებლობა უდაბნოში"], ["Tao-Klarjeti’s 12-monastery network", "Language as the unifying bond of a nation", "Peaceful cultural building in wilderness"], "რით განსხვავდება ენაზე დაფუძნებული იდენტობა ტერიტორიულ საზღვრებზე დაფუძნებულისგან?", "How does cultural/linguistic identity outlast shifting political borders?", "grigol-khandzteli"],
  ["lp-03", "literature", "45 წთ", "XI–XII კლასი / უნივერსიტეტი", "Upper Secondary / Univ.", "ვეფხისტყაოსანი — პლატონი, პეტრიწი და სახარება", "Rustaveli — Plato, Petritsi & the Gospel", "„სიყვარული აღგვამაღლებს!“", "“Love elevates us!”", ["პროლოგის კოსმოლოგია და დიონისე არეოპაგელი", "მიჯნურობისა და მეგობრობის ეთიკა", "ქალისა და მამაკაცის თანასწორობა XII საუკუნეში"], ["Prologue cosmology & Dionysius", "Ethics of love and friendship", "Gender equality in 12th-century Georgia"], "როგორ აერთიანებს რუსთაველი ანტიკურ ფილოსოფიასა და ქრისტიანულ ჰუმანიზმს?", "How does Rustaveli synthesize Greek philosophy with Christian humanism?", "rustaveli"],
  ["lp-04", "literature", "45 წთ", "VIII–XI კლასი", "Middle / High School", "სულხან-საბა — იგავი როგორც კრიტიკული აზროვნება", "Sulkhan-Saba — Fables & Civic Wisdom", "„ენაა კაცისა მადლიც და სასჯელიც.“", "“Speech is both humanity’s grace and its test.”", ["იგავ-არაკების როლი აღზრდაში", "პირველი ქართული ლექსიკონის მნიშვნელობა", "სულხან-საბას დიპლომატიური მისია ევროპაში"], ["Role of fables in civic education", "Creating Georgia’s first dictionary", "Diplomatic bridge to Europe"], "რომელი იგავი „სიბრძნე სიცრუისადან“ არის დღეს ყველაზე აქტუალური?", "Which fable from Wisdom of Lies speaks most sharply to today’s world?", "sulkhan-saba"],
  ["lp-05", "literature", "45 წთ", "XI–XII კლასი", "High School", "ილია და ვაჟა — პატრიოტიზმი და კოსმოპოლიტიზმი", "Ilia & Vazha — Patriotism and Cosmopolitanism", "„ყოველი ნამდვილი პატრიოტი კოსმოპოლიტია.“", "“Every true patriot is a cosmopolitan.”", ["ილიას „მამული, ენა, სარწმუნოება“ და სამოქალაქო განათლება", "ვაჟას „ალუდა ქეთელაური“ — სინდისი ტრადიციის წინააღმდეგ", "კავკასიური და ევროპული ჰუმანიზმის სინთეზი"], ["Ilia’s civic modernization", "Vazha’s Aluda: conscience above tribalism", "Synthesizing local love with universal ethics"], "როგორ შეიძლება ადამიანს უყვარდეს საკუთარი ერი და პატივს სცემდეს მთელ კაცობრიობას?", "How do deep love for one’s own culture and universal humanity strengthen each other?", "vazha-pshavela"],

  // 6–10: History & Heritage
  ["lp-06", "history", "45 წთ", "IX–XII კლასი", "High School", "წმ. ნინო და ქართლის მოქცევა (IV ს.)", "St. Nino & the Conversion of Iberia", "„წარვედ ჩრდილოეთისა ქუეყანად...“", "“Go northward and proclaim the Gospel.”", ["კაბადოკიიდან მცხეთამდე — ისტორიული მარშრუტი", "დედოფალი ნანა და მეფე მირიანი", "სვეტიცხოვლისა და ქართული წიგნიერების დაბადება"], ["Route from Cappadocia to Mtskheta", "Queen Nana and King Mirian", "Birth of Svetitskhoveli and Georgian literacy"], "რატომ იყო IV საუკუნის არჩევანი საქართველოს ევროპული ცივილიზაციური გზის საწყისი?", "How did Kartli’s 4th-century choice anchor Georgia in Mediterranean civilization?", "st-nino"],
  ["lp-07", "history", "45 წთ", "X–XII კლასი", "High School", "ათონის ივირონი და სინას მთა — ქართული კერები უცხოეთში", "Mount Athos & Sinai — Georgian Centers Abroad", "„ჩუენი შრომაჲ ქართულისა ენისა გამდიდრებისათჳს არს.“", "“Our labor enriches the Georgian tongue with universal wisdom.”", ["სინას 864 წლის მრავალთავი და იოანე-ზოსიმე", "ექვთიმე და გიორგი მთაწმინდელების ათონური სკოლა", "ქართული კულტურული დიპლომატია ბიზანტიაში"], ["864 Sinai Polycephalon & Ioane-Zosime", "Athonite translation school at Iviron", "Georgian cultural diplomacy in Byzantium"], "რატომ აარსებდნენ ქართველები მონასტრებსა და აკადემიებს უცხოეთში?", "Why did medieval Georgians invest so heavily in international scholarly centers?", "ekvtime-mtatsmindeli"],
  ["lp-08", "history", "45 წთ", "X–XII კლასი", "High School", "რუის-ურბნისის კრება და დავით აღმაშენებლის რეფორმები", "Ruisi-Urbnisi Synod & King David IV’s Reforms", "„განათლება და სამართალი — ძლიერი სახელმწიფოს საფუძველი.“", "“Education and justice are the pillars of a resilient state.”", ["1103–1104 წწ. ზნეობრივი და სამართლებრივი რეფორმა", "მერიტოკრატია და კორუფციასთან ბრძოლა", "გზა დიდგორამდე და ოქროს ხანამდე"], ["1103–1104 moral & legal reform", "Meritocracy over privilege", "Paving the way for Georgia’s Golden Age"], "რატომ დაიწყო დავით აღმაშენებელმა ქვეყნის აღმშენებლობა საეკლესიო და საგანმანათლებლო რეფორმით?", "Why did King David IV begin national renewal with institutional and educational reform?", "david-builder"],
  ["lp-09", "history", "45 წთ", "X–XII კლასი / უნივერსიტეტი", "High School / Univ.", "გელათის აკადემია — „სხვა ათენი“", "Gelati Academy — Georgia’s Second Athens", "„სხვა ათენი და მეორე იერუსალიმი.“", "“Another Athens and a Second Jerusalem.”", ["შვიდი თავისუფალი ხელოვნება (Trivium & Quadrivium)", "იოანე პეტრიწის ფილოსოფიური სკოლა", "გელათის მოზაიკა და არქიტექტურული ჰარმონია"], ["Seven Liberal Arts curriculum", "Ioane Petritsi’s philosophical school", "Gelati’s mosaic and architectural harmony"], "რით ჰგავს გელათის აკადემიის მოდელი თანამედროვე უნივერსიტეტს?", "How did Gelati Academy anticipate the modern research university?", "petritsi"],
  ["lp-10", "history", "45 წთ", "VIII–XII კლასი", "Middle / High School", "ექვთიმე თაყაიშვილი — განძის უანგარო მცველი", "St. Ekvtime Takaishvili — Guardian of the Treasury", "„მე ამ განძის მესაკუთრე კი არა, მხოლოდ მისი მცველი ვიყავი.“", "“I was never the owner of this treasury—only its guardian.”", ["1921 წლის ემიგრაცია და ეროვნული განძის გადარჩენა", "24 წელი სიღარიბეში — მუზეუმების შეთავაზებებზე უარი", "1945 წელს განძის სრულად დაბრუნება სამშობლოში"], ["1921 evacuation of national treasures", "24 years refusing every sale despite poverty", "1945 safe return of every single artifact"], "რას გვასწავლის ექვთიმე თაყაიშვილის მაგალითი საჯარო პასუხისმგებლობაზე?", "What does Takaishvili’s life teach about public stewardship and integrity?", "ekvtime-takaishvili"],

  // 11–15: Scripture & Ethics
  ["lp-11", "scripture", "45 წთ", "IX–XII კლასი", "High School", "დაბადება 1 — სამყაროს წესრიგი და ადამიანის ღირსება", "Genesis 1 — Order, Beauty & Human Dignity", "„და იხილა ღმერთმან ყოველივე, რაოდენი ქმნა, და აჰა კეთილ ფრიად.“", "“And God saw everything He had made, and behold, it was very good.”", ["პოეტური ჰიმნის სტრუქტურა (ექვსი დღე + შაბათი)", "„ღვთის ხატება“ როგორც ადამიანის უფლებების ფესვი", "ეკოლოგიური პასუხისმგებლობა სამყაროზე"], ["Poetic hymn structure (6 days + Sabbath)", "Image of God as root of human rights", "Ecological stewardship of creation"], "როგორ ცვლის ჩვენს დამოკიდებულებას ბუნებისადმი იდეა, რომ სამყარო „კეთილი“ საჩუქარია?", "How does viewing creation as a good gift reshape our care for the earth?", "gen-1"],
  ["lp-12", "scripture", "45 წთ", "IX–XII კლასი", "High School", "ათი მცნება — თავისუფალი ადამიანის კონსტიტუცია", "The Ten Commandments — Charter of Freedom", "„მე გამოგიყვანე ეგვიპტის მონობის სახლიდან.“", "“I brought you out of the house of slavery.”", ["რატომ იწყება ათი მცნება თავისუფლების შეხსენებით", "შაბათის მცნება — დასვენების უფლება ყველასთვის", "სიმართლის, ოჯახისა და სიცოცხლის დაცვა"], ["Why freedom precedes ethical commands", "Sabbath as universal right to rest", "Guarding life, family, and truth"], "რატომ არის ჯანსაღი საზღვრები თავისუფლების დამცველი და არა მისი მტერი?", "Why do wise ethical boundaries protect rather than destroy freedom?", "exodus"],
  ["lp-13", "scripture", "45 წთ", "VIII–XII კლასი", "Middle / High School", "ფსალმუნნი — ადამიანური ემოციების სარკე", "The Psalms — Mirror of Human Emotions", "„უფალმან მმწყსოს მე და მე არაჲ მაკლდეს.“", "“The Lord is my shepherd; I shall not want.”", ["სიხარული, შიში, ეჭვი და მადლიერება ფსალმუნებში", "ებრაული პარალელიზმის პოეტური სტილი", "ფსალმუნთა გავლენა ქართულ გალობასა და ლიტერატურაზე"], ["Joy, fear, doubt, and gratitude in Psalms", "Poetics of Hebrew parallelism", "Psalms in Georgian chant and literature"], "რატომ არის მნიშვნელოვანი, რომ უძველესი პოეზია გულწრფელად საუბრობს ეჭვსა და სევდაზეც?", "Why is it healing that ancient poetry gives honest voice to grief and doubt?", "ps-110"],
  ["lp-14", "scripture", "45 წთ", "IX–XII კლასი", "High School", "მთაზე ქადაგება და სახარების იგავები", "Sermon on the Mount & Gospel Parables", "„ნეტარ იყვნენ მშვიდობისმყოფელნი.“", "“Blessed are the peacemakers.”", ["ცხრა ნეტარების პარადოქსული ლოგიკა", "კეთილი სამარიელისა და უძღები შვილის იგავები", "პატიება როგორც შურისძიების ჯაჭვის გაწყვეტა"], ["Paradoxical wisdom of the Beatitudes", "Good Samaritan and Prodigal Son", "Forgiveness breaking cycles of retaliation"], "რომელი იგავის მოულოდნელი დასასრული გაგაოცათ ყველაზე მეტად?", "Which Gospel parable’s unexpected twist surprises modern readers most?", "matthew-sermon"],
  ["lp-15", "scripture", "45 წთ", "X–XII კლასი", "High School", "1 კორინთელთა 13 — სიყვარულის ეთიკური საზომი", "1 Corinthians 13 — Ethics of Love", "„სიყვარული სულგრძელია, სიყვარული კეთილია...“", "“Love is patient, love is kind...”", ["პავლეს კორინთოს კულტურული კონტექსტი", "სიყვარული როგორც მოქმედება და არა მხოლოდ ემოცია", "კავშირი შოთა რუსთაველთან (სტრ. 789)"], ["Cosmopolitan Corinth context", "Love measured by patience and deeds", "Direct echo in Rustaveli (Stanza 789)"], "რატომ აყენებს პავლე მოთმინებასა და სიკეთეს სიყვარულის პირველ ორ ნიშნად?", "Why does Paul place patience and kindness ahead of passion in defining love?", "romans"],

  // 16–20: Philosophy, Science & Art
  ["lp-16", "philosophy", "45 წთ", "X–XII კლასი / უნივერსიტეტი", "High School / Univ.", "სოკრატე და პლატონის მღვიმის ალეგორია", "Socrates & Plato’s Allegory of the Cave", "„შეუმოწმებელი ცხოვრება არ ღირს საცხოვრებლად.“", "“The unexamined life is not worth living.”", ["სოკრატული დიალოგი — კითხვების დასმის ხელოვნება", "ჩრდილები vs სინათლე მღვიმის ალეგორიაში", "რატომ დაბრუნდა ფილოსოფოსი მღვიმეში სხვების დასახმარებლად"], ["Socratic questioning as critical thinking", "Shadows vs sunlight in the Cave", "Why the enlightened person returns to help others"], "რა არის დღევანდელი ციფრული სამყაროს „მღვიმის ჩრდილები“?", "What are the ‘shadows on the cave wall’ in today’s digital age?", "plato"],
  ["lp-17", "philosophy", "45 წთ", "XI–XII კლასი / უნივერსიტეტი", "Upper Secondary / Univ.", "ათენი და იერუსალიმი — პავლე არეოპაგზე", "Athens & Jerusalem — Paul at the Areopagus", "„მასში ვცოცხლობთ, ვმოძრაობთ და ვარსებობთ.“", "“In Him we live and move and have our being.”", ["სტოიკოსებისა და ეპიკურელების შეხვედრა პავლესთან", "ბერძენი პოეტების ციტირება როგორც პატივისცემის ნიშანი", "რწმენისა და გონების ჰარმონია ევროპულ ცივილიზაციაში"], ["Paul meeting Stoics and Epicureans", "Quoting Greek poets to build common ground", "Synthesis of faith and reason in Europe"], "როგორ გვასწავლის არეოპაგის სიტყვა განსხვავებულ კულტურებთან პატივისცემით დიალოგს?", "How does Paul’s Areopagus speech model respectful cross-cultural dialogue?", "socrates"],
  ["lp-18", "philosophy", "45 წთ", "X–XII კლასი / უნივერსიტეტი", "High School / Univ.", "მეცნიერება და რწმენა — კეპლერი, მენდელი, ლემეტრი", "Science & Faith — Kepler, Mendel & Lemaître", "„მეცნიერება არის შემოქმედების კანონების კითხვა.“", "“Science is reading the intelligible harmonies of the cosmos.”", ["იოჰანეს კეპლერი — პლანეტათა მოძრაობის ჰარმონია", "გრეგორ მენდელი — გენეტიკის მამა მონასტრის ბაღში", "ჟორჟ ლემეტრი — დიდი აფეთქების თეორიის ავტორი"], ["Kepler’s laws of planetary motion", "Mendel’s genetics in an abbey garden", "Lemaître’s Big Bang cosmology"], "რატომ ხედავდნენ თანამედროვე მეცნიერების ფუძემდებლები სამყაროს კანონზომიერებაში გაოცების წყაროს?", "Why did pioneers of modern science see cosmic intelligibility as a source of awe?", "kepler"],
  ["lp-19", "philosophy", "45 წთ", "VIII–XII კლასი", "Middle / High School", "ქართული 3-ხმიანი პოლიფონია — ჰარმონიის ფილოსოფია", "Georgian 3-Part Polyphony — Philosophy of Harmony", "„სამი განსხვავებული ხმა ქმნის ერთ ცოცხალ აკორდს.“", "“Three distinct voices weave one living harmony.”", ["I ხმა, II ხმა და ბანი — ინდივიდუალობისა და ერთიანობის ბალანსი", "გელათის, სვეტიცხოვლისა და შემოქმედის სკოლები", "პრაქტიკული მოსმენა LOGOS-ის პოლიფონიის სტუდიაში"], ["Top voice, middle voice, and bass balance", "Gelati, Svetitskhoveli, and Shemokmedi schools", "Live listening in LOGOS Polyphony Studio"], "როგორ შეიძლება ქართული მრავალხმიანობა იყოს ჯანსაღი საზოგადოების მეტაფორა?", "How does Georgian polyphony serve as a metaphor for a healthy, pluralistic society?", "bach"],
  ["lp-20", "philosophy", "45 წთ", "XI–XII კლასი / უნივერსიტეტი", "Upper Secondary / Univ.", "მერაბ მამარდაშვილი — ცნობიერება და პასუხისმგებლობა", "Merab Mamardashvili — Awake Consciousness", "„ჭეშმარიტება სამშობლოზე მაღლა დგას.“", "“Truth stands above homeland—for homeland lives only by truth.”", ["აზროვნება როგორც ყოველდღიური ძალისხმევა", "ინდივიდუალური სინდისი მასობრივი კონფორმიზმის წინააღმდეგ", "თავისუფლების კულტურა თანამედროვე საქართველოში"], ["Thinking as continuous personal effort", "Individual conscience against conformism", "Culture of freedom in modern Georgia"], "რას ნიშნავს მამარდაშვილის სიტყვები, რომ თავისუფლება ყოველდღე თავიდან მოსაპოვებელია?", "What does Mamardashvili mean by saying freedom must be re-won every single day?", "mamardashvili"],
];

export const LESSON_PLANS_20: LessonPlanEntry[] = RAW_LESSONS_20.map(
  ([
    id,
    discipline,
    duration,
    levelKa,
    levelEn,
    titleKa,
    titleEn,
    quoteKa,
    quoteEn,
    stepsKa,
    stepsEn,
    discussionQuestionKa,
    discussionQuestionEn,
    nodeId,
  ]) => ({
    id,
    discipline,
    duration,
    levelKa,
    levelEn,
    titleKa,
    titleEn,
    quoteKa,
    quoteEn,
    stepsKa,
    stepsEn,
    discussionQuestionKa,
    discussionQuestionEn,
    nodeId,
  })
);
