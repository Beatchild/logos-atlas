import type { ReadingPassage } from "@/domain/types";

export const PASSAGES: ReadingPassage[] = [
  {
    id: "john",
    code: "JHN 1:1–5",
    osisRef: "JHN.1.1",
    ka: {
      title: "იოანეს სახარება 1:1–5 — ლოგოსის პროლოგი",
      oldGeorgian: [
        { v: "1", text: "პირველითგან იყო <mark data-note='logos'>სიტყუაჲ</mark>, და სიტყუაჲ იგი იყო ღმრთისა <mark data-note='pros'>თანა</mark>, და ღმერთი იყო სიტყუაჲ იგი." },
        { v: "2", text: "ესე იყო პირველითგან ღმრთისა თანა." },
        { v: "3", text: "ყოველივე მის მიერ შეიქმნა, და თჳნიერ მისა არცა ერთი რაჲ იქმნა, რაოდენი-რაჲ იქმნა." },
        { v: "4", text: "მის თანა ცხორებაჲ იყო და ცხორებაჲ იგი იყო ნათელ კაცთა." },
        { v: "5", text: "და ნათელი იგი ბნელსა შინა ჩანს, და ბნელი იგი მას <mark data-note='katelaben'>ვერ ეწია</mark>." },
      ],
      modern: [
        { v: "1", text: "დასაწყისში იყო <mark data-note='logos'>სიტყვა</mark>, და სიტყვა იყო ღმერთთან, და სიტყვა იყო ღმერთი." },
        { v: "2", text: "ის იყო დასაწყისში ღმერთთან." },
        { v: "3", text: "ყველაფერი მის მიერ შეიქმნა და მის გარეშე არაფერი შექმნილა, რაც კი შეიქმნა." },
        { v: "4", text: "მასში იყო სიცოცხლე და სიცოცხლე იყო ადამიანთა სინათლე." },
        { v: "5", text: "სინათლე ბნელში ანათებს და ბნელმა <mark data-note='katelaben'>ვერ მოიცვა</mark> იგი." },
      ],
      original: [
        { v: "1", text: "Ἐν ἀρχῇ ἦν ὁ <mark data-note='logos'>Λόγος</mark>, καὶ ὁ Λόγος ἦν <mark data-note='pros'>πρὸς</mark> τὸν Θεόν, καὶ Θεὸς ἦν ὁ Λόγος." },
        { v: "2", text: "οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν Θεόν." },
        { v: "3", text: "πάντα δι’ αὐτοῦ ἐγένετο, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν ὃ γέγονεν." },
        { v: "4", text: "ἐν αὐτῷ ζωὴ ἦν, καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων·" },
        { v: "5", text: "καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει, καὶ ἡ σκοτία αὐτὸ οὐ <mark data-note='katelaben'>κατέλαβεν</mark>." },
      ],
      notes: {
        logos: "Λόγος (G3056): მხოლოდ „სიტყვა“ არ არის — ერთდროულად ნიშნავს აზრს, გონს, წესრიგსა და შემოქმედებით მეტყველებას.",
        pros: "πρὸς (G4314): დინამიკური წინდებული — „პირისპირ მიმართული“, ცოცხალი ურთიერთობა.",
        katelaben: "κατέλαβεν (G2638): ორმაგი აზრი — „ვერ ჩააქრო/დაამარცხა“ და „ვერ ჩასწვდა“. ძველი ქართული „ვერ ეწია“ ორივეს იტევს.",
      },
      chiasm: [
        { code: "A", level: 0, label: "1:1–2 · ლოგოსი ღმერთთან (მარადისობა)" },
        { code: "B", level: 1, label: "1:3–5 · შესაქმე და სინათლე ბნელში" },
        { code: "C", level: 2, label: "1:12–13 · ღვთის შვილებად გახდომის ძალაუფლება (აზრობრივი ცენტრი)", highlight: true },
        { code: "B'", level: 1, label: "1:14 · სიტყვა ხორციელ იქმნა (ახალი სინათლე)" },
        { code: "A'", level: 0, label: "1:18 · მხოლოდშობილი მამის წიაღში (მარადისობა)" },
      ],
      prism: {
        literal: { label: "1. ისტორიული", text: "I საუკუნის ბოლოს ეფესოში დაწერილი პროლოგი, რომელიც ერთდროულად ესაუბრება ებრაელ მკითხველს (დაბადება 1) და ბერძენ ფილოსოფოსს (ლოგოსი)." },
        allegorical: { label: "2. ალეგორიული", text: "შესაქმის პირველი ნათელი („იყავნ ნათელი“) აქ იხსნება არა როგორც ფიზიკური მზე, არამედ როგორც შემოქმედი სიბრძნე, რომელიც სიბნელეში შედის." },
        moral: { label: "3. მორალური", text: "ადამიანის სიცოცხლე მხოლოდ ბიოლოგია არ არის — მასში ანათებს სინდისი, აზრი და თავისუფალი არჩევანი." },
        anagogical: { label: "4. მისტიკური", text: "დროისა და მარადისობის გადაკვეთა: ის, რაც „დასაბამად“ იყო, უსასრულოდ რჩება სამყაროს მიზნად (მაქსიმე აღმსარებელი)." },
      },
    },
    en: {
      title: "Gospel of John 1:1–5 — The Logos Prologue",
      oldGeorgian: [
        { v: "1", text: "Pirvelitgan iqo <mark data-note='logos'>Sitquai</mark>, da sitquai igi iqo Ghmrtisa <mark data-note='pros'>tana</mark>, da Ghmerti iqo sitquai igi. (11th-c. Athonite Georgian)" },
        { v: "2", text: "Ese iqo pirvelitgan Ghmrtisa tana." },
        { v: "3", text: "Qovelive mis mier sheiqmna..." },
        { v: "4", text: "Mis tana tskhorebai iqo da tskhorebai igi iqo natel katsta." },
        { v: "5", text: "Da nateli igi bnelsa shina chans, da bneli igi mas <mark data-note='katelaben'>ver etsia</mark>." },
      ],
      modern: [
        { v: "1", text: "In the beginning was the <mark data-note='logos'>Word</mark>, and the Word was <mark data-note='pros'>with</mark> God, and the Word was God." },
        { v: "2", text: "He was in the beginning with God." },
        { v: "3", text: "All things were made through him, and without him was not anything made." },
        { v: "4", text: "In him was life, and the life was the light of humanity." },
        { v: "5", text: "The light shines in the darkness, and the darkness has not <mark data-note='katelaben'>overcome</mark> it." },
      ],
      original: [
        { v: "1", text: "Ἐν ἀρχῇ ἦν ὁ <mark data-note='logos'>Λόγος</mark>, καὶ ὁ Λόγος ἦν <mark data-note='pros'>πρὸς</mark> τὸν Θεόν, καὶ Θεὸς ἦν ὁ Λόγος." },
        { v: "2", text: "οὗτος ἦν ἐν ἀρχῇ πρὸς τὸν Θεόν." },
        { v: "3", text: "πάντα δι’ αὐτοῦ ἐγένετο, καὶ χωρὶς αὐτοῦ ἐγένετο οὐδὲ ἕν ὃ γέγονεν." },
        { v: "4", text: "ἐν αὐτῷ ζωὴ ἦν, καὶ ἡ ζωὴ ἦν τὸ φῶς τῶν ἀνθρώπων·" },
        { v: "5", text: "καὶ τὸ φῶς ἐν τῇ σκοτίᾳ φαίνει, καὶ ἡ σκοτία αὐτὸ οὐ <mark data-note='katelaben'>κατέλαβεν</mark>." },
      ],
      notes: {
        logos: "Λόγος (G3056): Unites meaning, reason, cosmic pattern, and creative speech.",
        pros: "πρὸς (G4314): Dynamic 'face-to-face toward' — living relationality.",
        katelaben: "κατέλαβεν (G2638): Deliberate double meaning — neither extinguished nor comprehended.",
      },
      chiasm: [
        { code: "A", level: 0, label: "1:1–2 · The Logos with God (Eternity)" },
        { code: "B", level: 1, label: "1:3–5 · Creation & Light Shining in Darkness" },
        { code: "C", level: 2, label: "1:12–13 · Empowered to Become Children of God (Pivot Center)", highlight: true },
        { code: "B'", level: 1, label: "1:14 · The Word Became Flesh (New Light)" },
        { code: "A'", level: 0, label: "1:18 · Only-Begotten in the Father's Bosom (Eternity)" },
      ],
      prism: {
        literal: { label: "1. Historical", text: "A late 1st-century Ephesian prologue crafted to speak fluently to both Jewish Genesis readers and Greek philosophers." },
        allegorical: { label: "2. Allegorical", text: "Creation's primal light ('Let there be light') is revealed as Divine Wisdom entering darkened history." },
        moral: { label: "3. Moral", text: "Human existence holds an inner lamp of conscience, meaning, and free resistance to darkness." },
        anagogical: { label: "4. Mystical", text: "Time meets eternity: the Origin 'in the beginning' is also creation's eternal destiny." },
      },
    },
  },
  {
    id: "genesis",
    code: "GEN 1:1–3",
    osisRef: "GEN.1.1",
    ka: {
      title: "დაბადება 1:1–3 — შესაქმის პირველი აკორდი",
      oldGeorgian: [
        { v: "1", text: "<mark data-note='bereshit'>დასაბამად</mark> ქმნნა ღმერთმან ცაჲ და ქუეყანაჲ." },
        { v: "2", text: "ხოლო ქუეყანაჲ იყო უხილავ და განუმზადებელ, და <mark data-note='ruach'>სული ღმრთისაჲ</mark> იქცეოდა ზედა წყალთა." },
        { v: "3", text: "და თქუა ღმერთმან: <mark data-note='or'>იქმენინ ნათელი!</mark> და იქმნა ნათელი." },
      ],
      modern: [
        { v: "1", text: "<mark data-note='bereshit'>თავდაპირველად</mark> ღმერთმა შექმნა ცა და დედამიწა." },
        { v: "2", text: "დედამიწა იყო უსახო და უდაბური, და <mark data-note='ruach'>ღვთის სული</mark> იძვროდა წყალთა ზედა." },
        { v: "3", text: "და თქვა ღმერთმა: <mark data-note='or'>იყოს ნათელი!</mark> და იქმნა ნათელი." },
      ],
      original: [
        { v: "1", text: "<mark data-note='bereshit'>בְּרֵאשִׁית</mark> בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ (LXX: Ἐν ἀρχῇ)" },
        { v: "2", text: "וְהָאָרֶץ הָיְתָה תֹהוּ וָבֹהוּ... <mark data-note='ruach'>וְרוּחַ אֱלֹהִים</mark> מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם" },
        { v: "3", text: "וַיֹּאמֶר אֱלֹהִים <mark data-note='or'>יְהִי אוֹר</mark> וַיְהִי־אוֹר" },
      ],
      notes: {
        bereshit: "בְּרֵאשִׁית (Bereshit) / Ἐν ἀρχῇ: არა მხოლოდ დროის წერტილი, არამედ „საწყისი პრინციპი“ — სწორედ ეს სიტყვა აიღო იოანემ 1:1-ში.",
        ruach: "רוּחַ (Ruach): ერთდროულად „სული“, „სუნთქვა“ და „ქარი“ — ფრინველივით ფრთებგაშლილი შემოქმედი სიცოცხლე (მერახეფეთ).",
        or: "יְהִי אוֹר (Yehi Or): სამყაროს პირველი საჩუქარი სინათლეა — მზეზე და ვარსკვლავებზე ადრე.",
      },
      chiasm: [
        { code: "A", level: 0, label: "დღე 1 · სინათლე ↔ დღე 4 · მნათობები" },
        { code: "B", level: 1, label: "დღე 2 · ცა და წყლები ↔ დღე 5 · ფრინველები და თევზები" },
        { code: "C", level: 2, label: "დღე 3 · ხმელეთი ↔ დღე 6 · ცხოველები და ადამიანი (Imago Dei)", highlight: true },
        { code: "D", level: 1, label: "დღე 7 · შაბათი — შემოქმედების კოსმიური ტაძარი და სიმშვიდე" },
      ],
      prism: {
        literal: { label: "1. ისტორიული", text: "ლიტურგიული შესაქმის ჰიმნი 6 სიმეტრიულ დღედ (3 დღე სივრცის შექმნა, 3 დღე შევსება), რომლის გვირგვინი მე-7 დღის სიმშვიდეა." },
        allegorical: { label: "2. ალეგორიული", text: "წმ. ბასილი და ავგუსტინე აფრთხილებენ მკითხველს, ექვსი დღე 24-საათიან საათობრივ ქრონიკად არ დაავიწროოს." },
        moral: { label: "3. მორალური", text: "ადამიანის მოწოდებაა ქაოსიდან წესრიგის, სინათლისა და ზრუნვის შექმნა." },
        anagogical: { label: "4. მისტიკური", text: "მე-7 დღეს „საღამო“ აღარ აქვს — ის მარადიული სიხარულისა და კოსმიური ჰარმონიის სიმბოლოა." },
      },
    },
    en: {
      title: "Genesis 1:1–3 — Opening Chord of Creation",
      oldGeorgian: [
        { v: "1", text: "<mark data-note='bereshit'>Dasabamad</mark> qmnna Ghmertman tsai da queqanai. (Mtskheta Codex)" },
        { v: "2", text: "Da <mark data-note='ruach'>suli Ghmrtisai</mark> iqtseoda zeda tsqalta." },
        { v: "3", text: "Da tqua Ghmertman: <mark data-note='or'>Iqmenin nateli!</mark> Da iqmna nateli." },
      ],
      modern: [
        { v: "1", text: "<mark data-note='bereshit'>In the beginning</mark>, God created the heavens and the earth." },
        { v: "2", text: "And the <mark data-note='ruach'>Spirit of God</mark> was hovering over the face of the waters." },
        { v: "3", text: "And God said, <mark data-note='or'>'Let there be light,'</mark> and there was light." },
      ],
      original: [
        { v: "1", text: "<mark data-note='bereshit'>בְּרֵאשִׁית</mark> בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ (LXX: Ἐν ἀρχῇ)" },
        { v: "2", text: "<mark data-note='ruach'>וְרוּחַ אֱלֹהִים</mark> מְרַחֶפֶת עַל־פְּנֵי הַמָּיִם" },
        { v: "3", text: "וַיֹּאמֶר אֱלֹהִים <mark data-note='or'>יְהִי אוֹר</mark> וַיְהִי־אוֹר" },
      ],
      notes: {
        bereshit: "בְּרֵאשִׁית / Ἐν ἀρχῇ: Both temporal beginning and foundational Principle — echoed verbatim in John 1:1.",
        ruach: "רוּחַ (Ruach): Simultaneously Spirit, breath, and wind hovering like a bird over the deep.",
        or: "יְהִי אוֹר (Yehi Or): Light precedes even sun and stars — intelligible illumination of reality.",
      },
      chiasm: [
        { code: "A", level: 0, label: "Day 1 · Light ↔ Day 4 · Sun, Moon & Stars" },
        { code: "B", level: 1, label: "Day 2 · Sky & Sea ↔ Day 5 · Birds & Fish" },
        { code: "C", level: 2, label: "Day 3 · Dry Land ↔ Day 6 · Land Life & Humanity (Imago Dei)", highlight: true },
        { code: "D", level: 1, label: "Day 7 · Sabbath — Cosmic Temple of Rest & Delight" },
      ],
      prism: {
        literal: { label: "1. Historical", text: "A symmetric liturgical creation poem (3 days forming realms, 3 days filling them), crowned by Sabbath rest." },
        allegorical: { label: "2. Allegorical", text: "Basil and Augustine both read the 'days' beyond crude literalism as ordered unfolding of creation." },
        moral: { label: "3. Moral", text: "Humanity as Imago Dei is called to bring order, beauty, and stewardship into chaos." },
        anagogical: { label: "4. Mystical", text: "The Seventh Day has no evening — symbolizing unending cosmic communion." },
      },
    },
  },
  {
    id: "psalm110",
    code: "PSA 109 LXX / 110 MT",
    osisRef: "PSA.110.1",
    ka: {
      title: "ფსალმუნი 109 (110) — ძველი და ახალი აღთქმის ხიდი",
      oldGeorgian: [
        { v: "1", text: "<mark data-note='lord'>ჰრქუა უფალმან უფალსა ჩემსა</mark>: დაჯედ <mark data-note='right'>მარჯუენით ჩემსა</mark>..." },
        { v: "4", text: "შენ ხარ მღდელ უკუნისამდე <mark data-note='melchizedek'>წესსა მას ზედა მელქისედეკისსა</mark>." },
      ],
      modern: [
        { v: "1", text: "<mark data-note='lord'>უთხრა უფალმა ჩემს უფალს</mark>: დაჯექი <mark data-note='right'>ჩემს მარჯვნივ</mark>..." },
        { v: "4", text: "შენ ხარ მღვდელი უკუნისამდე <mark data-note='melchizedek'>მელქისედეკის წესის მიხედვით</mark>." },
      ],
      original: [
        { v: "1", text: "<mark data-note='lord'>נְאֻם יְהוָה לַאדֹנִי</mark> (LXX: Εἶπεν ὁ Κύριος τῷ κυρίῳ μου) <mark data-note='right'>לִימִינִי</mark>" },
        { v: "4", text: "אַתָּה־כֹהֵן לְעוֹלָם עַל־דִּבְרָתִי <mark data-note='melchizedek'>מַלְכִּי־צֶדֶק</mark>" },
      ],
      notes: {
        lord: "ებრაულში ორი განსხვავებული სიტყვაა (YHWH და Adoni), სეპტუაგინტაში ორივე Kyrios-ით ითარგმნა — სწორედ ამ მუხლზე ეყრდნობა იესო მათე 22:44-ში.",
        right: "„მარჯვნივ ჯდომა“ — სრული ძალაუფლებისა და თანასწორობის უძველესი სიმბოლო (შევიდა ნიკეის მრწამსშიც).",
        melchizedek: "მელქისედეკი (დაბადება 14) — „სიმართლის მეფე“, რომელმაც აბრაამს პური და ღვინო გამოუტანა.",
      },
      chiasm: [
        { code: "A", level: 0, label: "მ. 1 · სამეფო აღსაყდრება („დაჯედ მარჯუენით ჩემსა“)" },
        { code: "B", level: 1, label: "მ. 2–3 · ცისკრის ნამი და მეფობა სიონიდან" },
        { code: "C", level: 2, label: "მ. 4 · მარადიული ფიცი: მელქისედეკის წესის მღვდლობა (ცენტრი)", highlight: true },
        { code: "A'", level: 0, label: "მ. 5–7 · საბოლოო გამარჯვება და თავის ამაღლება" },
      ],
      prism: {
        literal: { label: "1. ისტორიული", text: "დავითის დინასტიის სამეფო ინთრონიზაციის ჰიმნი იერუსალიმში (77 კანონში ნომერი 109, 66 კანონში — 110)." },
        allegorical: { label: "2. ალეგორიული", text: "მელქისედეკის პური და ღვინო (დაბ. 14) ევქარისტიის უძველესი წინასახეა." },
        moral: { label: "3. მორალური", text: "ნამდვილი ავტორიტეტი ძალაუფლებასა (მეფე) და მსახურებას (მღვდელი) ერთმანეთს უერთებს." },
        anagogical: { label: "4. მისტიკური", text: "მრწამსის „დაჯდა მარჯვენით მამისა“ — ადამიანური ბუნების აყვანა მარადისობის წიაღში." },
      },
    },
    en: {
      title: "Psalm 110 (109 LXX) — Bridge of Both Testaments",
      oldGeorgian: [
        { v: "1", text: "<mark data-note='lord'>Hrqua Upalman Upalsa chemsa</mark>: dajed <mark data-note='right'>marjuenit chemsa</mark>..." },
        { v: "4", text: "Shen khar mghdel ukunisamde <mark data-note='melchizedek'>tsessa mas zeda Melkisedekissa</mark>." },
      ],
      modern: [
        { v: "1", text: "<mark data-note='lord'>The LORD says to my Lord</mark>: 'Sit at <mark data-note='right'>my right hand</mark>...'" },
        { v: "4", text: "'You are a priest forever after the <mark data-note='melchizedek'>order of Melchizedek</mark>.'" },
      ],
      original: [
        { v: "1", text: "<mark data-note='lord'>נְאֻם יְהוָה לַאדֹנִי</mark> (LXX: Εἶπεν ὁ Κύριος τῷ κυρίῳ μου) <mark data-note='right'>לִימִינִי</mark>" },
        { v: "4", text: "אַתָּה־כֹהֵן לְעוֹלָם עַל־דִּבְרָתִי <mark data-note='melchizedek'>מַלְכִּי־צֶדֶק</mark>" },
      ],
      notes: {
        lord: "Hebrew distinguishes YHWH and Adoni; the Septuagint translates both Kyrios — the puzzle Jesus poses in Matt 22:44.",
        right: "Sitting at the right hand signifies shared sovereignty and entered the Nicene Creed directly.",
        melchizedek: "Melchizedek (Gen 14) — King of Righteousness who offered bread and wine to Abraham.",
      },
      chiasm: [
        { code: "A", level: 0, label: "v.1 · Royal Enthronement ('Sit at my right hand')" },
        { code: "B", level: 1, label: "v.2–3 · Dew of Dawn & Rule from Zion" },
        { code: "C", level: 2, label: "v.4 · Eternal Oath: Priesthood of Melchizedek (Pivot)", highlight: true },
        { code: "A'", level: 0, label: "v.5–7 · Ultimate Vindication" },
      ],
      prism: {
        literal: { label: "1. Historical", text: "Royal Davidic enthronement psalm (numbered 109 in Orthodox LXX / Georgian canon, 110 in Masoretic)." },
        allegorical: { label: "2. Allegorical", text: "Melchizedek's bread and wine prefigure the Eucharist." },
        moral: { label: "3. Moral", text: "True leadership unites sovereign courage with priestly care." },
        anagogical: { label: "4. Mystical", text: "Humanity itself raised to the right hand of eternity." },
      },
    },
  },
];
