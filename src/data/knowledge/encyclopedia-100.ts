export type EncyclopediaCategory =
  | "theology"
  | "patristics"
  | "philosophy"
  | "liturgy"
  | "georgia"
  | "ethics";

export interface EncyclopediaEntry {
  id: string;
  category: EncyclopediaCategory;
  original: string;
  ka: string;
  en: string;
  defKa: string;
  defEn: string;
  nodeId: string;
}

type RawEncyclopediaRow = [
  string,
  EncyclopediaCategory,
  string,
  string,
  string,
  string,
  string,
  string
];

const RAW_ENCYCLOPEDIA_100: RawEncyclopediaRow[] = [
  // === THEOLOGY (20) ===
  ["logos", "theology", "Λόγος", "ლოგოსი", "Logos", "სამყაროს შემოქმედებითი სიტყვა, აზრი და პიროვნული ძე ღვთისა (იოანე 1:1).", "The creative Word, rational order of reality, and personal Son of God (John 1:1).", "maximus"],
  ["theosis", "theology", "Θέωσις", "განღმრთობა (თეოსისი)", "Theosis", "ადამიანის მადლით შეერთება ღმერთთან — არა არსებით, არამედ სიყვარულითა და ენერგიებით.", "Human participation in divine life by grace—union with God without losing human personhood.", "athanasius"],
  ["kenosis", "theology", "Κένωσις", "კენოსისი", "Kenosis", "ქრისტეს ნებაყოფლობითი თავის დამდაბლება და მსახურების ხატის მიღება (ფილ. 2:7).", "Christ's voluntary self-emptying and taking the form of a servant (Phil 2:7).", "philippians-2"],
  ["perichoresis", "theology", "Περιχώρησις", "პერიქორესისი", "Perichoresis", "წმინდა სამების სამი პირის ურთიერთგანმსჭვალავი, მარადიული სიყვარულის თანაზიარება.", "The mutual indwelling and eternal dance of love among the three Persons of the Trinity.", "gregory-nazianzus"],
  ["hypostasis", "theology", "Ὑπόστασις", "ჰიპოსტასი (პირი)", "Hypostasis", "უნიკალური, განუმეორებელი პიროვნული არსებობა — კაპადოკიელი მამების მთავარი წვლილი.", "Unique, irreproducible personal existence—the Cappadocian Fathers' revolution in ontology.", "basil-great"],
  ["ousia", "theology", "Οὐσία", "არსი (უსია)", "Ousia (Essence)", "ის, რაც საერთოა სამების სამივე პირისთვის — ერთი ღვთაებრივი ბუნება.", "The single shared divine essence common to Father, Son, and Holy Spirit.", "basil-great"],
  ["homoousios", "theology", "Ὁμοούσιος", "ერთარსი", "Homoousios", "ნიკეის კრების (325) ფორმულა: ძე არის მამის სრული ერთარსი და არა ქმნილება.", "The Nicene (325) confession that the Son is of one essence with the Father.", "athanasius"],
  ["apophaticism", "theology", "Ἀποφατικὴ θεολογία", "აპოფატიკური ღვთისმეტყველება", "Apophatic Theology", "ღვთის შეცნობა იმის უარყოფით, რაც იგი არ არის, რადგან ღმერთი ყველა ადამიანურ ცნებაზე მაღლაა.", "Knowing God through disciplined silence and negation, since God transcends every human concept.", "dionysius"],
  ["kataphaticism", "theology", "Καταφατικὴ θεολογία", "კატაფატიკური ღვთისმეტყველება", "Kataphatic Theology", "ღმერთზე საუბარი დადებითი სახელებით (სიყვარული, ნათელი, სიცოცხლე) წმინდა წერილზე დაყრდნობით.", "Speaking positively of God through scriptural names such as Love, Light, and Life.", "dionysius"],
  ["synergy", "theology", "Συνέργεια", "სინერგია", "Synergy", "ღვთის მადლისა და ადამიანის თავისუფალი ნების თანამშრომლობა გადარჩენის გზაზე.", "The harmonious cooperation of divine grace and free human will in healing the soul.", "maximus"],
  ["imago-dei", "theology", "Εἰκὼν Θεοῦ", "ხატება ღვთისა", "Imago Dei", "ყოველი ადამიანის თანდაყოლილი ღირსება — თავისუფლება, გონება და სიყვარულის უნარი (დაბ. 1:27).", "Every person's inherent dignity as bearer of freedom, reason, and love (Gen 1:27).", "gen-1"],
  ["creatio-ex-nihilo", "theology", "Creatio ex nihilo", "შექმნა არაფრისაგან", "Creation out of Nothing", "სამყარო ღმერთმა თავისუფალი სიყვარულით შექმნა და არა წინასწარ არსებული მატერიისგან.", "God freely called the universe into being out of nothingness, not out of pre-existing matter.", "gen-1"],
  ["eschatology", "theology", "Ἔσχατον", "ესქატოლოგია", "Eschatology", "სწავლება ისტორიის საბოლოო აზრის, აღდგომისა და ახალი ცისა და მიწის შესახებ.", "Theology of history's ultimate fulfillment, resurrection, and the renewal of all creation.", "revelation"],
  ["pneumatology", "theology", "Πνευματολογία", "პნევმატოლოგია", "Pneumatology", "ღვთისმეტყველება სულიწმიდის — სიცოცხლის მომნიჭებლისა და ეკლესიის შთამაგონებლის შესახებ.", "Theology of the Holy Spirit as Giver of Life and inspirer of the Church.", "basil-great"],
  ["christology", "theology", "Χριστολογία", "ქრისტოლოგია", "Christology", "ქალკედონის (451) საიდუმლო: ქრისტეში ღვთაებრივი და ადამიანური ბუნება შეურევლად და განუყოფლად ერთიანდება.", "Chalcedon's (451) confession of Christ as fully God and fully human without confusion or division.", "chalcedon-451"],
  ["soteriology", "theology", "Σωτηριολογία", "სოტერიოლოგია", "Soteriology", "სწავლება ადამიანის განკურნებისა და სიკვდილისაგან განთავისუფლების შესახებ.", "Theology of salvation understood as healing human nature and conquering death.", "athanasius"],
  ["theodicy", "theology", "Θεοδικία", "თეოდიცეა", "Theodicy", "ფიქრი იმაზე, თუ როგორ თანაარსებობს კეთილი ღმერთი და სამყაროში არსებული ტანჯვა (იობი).", "Wrestling with how a good God coexists with innocent suffering (Book of Job).", "job"],
  ["uncreated-energies", "theology", "Ἄκτιστοι ἐνέργειαι", "უქმნელი ენერგიები", "Uncreated Energies", "წმ. გრიგოლ პალამას სწავლება: ღვთის არსი მიუწვდომელია, მაგრამ მისი ნათელი და მადლი რეალურად გვეხება.", "St. Gregory Palamas's distinction: God's essence is unknowable, yet His energies truly permeate creation.", "palamas"],
  ["providence", "theology", "Πρόνοια", "განგებულება", "Divine Providence", "ღვთის მზრუნველი თანამონაწილეობა ისტორიაში, რომელიც არ არღვევს ადამიანის თავისუფლებას.", "God's loving governance of history that sustains creation without abolishing human freedom.", "boethius"],
  ["covenant", "theology", "בְּרִית / Διαθήκη", "აღთქმა", "Covenant", "ღმერთსა და კაცობრიობას შორის თავისუფალი ერთგულებისა და ურთიერთობის კავშირი.", "A sacred bond of mutual faithfulness uniting God and humanity across biblical history.", "exodus"],

  // === PATRISTICS & ASCETICS (18) ===
  ["hesychasm", "patristics", "Ἡσυχασμός", "ისიქაზმი", "Hesychasm", "შინაგანი სიჩუმისა და გულისმიერი ლოცვის უძველესი პრაქტიკა, გონების გულში დამკვიდრება.", "The ancient practice of inner stillness (hesychia) and unceasing prayer of the heart.", "palamas"],
  ["epektasis", "patristics", "Ἐπέκτασις", "ეპექტასისი", "Epektasis", "წმ. გრიგოლ ნოსელის იდეა: სული მარადისობაშიც არ ჩერდება — იგი უსასრულოდ იზრდება ღვთის სიყვარულში.", "St. Gregory of Nyssa's vision of eternal, never-ending spiritual growth into the infinite God.", "gregory-nyssa"],
  ["nepsis", "patristics", "Νῆψις", "მღვიძარება (ნეფსისი)", "Watchfulness (Nepsis)", "გონების ფხიზელი დაკვირვება საკუთარ აზრებზე, სანამ ისინი ვნებებად გადაიქცევიან.", "Alert spiritual attentiveness that guards the mind before destructive thoughts take root.", "evagrius"],
  ["acedia", "patristics", "Ἀκηδία", "მოწყინება (აკედია)", "Acedia", "უდაბნოს მამების მიერ აღწერილი „შუადღის დემონი“ — სულიერი გამოფიტვა და გაფანტულობა.", "The 'noonday demon' diagnosed by Desert Fathers: spiritual restlessness and inner numbness.", "evagrius"],
  ["logismoi", "patristics", "Λογισμοί", "გულისსიტყვები (ლოგისმოი)", "Logismoi (Thoughts)", "ევაგრე პონტოელის მიერ კლასიფიცირებული 8 ფუძემდებლური აზრობრივი ცდუნება.", "Evagrius Ponticus's psychology of the 8 fundamental intrusive thought-patterns.", "evagrius"],
  ["apatheia", "patristics", "Ἀπάθεια", "უვნებობა (აპათეია)", "Apatheia (Inner Freedom)", "არა გულგრილობა, არამედ ეგოისტური ვნებებისგან განთავისუფლება ნამდვილი თანაგრძნობისთვის.", "Not cold indifference, but freedom from compulsive passions so genuine love can flourish.", "maximus"],
  ["philokalia", "patristics", "Φιλοκαλία", "სათნოებათმოყვარეობა (ფილოკალია)", "Philokalia", "IV–XV სს. წმინდა მამათა ნაწერების კრებული შინაგანი სიმშვიდისა და სიწმინდის ხელოვნებაზე.", "The great anthology of 4th–15th century spiritual masters on prayer and inner beauty.", "john-climacus"],
  ["diakrisis", "patristics", "Διάκρισις", "გარჩევის უნარი (დიაკრისისი)", "Discernment", "უმაღლესი სათნოება — უნარი გაარჩიო ნამდვილი სიკეთე ლამაზად შენიღბული ეგოიზმისგან.", "The crown of virtues: discerning true wisdom from disguised pride or illusion.", "john-climacus"],
  ["penthos", "patristics", "Πένθος", "ნათელი მწუხარება (პენთოსი)", "Bright Sadness (Penthos)", "წმ. იოანე კიბისაღმწერლის „სახარებისეული ცრემლი“, რომელიც ადამიანს სიმშვიდესა და სითბოს ანიჭებს.", "John Climacus's joy-bearing sorrow that softens the heart toward compassion.", "john-climacus"],
  ["catharsis", "patristics", "Κάθαρσις", "განწმენდა (კათარზისი)", "Purification (Catharsis)", "სულიერი ზრდის პირველი საფეხური: გულის გათავისუფლება წყენისა და სიბრაზისგან.", "The first stage of spiritual ascent: healing the heart from resentment and illusion.", "gregory-nyssa"],
  ["theoria", "patristics", "Θεωρία", "მჭვრეტელობა (თეორია)", "Contemplation (Theoria)", "სამყაროსა და წმინდა წერილის სიღრმისეული ხედვა განწმენდილი გონებით.", "Illuminated contemplation perceiving the divine meaning woven through creation.", "maximus"],
  ["logoi-of-beings", "patristics", "Λόγοι τῶν ὄντων", "ქმნილებათა ლოგოსები", "Logoi of Creation", "მაქსიმე აღმსარებლის ხედვა: ყოველ ხეს, ქვასა და ადამიანს აქვს თავისი უნიკალური ჩანაფიქრი ღმერთში.", "Maximus the Confessor's insight that every creature bears a unique divine intention (logos).", "maximus"],
  ["desert-fathers", "patristics", "Ἀποφθέγματα Πατέρων", "უდაბნოს მამები", "Desert Fathers & Mothers", "IV საუკუნის ეგვიპტისა და სირიის მოღვაწეები, რომლებმაც სულიერი ფსიქოლოგიის სკოლა შექმნეს.", "4th-century ascetics of Egypt and Syria who pioneered radical honesty and compassion.", "isaac-syrian"],
  ["cappadocians", "patristics", "Καππαδόκες Πατέρες", "კაპადოკიელი მამები", "Cappadocian Fathers", "ბასილი დიდი, გრიგოლ ღვთისმეტყველი, გრიგოლ ნოსელი და წმ. მაკრინა — IV ს. თეოლოგიური მწვერვალი.", "Basil, Gregory of Nazianzus, Gregory of Nyssa, and Macrina—architects of Trinitarian thought.", "st-macrina"],
  ["alexandrian-school", "patristics", "Σχολὴ Ἀλεξανδρείας", "ალექსანდრიის სკოლა", "Alexandrian School", "კლიმენტი, ორიგენე, ათანასე — წმინდა წერილის სიმბოლური და ფილოსოფიური წაკითხვის ცენტრი.", "Home of Clement, Origen, and Athanasius—bridging Greek philosophy and allegorical exegesis.", "clement-alexandria"],
  ["antiochian-school", "patristics", "Σχολὴ Ἀντιοχείας", "ანტიოქიის სკოლა", "Antiochian School", "იოანე ოქროპირის ტრადიცია — ტექსტის ისტორიულ-ლიტერატურული სიზუსტე და სოციალური ეთიკა.", "Chrysostom's tradition emphasizing historical-literal exegesis and active social justice.", "chrysostom"],
  ["syriac-mysticism", "patristics", "ܣܘܪܝܝܐ", "სირიული მისტიკა", "Syriac Mysticism", "ეფრემ ასურისა და ისააკ ასურის პოეტური ღვთისმეტყველება უსაზღვრო მოწყალების შესახებ.", "The poetic theology of Ephrem and Isaac the Syrian celebrating boundless divine mercy.", "isaac-syrian"],
  ["patrology", "patristics", "Πατρολογία", "პატროლოგია", "Patrology", "მეცნიერება ადრეული ეკლესიის მამათა (I–VIII სს.) ცხოვრების, ნაწერებისა და აზროვნების შესახებ.", "The scholarly study of the lives, writings, and living theology of the Church Fathers.", "jerome"],

  // === PHILOSOPHY (18) ===
  ["eidos", "philosophy", "Εἶδος / Ἰδέα", "იდეა (ეიდოსი)", "Form / Idea (Eidos)", "პლატონის მარადიული პირველსახე, რომლის ანარეკლიც არის ხილული სამყარო.", "Plato's eternal archetype of beauty, justice, and truth reflected in the material world.", "plato"],
  ["eudaimonia", "philosophy", "Εὐδαιμονία", "ევდემონია (სისავსე)", "Eudaimonia (Flourishing)", "არისტოტელეს ცნება: არა წამიერი სიამოვნება, არამედ სათნოებით სავსე, აზრიანი ცხოვრება.", "Aristotle's highest human good: not fleeting pleasure, but deep flourishing through virtue.", "aristotle"],
  ["phronesis", "philosophy", "Φρόνησις", "ფრონესისი (პრაქტიკული სიბრძნე)", "Phronesis", "სწორი გადაწყვეტილების მიღების ხელოვნება კონკრეტულ ცხოვრებისეულ სიტუაციაში.", "Practical wisdom—knowing how to act rightly in concrete, ambiguous situations.", "aristotle"],
  ["ataraxia", "philosophy", "Ἀταραξία", "ატარაქსია", "Ataraxia", "სტოიკოსთა შინაგანი აუღელვებლობა გარეგანი ქარიშხლებისა და შიშების წინაშე.", "Stoic inner steadiness and tranquility in the face of fortune and fear.", "stoics"],
  ["hen-the-one", "philosophy", "Τὸ Ἕν", "ერთი (პლოტინე / პროკლე)", "The One (Hen)", "ნეოპლატონიზმის უმაღლესი წყარო, რომელსაც იოანე პეტრიწმა გელათში ქრისტიანული განმარტება მისცა.", "Neoplatonism's ineffable source of unity, interpreted in Georgian by Ioane Petritsi at Gelati.", "plotinus"],
  ["maieutics", "philosophy", "Μαιευτική", "მაიევტიკა", "Socratic Maieutics", "სოკრატეს დიალოგის მეთოდი: კითხვებით ადამიანში ჭეშმარიტების „დაბადება“.", "Socrates's art of questioning to help another mind give birth to clarity.", "socrates"],
  ["panta-rhei", "philosophy", "Πάντα ῥεῖ", "ყველაფერი მიედინება", "Panta Rhei", "ჰერაკლიტეს ხედვა მუდმივი ცვალებადობის შესახებ, რომელსაც შინაგანი ლოგოსი აწესრიგებს.", "Heraclitus's insight that all things flow, yet are held in tension by a hidden Logos.", "heraclitus"],
  ["scholasticism", "philosophy", "Scholastica", "სქოლასტიკა", "Scholasticism", "თომა აკვინელის სისტემატური მეთოდი: რწმენისა და არისტოტელეს გონების დიალოგი.", "Aquinas's rigorous synthesis placing Christian revelation in dialogue with Aristotelian reason.", "aquinas"],
  ["coincidentia-oppositorum", "philosophy", "Coincidentia oppositorum", "საპირისპიროთა თანხვედრა", "Coincidence of Opposites", "ნიკოლოზ კუზელის იდეა, რომ უსასრულო ღმერთში ადამიანური წინააღმდეგობები ერთიანდება.", "Nicholas of Cusa's insight that finite contradictions converge in the infinite God.", "nicolas-cusa"],
  ["esprit-de-finesse", "philosophy", "Esprit de finesse", "გულის ლოგიკა (პასკალი)", "Logic of the Heart", "ბლეზ პასკალი: „გულს აქვს თავისი მიზეზები, რომლებიც გონებამ არ იცის“.", "Pascal's intuitive perception of truth that complements mathematical geometry.", "pascal"],
  ["leap-of-faith", "philosophy", "Troens spring", "რწმენის ნახტომი", "Leap of Faith", "კირკეგორის ეგზისტენციალური არჩევანი: რწმენა იწყება იქ, სადაც ცივი გათვლა მთავრდება.", "Kierkegaard's personal existential commitment beyond detached calculation.", "kierkegaard"],
  ["categorical-imperative", "philosophy", "Kategorischer Imperativ", "კატეგორიული იმპერატივი", "Categorical Imperative", "კანტის ეთიკური კანონი: ადამიანი ყოველთვის მიზანია და არასდროს — მხოლოდ საშუალება.", "Kant's moral principle: always treat humanity as an end in itself, never merely as a means.", "kant"],
  ["dasein", "philosophy", "Dasein", "დაზაინი (აქ-ყოფნა)", "Dasein", "ჰაიდეგერის ცნება ადამიანზე, როგორც არსებაზე, რომელიც საკუთარი ყოფნის აზრს კითხულობს.", "Heidegger's term for human existence as the being that questions the meaning of Being.", "heidegger"],
  ["face-of-the-other", "philosophy", "Le visage d'Autrui", "სხვისი სახე (ლევინასი)", "Face of the Other", "ემანუელ ლევინასი: სხვა ადამიანის სახე ჩემში მყისიერ ეთიკურ პასუხისმგებლობას ბადებს.", "Emmanuel Levinas's ethics: encountering another person's face calls us to immediate responsibility.", "levinas"],
  ["banality-of-evil", "philosophy", "Banality of Evil", "ბოროტების ბანალურობა", "Banality of Evil", "ჰანა არენდტის გაფრთხილება: დიდი ბოროტება ხშირად ფიქრზე უარის თქმითა და ბრმა მორჩილებით იწყება.", "Hannah Arendt's warning that catastrophe often grows from thoughtlessness and blind conformity.", "arendt"],
  ["attention-weil", "philosophy", "L'attention", "წმინდა ყურადღება (სიმონა ვეილი)", "Pure Attention", "სიმონა ვეილი: „ყურადღება სულის ყველაზე იშვიათი და წმინდა სიუხვეა — იგი ლოცვის ტოლფასია“.", "Simone Weil's insight that unselfish, undivided attention is the purest form of prayer.", "simone-weil"],
  ["topos-of-thought", "philosophy", "აზრის ტოპოლოგია", "ცნობიერების ძალისხმევა", "Effort of Consciousness", "მერაბ მამარდაშვილი: ადამიანი ავტომატურად კი არ არსებობს, არამედ ყოველ წამს ხელახლა იბადება აზრში.", "Merab Mamardashvili: humanity is not automatic—it is reborn through each conscious act of thought.", "mamardashvili"],
  ["harmony-of-spheres", "philosophy", "Harmonices Mundi", "სამყაროს ჰარმონია", "Harmony of the World", "კეპლერისა და გალილეის რწმენა, რომ ბუნების მათემატიკური კანონები შემოქმედის ენაა.", "Kepler and Galileo's conviction that mathematical laws reveal the intelligible beauty of creation.", "kepler"],

  // === LITURGY & SACRED ART (14) ===
  ["eucharist", "liturgy", "Εὐχαριστία", "ევქარისტია (მადლიერება)", "Eucharist", "ეკლესიის ცენტრალური საიდუმლო — ქრისტეს სისხლთან და ხორცთან ზიარება და სამყაროს მადლიერება.", "The Church's central sacrament of thanksgiving and communion with Christ.", "chrysostom"],
  ["liturgy", "liturgy", "Λειτουργία", "ლიტურგია (საერთო საქმე)", "Liturgy", "სიტყვასიტყვით „საერთო საქმე“ — ზეცისა და მიწის შეხვედრა საერთო ლოცვასა და გალობაში.", "Literally 'the work of the people'—heaven and earth meeting in shared worship and chant.", "chrysostom"],
  ["icon", "liturgy", "Εἰκών", "ხატი (იკონა)", "Icon", "„ფანჯარა მარადისობაში“ — უკუპერსპექტივით დაწერილი საღვთისმეტყველო სახე და არა ჩვეულებრივი პორტრეტი.", "A 'window into eternity' painted in reverse perspective to invite prayerful encounter.", "andrei-rublev"],
  ["reverse-perspective", "liturgy", "უკუპერსპექტივა", "უკუპერსპექტივა", "Reverse Perspective", "ხატწერის გეომეტრია, სადაც ხაზები მაყურებლისკენ იხსნება — ხატი თავად გიყურებს და გეძახის.", "Iconographic geometry where lines open toward the viewer, placing you inside the sacred encounter.", "andrei-rublev"],
  ["trisagion", "liturgy", "Τρισάγιον", "სამწმიდაობა", "Trisagion", "„წმიდაო ღმერთო, წმიდაო ძლიერო, წმიდაო უკუდავო, შეგჳწყალენ ჩუენ“ — V საუკუნის უძველესი ჰიმნი.", "'Holy God, Holy Mighty, Holy Immortal, have mercy on us'—ancient 5th-century liturgical hymn.", "chalcedon-451"],
  ["epiclesis", "liturgy", "Ἐπίκλησις", "ეპიკლეზა", "Epiclesis", "სულიწმიდის მოხმობა ევქარისტიულ ძღვენზე და მთელ შეკრებილ თემზე.", "The solemn invocation of the Holy Spirit upon the eucharistic gifts and gathered community.", "basil-great"],
  ["anamnesis", "liturgy", "Ἀνάμνησις", "ანამნეზისი (ცოცხალი ხსოვნა)", "Anamnesis", "არა უბრალოდ წარსულის გახსენება, არამედ ქრისტეს აღდგომის აქ და ახლა თანამყოფობა.", "Living liturgical remembrance that makes Christ's saving work present here and now.", "luke"],
  ["iconostasis", "liturgy", "Εἰκονοστάσιον", "კანკელი (იკონოსტასი)", "Iconostasis", "ხატების კედელი, რომელიც საკურთხეველსა და ტაძარს კი არ ყოფს, არამედ ვიზუალურად აერთებს.", "The wall of icons that does not divide sanctuary and nave, but unites heaven and earth visually.", "andrei-rublev"],
  ["akathist", "liturgy", "Ἀκάθιστος ὕμνος", "დაუჯდომელი (აკათისტო)", "Akathist Hymn", "ფეხზე დგომით საკითხავი სადღესასწაულო ჰიმნი, შედგენილი 24 კონდაკისა და იკოსისგან.", "A standing hymn of praise composed of 24 stanzas, crowned by the Akathist to the Theotokos.", "ephrem-syrian"],
  ["vespers", "liturgy", "Ἑσπερινός", "მწუხრი", "Vespers", "საეკლესიო დღის დასაწყისი მზის ჩასვლისას — 103-ე ფსალმუნით და „ნათელი მხიარულით“.", "The opening of the liturgical day at sunset with Psalm 104 and 'O Gladsome Light'.", "basil-great"],
  ["matins", "liturgy", "Ὄρθρος", "ცისკარი", "Matins (Orthros)", "განთიადის მსახურება, რომელიც სიბნელიდან აღდგომის სინათლისკენ სვლას ასახავს.", "The dawn service moving from night vigil into the light of Resurrection.", "ps-110"],
  ["troparion", "liturgy", "Τροπάριον", "ტროპარი", "Troparion", "დღესასწაულის ან წმინდანის არსის შემკვრელი მოკლე, მელოდიური საგალობელი.", "A concise liturgical hymn summarizing the theological heart of a feast or saint.", "ephrem-syrian"],
  ["sacred-polyphony", "liturgy", "ქართული გალობა", "სამხმიანი გალობა", "Sacred Polyphony", "ქართული ეკლესიის უნიკალური 3-ხმიანი აკუსტიკური არქიტექტურა (გელათისა და სვეტიცხოვლის სკოლები).", "Georgia's unique three-voice sacred chant architecture (Gelati & Svetitskhoveli schools).", "bach"],
  ["tintinnabuli", "liturgy", "Tintinnabuli", "ტინტინაბული (არვო პერტი)", "Tintinnabuli", "არვო პერტის თანამედროვე მუსიკალური სიჩუმე, შთაგონებული ადრეული ქრისტიანული გალობით.", "Arvo Pärt's luminous modern musical minimalism inspired by early Christian chant and silence.", "arvo-part"],

  // === GEORGIAN HERITAGE (16) ===
  ["asomtavruli", "georgia", "ႠႱႭႫႧႠႥႰႳႪႨ", "ასომთავრული", "Asomtavruli", "უძველესი ქართული მონუმენტური დამწერლობა (V ს. ბოლნისის სიონი, ბირ ელ-ყუტი).", "The earliest monumental Georgian script attested in 5th-century Palestine and Bolnisi Sioni.", "st-nino"],
  ["nuskhuri", "georgia", "ⴌⴓⴑⴞⴓⴐⴈ", "ნუსხური", "Nuskhuri", "IX–XI საუკუნეების საეკლესიო-სამწიგნობრო დამწერლობა (ოშკის ბიბლია, ათონის ხელნაწერები).", "The angular ecclesiastical book script of Georgia's 9th–11th century monastic renaissance.", "ekvtime-mtatsmindeli"],
  ["mkhedruli", "georgia", "მხედრული", "მხედრული", "Mkhedruli", "თანამედროვე ქართული ანბანი, რომელიც X საუკუნიდან ჩამოყალიბდა და UNESCO-ს მემკვიდრეობაა.", "Modern flowing Georgian alphabet evolving since the 10th century—UNESCO Intangible Heritage.", "david-builder"],
  ["iviron-athos", "georgia", "Μονὴ Ἰβήρων", "ათონის ივერთა მონასტერი", "Iviron Monastery (Athos)", "980 წელს იოანე და თორნიკე ერისთავის მიერ დაარსებული ქართული კულტურის მთავარი ევროპული ცენტრი.", "Founded in 980 AD on Mount Athos—the premier European center of Georgian scholarship.", "ekvtime-mtatsmindeli"],
  ["gelati-academy", "georgia", "გელათის აკადემია", "გელათის აკადემია", "Gelati Academy", "1106 წელს დავით აღმაშენებლის მიერ დაარსებული „სხვა ათენი და მეორე იერუსალიმი“.", "Founded in 1106 by King David IV as 'a second Athens and another Jerusalem'.", "david-builder"],
  ["tao-klarjeti", "georgia", "ტაო-კლარჯეთი", "ტაო-კლარჯეთის უდაბნონი", "Tao-Klarjeti Monasteries", "წმ. გრიგოლ ხანძთელის მიერ შექმნილი XII მონასტრისა და სკრიპტორიუმის ქსელი (VIII–X სს.).", "The 8th–10th century network of twelve monasteries and scriptoria led by Grigol of Khandzta.", "giorgi-mtatsmindeli"],
  ["autocephaly", "georgia", "Αὐτοκεφαλία", "საქართველოს ეკლესიის ავტოკეფალია", "Georgian Autocephaly", "V საუკუნეში (ვახტანგ გორგასლის ეპოქაში) მოპოვებული და 1917 წელს აღდგენილი სულიერი დამოუკიდებლობა.", "Ecclesiastical independence established in the 5th century and restored in 1917.", "giorgi-mtatsmindeli"],
  ["cross-monastery", "georgia", "ჯვრის მონასტერი", "იერუსალიმის ჯვრის მონასტერი", "Monastery of the Cross", "XI ს. პროხორე შავთელის მიერ აშენებული ქართული სავანე იერუსალიმში (შოთა რუსთაველის ფრესკა).", "11th-century Georgian monastery in Jerusalem housing the famed fresco of Shota Rustaveli.", "giorgi-mtatsmindeli"],
  ["black-mountain", "georgia", "შავი მთა", "შავი მთის ქართული სკოლა", "Black Mountain (Antioch)", "ანტიოქიასთან მდებარე მონასტრები, სადაც ეფრემ მცირემ ქართული სამეცნიერო ტერმინოლოგია შექმნა.", "Monastic center near Antioch where Ephrem Mtsire forged Georgian philosophical translation.", "ephrem-mtsire"],
  ["hellenophile-school", "georgia", "ელინოფილური სკოლა", "ელინოფილური მთარგმნელობითი სკოლა", "Georgian Hellenophile School", "ეფრემ მცირის, არსენ იყალთოელისა და პეტრიწის სკოლა — ბერძნული დედნის უზუსტესი ფილოსოფიური თარგმანი.", "The 11th–12th c. school achieving rigorous philosophical fidelity to Greek originals.", "arsen-ikaltoeli"],
  ["khandzta-charter", "georgia", "ქართლი ფრიადი ქუეყანა", "მერჩულეს ფორმულა", "Merchule's Formula (951)", "„ქართლად ფრიადი ქუეყანაჲ აღირაცხების, რომელსაცა შინა ქართულითა ენითა ჟამი შეიწირვის“.", "951 AD manifesto defining Georgia through shared liturgical language and spiritual culture.", "giorgi-mtatsmindeli"],
  ["ruis-urbnisi", "georgia", "რუის-ურბნისის კრება", "რუის-ურბნისის კრება (1103)", "Council of Ruis-Urbnisi", "დავით აღმაშენებლის დიდი საეკლესიო რეფორმა, რომელმაც საქართველოს ოქროს ხანა გახსნა.", "King David IV's landmark 1103 reform council inaugurating Georgia's Golden Age.", "david-builder"],
  ["sinai-georgians", "georgia", "სინას ქართული კოლექცია", "სინას ქართული ხელნაწერები", "Sinai Georgian Manuscripts", "წმ. ეკატერინეს მონასტერში დაცული უნიკალური ქართული კოდექსები (იოანე ზოსიმე).", "Priceless Georgian manuscripts preserved at St. Catherine's Monastery on Mount Sinai.", "ioane-zosime"],
  ["takaishvili-treasure", "georgia", "ექვთიმე თაყაიშვილი", "საქართველოს განძის მცველი", "Guardian of Georgian Treasure", "წმ. ექვთიმე ღვთისკაცი — 24 წელი ემიგრაციაში იცავდა ქართულ ხელნაწერებსა და სიწმინდეებს.", "St. Ekvtime Takaishvili safeguarded Georgia's national manuscripts and icons for 24 years in exile.", "ekvtime-takaishvili"],
  ["peradze-sacrifice", "georgia", "გრიგოლ ფერაძე", "წმ. გრიგოლ ფერაძე", "St. Grigol Peradze", "ოქსფორდისა და ვარშავის პატროლოგი, რომელმაც 1942 წელს აუშვიცში მრავალშვილიანი მამის ნაცვლად სიცოცხლე დადო.", "Oxford/Warsaw patristics scholar who gave his life in Auschwitz (1942) to save a fellow prisoner.", "grigol-peradze"],
  ["chavchavadze-triad", "georgia", "ენა, მამული, სარწმუნოება", "ილიას სამება", "Ilia's Cultural Triad", "წმ. ილია მართლის ფორმულა ეროვნული ღირსების, განათლებისა და ქრისტიანული ჰუმანიზმის ერთიანობაზე.", "St. Ilia Chavchavadze's synthesis of language, homeland, faith, and modern civic renewal.", "ilia-chavchavadze"],

  // === ETHICS, SCIENCE & MODERN DIALOGUE (14) ===
  ["agape-ethics", "ethics", "Ἀγάπη", "სამოყვასო ეთიკა", "Neighbor Ethics", "სახარების მთავარი საზომი: როგორ ექცევი ყველაზე დაუცველ ადამიანს (მათე 25).", "The Gospel's core measure of faith: how we treat the most vulnerable neighbor (Matt 25).", "matthew-sermon"],
  ["forgiveness", "ethics", "Ἄφεσις", "პატიება (აფესისი)", "Forgiveness", "არა უსამართლობის დავიწყება, არამედ შურისძიების ჯაჭვის გაწყვეტა მომავლის გადასარჩენად.", "Not erasing injustice, but breaking the endless cycle of vengeance to liberate the future.", "luke"],
  ["hospitality", "ethics", "Φιλοξενία", "სტუმართმოყვარეობა (ფილოქსენია)", "Sacred Hospitality", "სიტყვასიტყვით „უცხოს სიყვარული“ — აბრაამის მამრეს მუხიდან ქართულ „სტუმარი ღვთისაა“-მდე.", "Literally 'love of the stranger'—from Abraham at Mamre to Georgia's sacred hospitality.", "vazha-pshavela"],
  ["conscience", "ethics", "Συνείδησις", "სინდისი", "Conscience", "ადამიანის შინაგანი ზნეობრივი კომპასი, რომელსაც ვერცერთი სახელმწიფო ვერ აუქმებს.", "The inviolable inner moral witness that no earthly authority can override.", "bonhoeffer"],
  ["costly-grace", "ethics", "Teure Gnade", "ძვირფასი მადლი (ბონჰოფერი)", "Costly Grace", "დიტრიხ ბონჰოფერი: ნამდვილი რწმენა კომფორტული ლოზუნგი კი არა, სიმართლისთვის პასუხისმგებლობაა.", "Dietrich Bonhoeffer: authentic grace is not cheap comfort, but courageous moral discipleship.", "bonhoeffer"],
  ["beloved-community", "ethics", "Beloved Community", "საყვარელი თემი (მ. ლ. კინგი)", "Beloved Community", "მარტინ ლუთერ კინგის ხედვა არაძალადობრივ სამართლიანობასა და ადამიანურ ძმობაზე.", "Martin Luther King Jr.'s vision of nonviolent justice rooted in the Sermon on the Mount.", "mlk"],
  ["jubilee-justice", "ethics", "יוֹבֵל", "იუბილეს სამართლიანობა", "Biblical Jubilee", "ლევიანთა 25: ყოველ 50-ე წელს ვალების პატიება, მიწის დასვენება და თავისუფლების გამოცხადება.", "Leviticus 25: periodic debt release, rest for the earth, and restoration of human freedom.", "amos"],
  ["human-dignity", "ethics", "პიროვნების ღირსება", "პიროვნული უნიკალურობა", "Human Dignity", "ყოველი ადამიანი შეუცვლელი სამყაროა და არა სტატისტიკური ერთეული ან ალგორითმის ობიექტი.", "Every person is an irreproducible universe, never reducible to statistics or algorithms.", "turing"],
  ["faith-and-science", "ethics", "Fides et Ratio", "რწმენა და მეცნიერება", "Faith & Science", "მენდელი, კეპლერი, ნიუტონი: ბუნების კვლევა და ღვთის ძიება ორი განსხვავებული, მაგრამ არა მტრული გზაა.", "Mendel, Kepler, Newton: empirical science and theological meaning answer complementary questions.", "mendel"],
  ["stewardship", "ethics", "Οἰκονομία", "სამყაროს მზრუნველობა", "Ecological Stewardship", "დაბადების 2:15 („დამუშავებად და დაცვად“) — ადამიანი ბუნების მტაცებელი კი არა, მებაღე და მცველია.", "Genesis 2:15 ('to tend and keep'): humanity is called to be creation's guardian, not exploiter.", "gen-1"],
  ["sacred-cinema", "ethics", "Скульптура времени", "დროის ქანდაკება (ტარკოვსკი)", "Sculpting in Time", "ანდრეი ტარკოვსკის კინოპოეტიკა: ხელოვნება როგორც ლოცვა და ადამიანის სულის გამოღვიძება.", "Andrei Tarkovsky's poetic cinema treating art as prayer and spiritual awakening.", "tarkovsky"],
  ["polyphonic-novel", "ethics", "პოლიფონიური სინდისი", "თავისუფლების დრამა (დოსტოევსკი)", "Drama of Freedom", "დოსტოევსკის „ძმები კარამაზოვები“: რწმენა და თავისუფლება იძულების გარეშე.", "Dostoevsky's exploration of freedom, doubt, and active compassion in modern consciousness.", "dostoevsky"],
  ["divine-comedy-vision", "ethics", "L'amor che move il sole", "სიყვარული, რომელიც მზეს ამოძრავებს", "Love Moving the Stars", "დანტეს საბოლოო ხილვა: მთელი კოსმოსის მამოძრავებელი ძალა პიროვნული სიყვარულია.", "Dante's culminating vision of the cosmos moved by personal divine love.", "dante"],
  ["areopagitic-dialogue", "ethics", "პავლე ათენში", "ათენი და იერუსალიმი", "Athens & Jerusalem", "მოციქულ პავლეს სიტყვა არეოპაგზე (საქმე 17): რწმენისა და კულტურის ღია, პატივისცემითი დიალოგი.", "Paul's speech at the Areopagus (Acts 17): respectful dialogue between faith and human culture.", "paul-athens"],
];

export const ENCYCLOPEDIA_100: EncyclopediaEntry[] = RAW_ENCYCLOPEDIA_100.map(
  ([id, category, original, ka, en, defKa, defEn, nodeId]) => ({
    id,
    category,
    original,
    ka,
    en,
    defKa,
    defEn,
    nodeId,
  })
);
