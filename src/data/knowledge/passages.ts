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
  {
    id: "job",
    code: "JOB 38:1–7",
    osisRef: "JOB.38.4",
    ka: {
      title: "იობი 38:1–7 — ქარიშხლის პასუხი და სამყაროს საფუძვლები",
      oldGeorgian: [
        { v: "4", text: "სადა იყავ, <mark data-note='foundation'>რაჟამს დავამყარებდ ქუეყანასა</mark>? მითხარ მე, უკუეთუ გაქუს მეცნიერებაჲ." },
        { v: "7", text: "რაჟამს შეიქმნეს <mark data-note='stars'>ვარსკულავნი</mark>, მაქებდეს მე ჴმითა დიდითა ყოველნი ანგელოზნი ჩემნი." },
      ],
      modern: [
        { v: "4", text: "სად იყავი, <mark data-note='foundation'>როცა დედამიწას ვაფუძნებდი</mark>? მითხარი, თუკი გაქვს გონიერება." },
        { v: "7", text: "როცა ერთად გალობდნენ <mark data-note='stars'>ცისკრის ვარსკვლავნი</mark> და ყიჟინებდნენ ღვთის ძენი." },
      ],
      original: [
        { v: "4", text: "אֵיפֹה הָיִיתָ <mark data-note='foundation'>בְּיָסְדִי־אָרֶץ</mark> הַגֵּד אִם־יָדַעְתָּ בִינָה" },
        { v: "7", text: "בְּרָן־יַחַד <mark data-note='stars'>כּוֹכְבֵי בֹקֶר</mark> וַיָּרִיעוּ כָּל־בְּנֵי אֱלֹהִים" },
      ],
      notes: {
        foundation: "בְּיָסְדִי־אָרֶץ (be-yasdi aretz): არქიტექტურული მეტაფორა — სამყარო წარმოდგენილია როგორც გაზომილი ტაძარი და არა ქაოსი.",
        stars: "כּוֹכְבֵי בֹקֶר (ცისკრის ვარსკვლავნი): შესაქმის პირველი მუსიკა — კეპლერის „სფეროთა ჰარმონიის“ ბიბლიური წყარო.",
      },
      chiasm: [
        { code: "A", level: 0, label: "38:1–3 · ქარიშხლიდან მოსული ხმა და გამოწვევა" },
        { code: "B", level: 1, label: "38:4–6 · დედამიწის საძირკველი და საზომი ლარი" },
        { code: "C", level: 2, label: "38:7 · ცისკრის ვარსკვლავთა გალობა (კოსმიური მშვენიერება)", highlight: true },
        { code: "B'", level: 1, label: "38:8–11 · ზღვის საზღვრები და ქაოსის მოთვინიერება" },
        { code: "A'", level: 0, label: "42:5 · იობის დუმილი და პირისპირ ხედვა" },
      ],
      prism: {
        literal: { label: "1. ისტორიული", text: "ძველი აღთქმის სიბრძნის პოეზიის მწვერვალი, რომელიც უარყოფს მარტივ „ცოდვა = სასჯელი“ მორალიზმს." },
        allegorical: { label: "2. ალეგორიული", text: "სამყაროს „ქვაკუთხედი“ წმინდა მამებთან (გრიგოლ დიდი, ოქროპირი) ქრისტე-ლოგოსის სიმბოლოდ იკითხება." },
        moral: { label: "3. მორალური", text: "გულწრფელი პროტესტი და კითხვა ღვთისთვის უფრო ძვირფასია, ვიდრე იობის მეგობრების ყალბი ფორმულები." },
        anagogical: { label: "4. მისტიკური", text: "ტანჯვის საიდუმლო იხსნება არა მშრალი არგუმენტით, არამედ სამყაროს უსაზღვრო მშვენიერებასთან შეხვედრით." },
      },
    },
    en: {
      title: "Job 38:1–7 — Voice from the Whirlwind & Cosmic Foundations",
      oldGeorgian: [
        { v: "4", text: "Sada iqav, <mark data-note='foundation'>razhams davamqarebd kueqanasa</mark>? Mitkhar me, ukuetu gakus metsnierebai." },
        { v: "7", text: "Razhams sheikmnes <mark data-note='stars'>varskulavni</mark>, makebdes me khmita didita qovelni angelozni chemni." },
      ],
      modern: [
        { v: "4", text: "Where were you when I <mark data-note='foundation'>laid the foundation of the earth</mark>? Tell me, if you have understanding." },
        { v: "7", text: "When the <mark data-note='stars'>morning stars</mark> sang together and all the sons of God shouted for joy." },
      ],
      original: [
        { v: "4", text: "אֵיפֹה הָיִיתָ <mark data-note='foundation'>בְּיָסְדִי־אָרֶץ</mark> הַגֵּד אִם־יָדַעְתָּ בִינָה" },
        { v: "7", text: "בְּרָן־יַחַד <mark data-note='stars'>כּוֹכְבֵי בֹקֶר</mark> וַיָּרִיעוּ כָּל־בְּנֵי אֱלֹהִים" },
      ],
      notes: {
        foundation: "Architectural Hebrew metaphor depicting creation as a measured cosmic sanctuary rather than blind chaos.",
        stars: "The 'morning stars singing together' inspired Kepler's Harmonices Mundi and medieval cosmic music.",
      },
      chiasm: [
        { code: "A", level: 0, label: "38:1–3 · Voice from the Whirlwind" },
        { code: "B", level: 1, label: "38:4–6 · Earth's Cornerstone & Measuring Line" },
        { code: "C", level: 2, label: "38:7 · Morning Stars Singing Together (Cosmic Wonder)", highlight: true },
        { code: "B'", level: 1, label: "38:8–11 · Boundaries Set for the Sea" },
        { code: "A'", level: 0, label: "42:5 · Job's Silence & Direct Encounter" },
      ],
      prism: {
        literal: { label: "1. Historical", text: "Pinnacle of Hebrew wisdom drama dismantling simplistic retribution theology." },
        allegorical: { label: "2. Allegorical", text: "Patristic exegesis reads the cosmic cornerstone as Christ the Logos sustaining creation." },
        moral: { label: "3. Moral", text: "Honest protest before mystery outshines the pious clichés of Job's friends." },
        anagogical: { label: "4. Mystical", text: "The mystery of suffering opens not to a syllogism but to awe before an unbounded cosmos." },
      },
    },
  },
  {
    id: "isaiah",
    code: "ISA 53:3–5",
    osisRef: "ISA.53.5",
    ka: {
      title: "ესაია 53:3–5 — ტანჯული მსახურის საგალობელი",
      oldGeorgian: [
        { v: "4", text: "ესე <mark data-note='sins'>ცოდვათა ჩუენთა</mark> იტჳრთავს და ჩუენთჳს ივნებს." },
        { v: "5", text: "ხოლო იგი <mark data-note='wounded'>იწყლა</mark> ცოდვათა ჩუენთათჳს... და <mark data-note='healed'>წყლულებითა მისითა</mark> ჩუენ განვიკურნენით." },
      ],
      modern: [
        { v: "4", text: "ნამდვილად მან იტვირთა <mark data-note='sins'>ჩვენი სნეულებანი</mark> და იკისრა ჩვენი ტკივილები." },
        { v: "5", text: "ის <mark data-note='wounded'>განგმირული იყო</mark> ჩვენი დანაშაულისთვის... და <mark data-note='healed'>მისი ჭრილობებით</mark> ჩვენ განვიკურნეთ." },
      ],
      original: [
        { v: "4", text: "אָכֵן <mark data-note='sins'>חֳלָיֵנוּ</mark> הוּא נָשָׂא וּמַכְאֹבֵינוּ סְבָלָם" },
        { v: "5", text: "וְהוּא <mark data-note='wounded'>מְחֹלָל</mark> מִפְּשָׁעֵנוּ... <mark data-note='healed'>וּבַחֲבֻרָתוֹ</mark> נִרְפָּא־לָנוּ" },
      ],
      notes: {
        sins: "ებრაული ხოლაიენუ (სნეულებანი) სეპტუაგინტამ და ძველმა ქართულმა „ცოდვებად“ თარგმნა — აერთიანებს ფიზიკურ და სულიერ განკურნებას.",
        wounded: "მეხოლალ (מְחֹלָל): განგმირული, ღრმად დაჭრილი — უძველესი ძველი აღთქმის ტექსტი უდანაშაულო თანაგრძნობაზე.",
        healed: "ნირფა-ლანუ (განვიკურნეთ): მსხვერპლი აქ არა შურისძიება, არამედ ჭრილობების თერაპიული განკურნებაა.",
      },
      chiasm: [
        { code: "A", level: 0, label: "52:13 · მსახურის ამაღლება" },
        { code: "B", level: 1, label: "53:1–3 · უარყოფილი და მწუხარებათა კაცი" },
        { code: "C", level: 2, label: "53:4–6 · „მისი ჭრილობებით ჩვენ განვიკურნეთ“ (ცენტრი)", highlight: true },
        { code: "B'", level: 1, label: "53:7–9 · დუმილი და უდანაშაულო სიკვდილი" },
        { code: "A'", level: 0, label: "53:10–12 · სინათლის ხილვა და გამართლება" },
      ],
      prism: {
        literal: { label: "1. ისტორიული", text: "ბაბილონის გადასახლების ეპოქის (ძვ.წ. VI ს.) საგალობელი, რომელიც ყუმრანის გრაგნილშიც სრულად შემონახულია." },
        allegorical: { label: "2. ალეგორიული", text: "ახალ აღთქმაში (1 პეტრე 2:24, საქმე 8:32) ეს მონაკვეთი ქრისტეს ვნების პირდაპირ წინასწარმეტყველებად იხსნება." },
        moral: { label: "3. მორალური", text: "სიდიადე ძალადობით არ მოიპოვება — ნამდვილი ძალა სხვისი ტკივილის საკუთარ მხრებზე აღებაა." },
        anagogical: { label: "4. მისტიკური", text: "ისტორიის ყველა ჭრილობა მარადისობაში განკურნებისა და მშვიდობის წყაროდ გარდაიქმნება." },
      },
    },
    en: {
      title: "Isaiah 53:3–5 — The Song of the Suffering Servant",
      oldGeorgian: [
        { v: "4", text: "Ese <mark data-note='sins'>tsodvata chuentatvis</mark> itvirtavs da chuentvis ivnebs." },
        { v: "5", text: "Kholo igi <mark data-note='wounded'>itsqla</mark>... da <mark data-note='healed'>tsqlulebita misita</mark> chuen ganvikurnenit." },
      ],
      modern: [
        { v: "4", text: "Surely he has borne <mark data-note='sins'>our griefs</mark> and carried our sorrows." },
        { v: "5", text: "He was <mark data-note='wounded'>pierced</mark> for our transgressions... and <mark data-note='healed'>by his wounds</mark> we are healed." },
      ],
      original: [
        { v: "4", text: "אָכֵן <mark data-note='sins'>חֳלָיֵנוּ</mark> הוּא נָשָׂא וּמַכְאֹבֵינוּ סְבָלָם" },
        { v: "5", text: "וְהוּא <mark data-note='wounded'>מְחֹלָל</mark> מִפְּשָׁעֵנוּ... <mark data-note='healed'>וּבַחֲבֻרָתוֹ</mark> נִרְפָּא־לָנוּ" },
      ],
      notes: {
        sins: "Hebrew 'sicknesses/griefs' vs. Septuagint/Old Georgian 'sins'—uniting physical and spiritual healing.",
        wounded: "Mecholal (pierced through) — preserved virtually verbatim in the Great Isaiah Scroll at Qumran.",
        healed: "Nirpa-lanu ('healing came to us'): frames sacrifice as therapeutic restoration rather than vengeance.",
      },
      chiasm: [
        { code: "A", level: 0, label: "52:13 · Exaltation of the Servant" },
        { code: "B", level: 1, label: "53:1–3 · Despised & Acquainted with Grief" },
        { code: "C", level: 2, label: "53:4–6 · 'By His Wounds We Are Healed' (Pivot)", highlight: true },
        { code: "B'", level: 1, label: "53:7–9 · Silent Before His Shearers" },
        { code: "A'", level: 0, label: "53:10–12 · He Shall See Light & Be Satisfied" },
      ],
      prism: {
        literal: { label: "1. Historical", text: "6th-century BC exilic song preserved completely in the Dead Sea Great Isaiah Scroll." },
        allegorical: { label: "2. Allegorical", text: "Quoted across the New Testament (1 Pet 2:24, Acts 8:32) as the Passion's Old Testament mirror." },
        moral: { label: "3. Moral", text: "Redefines greatness from imperial domination to compassionate solidarity with the wounded." },
        anagogical: { label: "4. Mystical", text: "In eternity, scars of love become fountains of healing for the cosmos." },
      },
    },
  },
  {
    id: "corinthians",
    code: "1CO 13:1–8",
    osisRef: "1CO.13.1",
    ka: {
      title: "1 კორინთელთა 13:1–8 — სიყვარულის (აგაპეს) ჰიმნი",
      oldGeorgian: [
        { v: "1", text: "ენათა თუ კაცთასა და ანგელოზთასა ვიტყოდი, ხოლო <mark data-note='agape'>სიყუარული</mark> არა მაქუნდეს, ვიქმენ მე ვითარცა რვალი, რომელი ოხრინ." },
        { v: "4", text: "სიყუარული <mark data-note='patient'>სულგრძელ</mark> არს და ტკბილ; სიყუარულსა არა ჰშურნ..." },
        { v: "8", text: "სიყუარული <mark data-note='neverfails'>არასადა დავარდების</mark>." },
      ],
      modern: [
        { v: "1", text: "ადამიანთა და ანგელოზთა ენებითაც რომ ვლაპარაკობდე, <mark data-note='agape'>სიყვარული</mark> კი არ მქონდეს, მჟღერი სპილენძი ვიქნებოდი." },
        { v: "4", text: "სიყვარული <mark data-note='patient'>სულგრძელია</mark> და კეთილი; სიყვარულს არ შურს..." },
        { v: "8", text: "სიყვარული <mark data-note='neverfails'>არასოდეს მთავრდება</mark>." },
      ],
      original: [
        { v: "1", text: "Ἐὰν ταῖς γλώσσαις τῶν ἀνθρώπων λαλῶ... <mark data-note='agape'>ἀγάπην</mark> δὲ μὴ ἔχω, γέγονα χαλκὸς ἠχῶν." },
        { v: "4", text: "Ἡ ἀγάπη <mark data-note='patient'>μακροθυμεῖ</mark>, χρηστεύεται· ἡ ἀγάπη οὐ ζηλοῖ..." },
        { v: "8", text: "Ἡ ἀγάπη οὐδέποτε <mark data-note='neverfails'>πίπτει</mark>." },
      ],
      notes: {
        agape: "Ἀγάπη (G26): პავლემ იშვიათი ბერძნული სიტყვა აიღო და უანგარო, თავისუფალი სიყვარულის ეთიკურ მწვერვალად აქცია (განსხვავებით ეროსისა და ფილიასგან).",
        patient: "μακροθυμεῖ (სულგრძელ არს): სიტყვასიტყვით „დიდსულოვანი“, ვინც ადვილად არ ბრაზდება — ძველი ქართული „სულგრძელ“ ზუსტად ინახავს ბერძნულ ფუძეს.",
        neverfails: "οὐδέποτε πίπτει: სიტყვასიტყვით „არასდროს ეცემა / არ ქრება“ — მაქსიმე აღმსარებლისა და რუსთაველის მთავარი ღერძი.",
      },
      chiasm: [
        { code: "A", level: 0, label: "13:1–3 · ნიჭები და ცოდნა სიყვარულის გარეშე = ნული" },
        { code: "B", level: 1, label: "13:4–7 · აგაპეს 15 ქმედება (სულგრძელია, არ შურს, ყველაფერს ითმენს)", highlight: true },
        { code: "A'", level: 0, label: "13:8–13 · ნაწილობრივი ცოდნა გაქრება, სიყვარული რჩება მარადიულად" },
      ],
      prism: {
        literal: { label: "1. ისტორიული", text: "55 წელს ეფესოდან კორინთის დაყოფილ თემს გაგზავნილი პავლეს პოეტური ჰიმნი." },
        allegorical: { label: "2. ალეგორიული", text: "„სარკეში ბუნდოვნად ხედვა“ (13:12) დიალოგშია პლატონის გამოქვაბულისა და კორინთის ბრინჯაოს სარკეების ხელობასთან." },
        moral: { label: "3. მორალური", text: "ინტელექტი, რიტორიკა და ძალაუფლება სიყვარულის გარეშე მხოლოდ ხმაურიანი სპილენძია." },
        anagogical: { label: "4. მისტიკური", text: "რწმენა და იმედიც კი ხილვაში გადავა — მხოლოდ აგაპე რჩება მარადისობის ენად (მაქსიმე აღმსარებელი)." },
      },
    },
    en: {
      title: "1 Corinthians 13:1–8 — The Hymn of Agape",
      oldGeorgian: [
        { v: "1", text: "Enata tu katstasa da angelozta vitqodi, kholo <mark data-note='agape'>siquaruli</mark> ara makundes, vikmen me vitartsa rvali." },
        { v: "4", text: "Siquaruli <mark data-note='patient'>sulgrdzel</mark> ars da tkbil; siquaruls ara hshurn..." },
        { v: "8", text: "Siquaruli <mark data-note='neverfails'>arasada davardebis</mark>." },
      ],
      modern: [
        { v: "1", text: "If I speak in the tongues of mortals and of angels, but do not have <mark data-note='agape'>love</mark>, I am a noisy gong." },
        { v: "4", text: "Love is <mark data-note='patient'>patient</mark>; love is kind; love is not envious..." },
        { v: "8", text: "Love <mark data-note='neverfails'>never ends</mark>." },
      ],
      original: [
        { v: "1", text: "Ἐὰν ταῖς γλώσσαις τῶν ἀνθρώπων λαλῶ... <mark data-note='agape'>ἀγάπην</mark> δὲ μὴ ἔχω, γέγονα χαλκὸς ἠχῶν." },
        { v: "4", text: "Ἡ ἀγάπη <mark data-note='patient'>μακροθυμεῖ</mark>, χρηστεύεται· ἡ ἀγάπη οὐ ζηλοῖ..." },
        { v: "8", text: "Ἡ ἀγάπη οὐδέποτε <mark data-note='neverfails'>πίπτει</mark>." },
      ],
      notes: {
        agape: "Ἀγάπη (G26): Paul elevated a rare Greek noun into the ethical summit of self-giving love (distinct from eros and philia).",
        patient: "Makrothymei ('long-souled'): preserved literally in Old Georgian 'sulgrdzel' (long of spirit).",
        neverfails: "Oudepote piptei ('never falls'): love alone endures beyond every partial human system of knowledge.",
      },
      chiasm: [
        { code: "A", level: 0, label: "13:1–3 · Genius & Knowledge Without Love = Nothing" },
        { code: "B", level: 1, label: "13:4–7 · Fifteen Verbs of Agape in Action (Pivot)", highlight: true },
        { code: "A'", level: 0, label: "13:8–13 · Partial Knowledge Passes; Love Remains Forever" },
      ],
      prism: {
        literal: { label: "1. Historical", text: "Written around 55 AD from Ephesus to heal faction-torn Corinth—famous for its bronze mirrors." },
        allegorical: { label: "2. Allegorical", text: "'Seeing dimly in a mirror' (13:12) converses with both Platonic epistemology and Corinth's artisan mirrors." },
        moral: { label: "3. Moral", text: "Brilliance, eloquence, and power without compassion reduce to hollow noise." },
        anagogical: { label: "4. Mystical", text: "Even faith and hope give way to vision; Agape alone is the grammar of eternity." },
      },
    },
  },
];
