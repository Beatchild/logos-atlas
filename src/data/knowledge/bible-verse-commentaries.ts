import {
  EXTRA_CHAPTER_COMMENTARIES,
  EXTRA_VERSE_COMMENTARIES,
} from "./bible-chapter-commentaries-expansion";
import { CHAPTER_COMMENTARIES_150_EXPANSION } from "./bible-chapters-150-expansion";
import { CHAPTER_COMMENTARIES_250_EXPANSION } from "./bible-chapters-250-expansion";
import { PSALMS_COMPLETE_150_EXPANSION } from "./bible-psalms-complete-150";
import { NT_COMPLETE_EXPANSION } from "./bible-nt-complete-expansion";
import { OT_WISDOM_PENTATEUCH_650 } from "./bible-ot-wisdom-pentateuch-650";
import { OT_PENTATEUCH_HISTORY_PART_1 } from "./bible-ot-pentateuch-history-1";
import { OT_HISTORY_JOB_PART_2 } from "./bible-ot-history-job-2";
import { OT_PROPHETS_COMPLETE_PART_3 } from "./bible-ot-prophets-complete-3";
import { DC_CHAPTERS_PART_1 } from "./bible-dc-chapters-1";
import { DC_CHAPTERS_PART_2 } from "./bible-dc-chapters-2";

export interface ChapterCommentary {
  key: string; // e.g. "GEN.1"
  titleKa: string;
  titleEn: string;
  summaryKa: string;
  summaryEn: string;
  oldGeorgianNoteKa: string;
  oldGeorgianNoteEn: string;
  takeawayKa: string;
  takeawayEn: string;
}

export interface VerseCommentary {
  ref: string; // e.g. "JHN.1.1"
  plainKa: string;
  plainEn: string;
  depthKa: string;
  depthEn: string;
}

export const CHAPTER_COMMENTARIES: Record<string, ChapterCommentary> = {
  "GEN.1": {
    key: "GEN.1",
    titleKa: "სამყაროს შექმნის ექვსი დღე — ჰიმნი წესრიგსა და სილამაზეზე",
    titleEn: "Six Days of Creation — A Hymn to Order and Beauty",
    summaryKa:
      "დაბადების 1-ლი თავი მეცნიერული ლექსიკონი კი არა, პოეტური ჰიმნია, რომელიც პასუხობს კითხვას „რატომ?“ და „ვის მიერ?“. სამყარო ღმერთმა სიყვარულით შექმნა და ყოველ საფეხურზე თქვა: „კეთილ არს“.",
    summaryEn:
      "Genesis 1 is a liturgical poem answering 'Why?' and 'By whom?' rather than a lab manual. Creation is intentional, ordered, and declared deeply good.",
    oldGeorgianNoteKa:
      "„დასაბამად“ = თავდაპირველად · „ქუეყანაჲ“ = დედამიწა · „უფსკრული“ = უფორმო წყლის სიღრმე · „განწვალა“ = გაჰყო.",
    oldGeorgianNoteEn:
      "Classical Georgian 'dasabamad' mirrors Hebrew 'bereshit' and Greek 'en arche' (in the beginning).",
    takeawayKa:
      "სამყარო და შენი სიცოცხლე შემთხვევითი შეცდომა არ არის — ყველაფერს კეთილი საფუძველი აქვს.",
    takeawayEn:
      "Creation and your own life are not accidental glitches—they rest on an intentional, good foundation.",
  },
  "EXO.3": {
    key: "EXO.3",
    titleKa: "შეუწველი მაყვლოვანი და ღვთის სახელი „მე ვარ, რომელი ვარ“",
    titleEn: "The Burning Bush and the Divine Name 'I AM'",
    summaryKa:
      "უდაბნოში მწყემსად მყოფ მოსეს ღმერთი ცეცხლმოკიდებულ ბუჩქში ეცხადება, რომელიც არ იწვის — სიმბოლო იმისა, რომ ღვთის თანამყოფობა არ ანადგურებს ადამიანს, არამედ აბრწყინებს მას.",
    summaryEn:
      "God meets exiled Moses in a bush burning without being consumed—revealing divine presence that illuminates rather than destroys.",
    oldGeorgianNoteKa:
      "„მაყუალი“ = მაყვლის ბუჩქი · „მე ვარ, რომელი ვარ“ (ΕΓΩ ΕΙΜΙ Ο ΩΝ) = მარადიულად მყოფი, ყველა ცოცხალის წყარო.",
    oldGeorgianNoteEn:
      "'I AM WHO I AM' (YHWH / Ho On) signifies eternal, self-giving presence with the oppressed.",
    takeawayKa:
      "როცა ადამიანს ჰგონია, რომ ყველაზე სუსტი და დამარცხებულია (როგორც მოსე უდაბნოში), სწორედ მაშინ იწყება მისი მთავარი მისია.",
    takeawayEn:
      "Like Moses in the desert, our greatest calling often begins right when we feel most inadequate.",
  },
  "EXO.20": {
    key: "EXO.20",
    titleKa: "ათი მცნება — თავისუფალი ადამიანის კონსტიტუცია",
    titleEn: "The Ten Commandments — Charter of Freedom",
    summaryKa:
      "ათი მცნება აკრძალვების მძიმე სია კი არა, თავისუფლების დაცვის 10 საზღვარია: პირველი 4 — ღმერთთან ურთიერთობა და დასვენების (შაბათის) უფლება; ბოლო 6 — ადამიანის სიცოცხლის, ოჯახისა და სიმართლის დაცვა.",
    summaryEn:
      "Not a burden of arbitrary rules, but ten boundaries guarding freedom: the first four orient us toward God and Sabbath rest; the last six protect human life, trust, and dignity.",
    oldGeorgianNoteKa:
      "„არა კაც-ჰკლა“ = არ მოკლა · „არა ცილი სწამო“ = ცრუ ჩვენება არ მისცე · „არა გული გითქუმიდეს“ = შურით არ ისურვო სხვისი.",
    oldGeorgianNoteEn:
      "Notice the preface (20:2): 'I brought you out of slavery'—freedom always precedes ethical responsibility.",
    takeawayKa:
      "შაბათის მცნება გვახსენებს, რომ ადამიანი სამუშაო მანქანა არ არის — დასვენება და ოჯახთან ყოფნა წმინდა უფლებაა.",
    takeawayEn:
      "The Sabbath command reminds us we are not machines—rest and presence are sacred human rights.",
  },
  "PSA.22": {
    key: "PSA.22",
    titleKa: "მწყემსის ფსალმუნი (ებრაულად 23-ე) — სიმშვიდე შიშის შუაგულში",
    titleEn: "The Good Shepherd Psalm (Hebrew Ps 23) — Peace Amid Shadow",
    summaryKa:
      "მეფე დავითი, რომელიც ყრმობაში თავად იყო მწყემსი, ღმერთს მზრუნველ მწყემსს ადარებს: ბნელ ხეობაშიც კი ადამიანი მარტო არ რჩება.",
    summaryEn:
      "King David, once a shepherd boy himself, pictures God walking beside us even through the valley of deepest shadow.",
    oldGeorgianNoteKa:
      "„უფალმან მმწყსოს მე“ = უფალია ჩემი მწყემსი · „მწუანვილი“ = მწვანე საძოვარი · „აჩრდილნი სიკუდილისანი“ = სიკვდილის ჩრდილის ხეობა.",
    oldGeorgianNoteEn:
      "Georgian Psalter numbers this Psalm 22 (Septuagint tradition), matching Psalm 23 in English Bibles.",
    takeawayKa:
      "ფსალმუნი გვპირდება არა იმას, რომ ცხოვრებაში ბნელი ხეობები არ შეგვხვდება, არამედ იმას, რომ იქ მარტო არ ვივლით.",
    takeawayEn:
      "The Psalm does not promise a life free of dark valleys—it promises we never walk through them alone.",
  },
  "PSA.50": {
    key: "PSA.50",
    titleKa: "სინანულის ფსალმუნი (ებრაულად 51-ე) — გულის განახლება",
    titleEn: "Psalm of Renewal (Hebrew Ps 51) — Create in Me a Clean Heart",
    summaryKa:
      "დავით მეფის გულწრფელი აღსარება საკუთარი მძიმე შეცდომის შემდეგ: იგი თავს არ იმართლებს, არამედ ღმერთს სთხოვს „გული წმიდა დაბადე ჩემში“.",
    summaryEn:
      "David's raw, unvarnished prayer after grave failure: no excuses, only a plea for a recreated, honest heart.",
    oldGeorgianNoteKa:
      "„აჴოცე უსჯულოებაჲ“ = წაშალე ჩემი დანაშაული · „სული წრფელი“ = მტკიცე, სწორი შინაგანი სული · „გული შემუსრვილი“ = გულწრფელი, უამპარტავნო გული.",
    oldGeorgianNoteEn:
      "Numbered Psalm 50 in Georgian/Septuagint Bibles and Psalm 51 in Hebrew/English translations.",
    takeawayKa:
      "ნამდვილი გამოსწორება თავის გამართლების შეწყვეტითა და გულწრფელობით იწყება.",
    takeawayEn:
      "Real healing begins the moment we drop our excuses and choose complete honesty.",
  },
  "ISA.53": {
    key: "ISA.53",
    titleKa: "ტანჯული მსახურის ჰიმნი — ძალა თავგანწირვაში",
    titleEn: "Song of the Suffering Servant — Strength Through Self-Giving",
    summaryKa:
      "ქრისტეს შობამდე 700 წლით ადრე დაწერილი ეს თავი აღწერს მსახურს, რომელიც სხვის ტკივილსა და ჭრილობებს საკუთარ თავზე იღებს, რათა ადამიანები განკურნოს.",
    summaryEn:
      "Written 700 years before Christ, Isaiah 53 portrays a servant who absorbs human brokenness to bring healing and peace.",
    oldGeorgianNoteKa:
      "„წყლულებითა მისითა ჩუენ განვიკურნენით“ = მისი ჭრილობებით ჩვენ განვიკურნეთ.",
    oldGeorgianNoteEn:
      "Early Christians read Isaiah 53 as the clearest Old Testament portrait of the Cross.",
    takeawayKa:
      "ბიბლია ამოატრიალებს ძალაუფლების ცნებას: უმაღლესი სიდიადე სხვების დაჩაგვრა კი არა, სხვებისთვის ტკივილის შემსუბუქებაა.",
    takeawayEn:
      "Scripture overturns worldly power: true greatness heals others' wounds rather than inflicting them.",
  },
  "MAT.5": {
    key: "MAT.5",
    titleKa: "მთაზე ქადაგება და ცხრა ნეტარება — ახალი ეთიკის რევოლუცია",
    titleEn: "The Sermon on the Mount & Beatitudes — Ethical Revolution",
    summaryKa:
      "იესო ადის მთაზე (როგორც ახალი მოსე) და სრულიად ცვლის ბედნიერების გაგებას: ნეტარნი არიან არა ძალადობით გაბატონებულნი, არამედ მშვიდნი, მოწყალენი, სუფთა გულისანი და მშვიდობისმყოფელნი.",
    summaryEn:
      "Jesus ascends the mountain as a new Moses and turns worldly values upside down: blessed are the merciful, pure in heart, and peacemakers.",
    oldGeorgianNoteKa:
      "„გლახაკნი სულითა“ = არა უჭკუონი, არამედ თავმდაბალნი, რომლებიც აღიარებენ, რომ ღვთისა და სხვების გარეშე არაფერი არიან · „მშჳდობისმყოფელნი“ = შერიგების შემქმნელნი.",
    oldGeorgianNoteEn:
      "'Poor in spirit' means humble openness to grace, not lack of intelligence.",
    takeawayKa:
      "მთაზე ქადაგება ამბობს: გარეგანი წესების დაცვა საკმარისი არ არის — ნამდვილი ცვლილება გულიდან, სიბრაზის დაძლევიდან და მტრის სიყვარულიდან იწყება.",
    takeawayEn:
      "Outward rule-keeping is not enough; real transformation heals anger and resentment at the root of the heart.",
  },
  "MAT.6": {
    key: "MAT.6",
    titleKa: "მამაო ჩვენო, ფარული სიკეთე და შფოთვის დაძლევა",
    titleEn: "The Lord's Prayer, Quiet Goodness & Freedom from Anxiety",
    summaryKa:
      "იესო გვასწავლის, რომ სიკეთე და ლოცვა საჩვენებელი სპექტაკლი არ უნდა იყოს („მარცხენამ არ იცოდეს, რას აკეთებს მარჯვენა“), გვაძლევს „მამაო ჩვენოს“ და ველის შროშანების მაგალითით გვათავისუფლებს ხვალინდელი დღის შიშისგან.",
    summaryEn:
      "Jesus warns against performative virtue, gives the Lord's Prayer, and points to birds and wildflowers to heal chronic anxiety.",
    oldGeorgianNoteKa:
      "„პური არსობისაჲ“ = დღევანდელი საარსებო და სულიერი პური · „ნუ ჰზრუნავთ ხვალისათჳს“ = ნუ იტანჯებით შფოთვით მომავალზე.",
    oldGeorgianNoteEn:
      "'Do not worry about tomorrow' counsels trust and presence—not irresponsibility, but freedom from paralyzing fear.",
    takeawayKa:
      "სიკეთე, რომელსაც არავინ უღებს ფოტოს და მხოლოდ სინდისისთვის აკეთებ, ყველაზე მეტად აძლიერებს სულს.",
    takeawayEn:
      "Quiet kindness done with no audience heals the ego more deeply than any public applause.",
  },
  "JHN.1": {
    key: "JHN.1",
    titleKa: "ლოგოსის პროლოგი — „პირველითგან იყო სიტყუაჲ“",
    titleEn: "The Logos Prologue — 'In the Beginning Was the Word'",
    summaryKa:
      "იოანე სახარებას დაბადება 1:1-ის ექოთი იწყებს და მსოფლიო ისტორიის ყველაზე თამამ წინადადებას ამბობს: სამყაროს მარადიული აზრი (ლოგოსი) „ხორციელ იქმნა და დაემკვიდრა ჩვენ შორის“ (1:14).",
    summaryEn:
      "Echoing Genesis 1:1, John makes the boldest claim in history: the eternal Logos through whom galaxies exist became human flesh and pitched His tent among us (1:14).",
    oldGeorgianNoteKa:
      "„პირველითგან“ = დროის დასაწყისამდე · „სიტყუაჲ“ = Λόγος (აზრი, შემოქმედებითი სიტყვა) · „დაემკჳდრა“ = სიტყვასიტყვით „კარავი დასცა ჩვენ შორის“.",
    oldGeorgianNoteEn:
      "'Dwelt among us' (eskenosen) literally means 'pitched His tent among us,' echoing God's Tabernacle in Exodus.",
    takeawayKa:
      "ღმერთი შორეული, გულგრილი კოსმოსური მაყურებელი კი არაა — იგი ადამიანურ ცხოვრებაში, სიხარულსა და ტკივილში შემოვიდა.",
    takeawayEn:
      "God is not a distant spectator above the clouds—He stepped directly into human vulnerability and friendship.",
  },
  "ROM.8": {
    key: "ROM.8",
    titleKa: "თავისუფლებისა და დაუმარცხებელი სიყვარულის მწვერვალი",
    titleEn: "The Summit of Freedom and Unconquerable Love",
    summaryKa:
      "ბევრი თეოლოგი რომაელთა მე-8 თავს მთელი ბიბლიის მწვერვალს უწოდებს: არავითარი შიში, განკითხვა, ტანჯვა ან სიკვდილი ვერ ჩამოგვაშორებს ღვთის სიყვარულს (8:38–39).",
    summaryEn:
      "Often called the Everest of Scripture: neither fear, failure, suffering, nor death itself can separate us from the love of God (8:38–39).",
    oldGeorgianNoteKa:
      "„შვილებაჲ“ = ღვთის შვილებად მიღება (არა მონებად) · „ყოველი დაბადებული თანა-კვნესის“ = მთელი ბუნება განახლებას ელის.",
    oldGeorgianNoteEn:
      "Notice how Paul includes all of ecological creation (8:22) in the hope of renewal.",
    takeawayKa:
      "როცა ყველაზე მძიმე დღე გაქვს, რომაელთა 8:38–39 შეგახსენებს, რომ შენი ღირსება და სიყვარული ხელშეუხებელია.",
    takeawayEn:
      "On your darkest day, Romans 8:38–39 anchors your worth in a love nothing in the universe can break.",
  },
  "1CO.13": {
    key: "1CO.13",
    titleKa: "სიყვარულის ჰიმნი — ყველა ნიჭისა და ცოდნის უმაღლესი საზომი",
    titleEn: "The Hymn of Love — Measure of All Gifts and Knowledge",
    summaryKa:
      "პავლე კორინთელებს, რომლებიც ნიჭებითა და ჭკუით ეჯიბრებოდნენ ერთმანეთს, ეუბნება: ანგელოზთა ენაზეც რომ ლაპარაკობდე და ყველა საიდუმლო იცოდე, სიყვარულის გარეშე უბრალოდ „მჭექარე რვალი“ ხარ.",
    summaryEn:
      "Writing to a church obsessed with talent and status, Paul declares that brilliance without love is mere clanging noise.",
    oldGeorgianNoteKa:
      "„სულგრძელ არს“ = მოთმინებით სავსეა · „არა ჰშურნ“ = არ შურს · „არა განლაღნის“ = არ ქედმაღლობს · „აწ სარკითა ვხედავთ“ = ახლა ბუნდოვნად ვხედავთ, მომავალში კი პირისპირ.",
    oldGeorgianNoteEn:
      "Notice Paul defines love entirely through active verbs—patience, kindness, honesty, endurance—not fleeting mood.",
    takeawayKa:
      "ცოდნა, ტექნოლოგია და წარმატება მხოლოდ მაშინ ფასობს, როცა მათ სიკეთე და მოთმინება უდგას საფუძვლად.",
    takeawayEn:
      "Intelligence, technology, and success only build the world when grounded in patience and genuine care.",
  },
  "REV.21": {
    key: "REV.21",
    titleKa: "ახალი ცა და ახალი მიწა — ცრემლის დასასრული",
    titleEn: "New Heaven and New Earth — The End of Tears",
    summaryKa:
      "ბიბლია იწყება ბაღით (დაბადება 1–2) და მთავრდება განახლებული ქალაქ-ბაღით (გამოცხადება 21–22), სადაც სიკვდილი, გლოვა და ტკივილი აღარ იარსებებს.",
    summaryEn:
      "The Bible begins in a garden (Genesis 1–2) and culminates in a healed garden-city (Revelation 21–22) where death and grief are gone forever.",
    oldGeorgianNoteKa:
      "„აჰა, ახალ-ვჰყოფ ყოველსავე“ = აი, ყველაფერს ახალს ვქმნი (ღმერთი არ ანადგურებს სამყაროს, არამედ განაახლებს მას).",
    oldGeorgianNoteEn:
      "'I am making all things new' (21:5)—God does not throw creation away, He heals and renews it.",
    takeawayKa:
      "ქრისტიანული ისტორია კატასტროფით კი არა, განკურნებითა და სინათლით სრულდება.",
    takeawayEn:
      "The Christian story ends not in despair or annihilation, but in healing, homecoming, and light.",
  },
};

export const VERSE_COMMENTARIES: Record<string, VerseCommentary> = {
  "GEN.1.1": {
    ref: "GEN.1.1",
    plainKa: "„თავდაპირველად ღმერთმა შექმნა ცა და დედამიწა“ — ბიბლიის პირველი წინადადება ამბობს, რომ სამყაროს აქვს დასაწყისი, აზრი და ავტორი.",
    plainEn: "'In the beginning God created the heavens and the earth'—declaring that the cosmos has a purposeful origin and Author.",
    depthKa: "წმ. ავგუსტინე განმარტავდა, რომ ღმერთმა დროც სამყაროსთან ერთად შექმნა; იოანე 1:1 პირდაპირ ამ მუხლს ეხმიანება.",
    depthEn: "St. Augustine noted that God created time together with the cosmos; John 1:1 directly echoes this opening line.",
  },
  "GEN.1.26": {
    ref: "GEN.1.26",
    plainKa: "„შევქმნათ ადამიანი ჩვენს ხატად და მსგავსად“ — ადამიანის უნიკალური ღირსების, თავისუფლებისა და შემოქმედებითობის საფუძველი.",
    plainEn: "'Let us make humanity in our image and likeness'—the bedrock of human dignity, freedom, and creativity.",
    depthKa: "წმინდა მამები განასხვავებდნენ „ხატებას“ (რაც დაბადებიდან ყველა ადამიანს აქვს) და „მსგავსებას“ (რასაც სიყვარულითა და თავისუფალი არჩევანით ვიძენთ).",
    depthEn: "Church Fathers distinguish 'image' (given to every human at birth) from 'likeness' (grown freely through love).",
  },
  "EXO.3.14": {
    ref: "EXO.3.14",
    plainKa: "„მე ვარ, რომელი ვარ“ — ღმერთი არ არის ბუნების ერთ-ერთი ძალა ან კერპი; იგი თავად მარადიული არსებობა და სიცოცხლის წყაროა.",
    plainEn: "'I AM WHO I AM'—God is not one finite force among many, but eternal Being and faithful presence itself.",
    depthKa: "სეპტუაგინტაში ითარგმნა როგორც Ὁ Ὤν („მყოფი“) — სწორედ ეს სამი ბერძნული ასო (Ο Ω Ν) აწერია ქრისტეს შარავანდედს ყველა ხატზე.",
    depthEn: "Translated in the Septuagint as Ho On ('The Existing One')—the exact three Greek letters (Ο Ω Ν) inscribed in Christ's halo on every Orthodox icon.",
  },
  "PSA.22.1": {
    ref: "PSA.22.1",
    plainKa: "„უფალია ჩემი მწყემსი და არაფერი მომაკლდება“ — სრული ნდობა, რომ ჩვენი სიცოცხლე მზრუნველ ხელშია.",
    plainEn: "'The Lord is my shepherd, I shall not want'—deep confidence that life is held in faithful care.",
    depthKa: "ქართულ დავითნში ეს 22-ე ფსალმუნია, ებრაულ/ინგლისურ ბიბლიებში — 23-ე. იესო იოანე 10:11-ში საკუთარ თავს „კეთილ მწყემსს“ უწოდებს.",
    depthEn: "Numbered Ps 22 in Georgian/LXX and Ps 23 in Hebrew/English; Jesus fulfills it in John 10:11 ('I am the Good Shepherd').",
  },
  "ISA.53.5": {
    ref: "ISA.53.5",
    plainKa: "„იგი ჩვენი ცოდვებისთვის დაიჭრა... და მისი ჭრილობებით ჩვენ განვიკურნეთ“.",
    plainEn: "'He was pierced for our transgressions... and by His wounds we are healed.'",
    depthKa: "ძველი აღთქმის ყველაზე ღრმა წინასწარმეტყველება ქრისტეს ვნებაზე — სიყვარული, რომელიც სხვის ტკივილს თავის თავზე იღებს.",
    depthEn: "The Old Testament's clearest prophecy of redemptive love absorbing human suffering to bring healing.",
  },
  "MAT.5.3": {
    ref: "MAT.5.3",
    plainKa: "„ნეტარ არიან გლახაკნი სულითა“ — ბედნიერნი არიან არა საკუთარ თავზე შეყვარებულნი, არამედ გულწრფელი, თავმდაბალი ადამიანები, რომელთა გული ღიაა სიკეთისთვის.",
    plainEn: "'Blessed are the poor in spirit'—not poverty of mind, but humble openness of heart free from arrogance.",
    depthKa: "ცხრა ნეტარების პირველი საფეხური: სწორედ ამპარტავნების მოხსნით იწყება ადამიანის სულიერი თავისუფლება.",
    depthEn: "The doorway to all nine Beatitudes: letting go of ego opens the heart to heaven.",
  },
  "MAT.5.44": {
    ref: "MAT.5.44",
    plainKa: "„გიყვარდეთ თქვენი მტრები და ილოცეთ თქვენს მდევნელთათვის“ — სახარების ყველაზე რადიკალური და რთული მცნება.",
    plainEn: "'Love your enemies and pray for those who persecute you'—the Gospel's most radical ethical challenge.",
    depthKa: "მარტინ ლუთერ კინგი წერდა, რომ ეს არ არის სისუსტე — ეს არის ერთადერთი ძალა, რომელსაც მტერი მეგობრად შეუძლია აქციოს.",
    depthEn: "Martin Luther King Jr. taught that this is not passive weakness—it is the only moral power able to transform an enemy into a neighbor.",
  },
  "JHN.1.1": {
    ref: "JHN.1.1",
    plainKa: "„დასაწყისშივე იყო სიტყვა (ლოგოსი), სიტყვა იყო ღმერთთან და სიტყვა იყო ღმერთი“.",
    plainEn: "'In the beginning was the Word (Logos), and the Word was with God, and the Word was God.'",
    depthKa: "იოანემ აიღო ბერძნული ფილოსოფიის უმაღლესი ცნება (Λόγος — სამყაროს აზრი) და დააკავშირა დაბადების 1:1-ის შემოქმედ ღმერთთან.",
    depthEn: "John unites Greek philosophy's highest concept (Logos—cosmic meaning) with the Creator God of Genesis 1:1.",
  },
  "JHN.1.14": {
    ref: "JHN.1.14",
    plainKa: "„და სიტყვა ხორციელ იქმნა და დაემკვიდრა ჩვენ შორის, სავსე მადლითა და ჭეშმარიტებით“.",
    plainEn: "'And the Word became flesh and dwelt among us, full of grace and truth.'",
    depthKa: "ქრისტიანობის გული: წმ. ავგუსტინე წერდა, რომ პლატონიკოსებთან ნახა ლოგოსი, მაგრამ არსად ეწერა — „სიტყვა ადამიანი გახდა“.",
    depthEn: "The heart of Christianity: Augustine noted that Platonists knew of the Logos, yet never dreamed that the Logos became flesh.",
  },
  "JHN.3.16": {
    ref: "JHN.3.16",
    plainKa: "„რადგან ისე შეიყვარა ღმერთმა სამყარო, რომ მისცა თავისი მხოლოდშობილი ძე...“ — მთელი სახარება ერთ წინადადებაში.",
    plainEn: "'For God so loved the world that He gave His only Son...'—the entire Gospel in one sentence.",
    depthKa: "ყურადღება მიაქციე სიტყვას „სამყარო“ (Κόσμος): ღვთის სიყვარული არ არის ვიწრო ჯგუფისთვის — იგი მთელ კაცობრიობასა და ქმნილებას მოიცავს.",
    depthEn: "Notice the word 'world' (kosmos): divine love embraces all of humanity and creation, never a narrow clique.",
  },
  "JHN.8.32": {
    ref: "JHN.8.32",
    plainKa: "„შეიცნობთ ჭეშმარიტებას და ჭეშმარიტება გაგათავისუფლებთ თქვენ“.",
    plainEn: "'You will know the truth, and the truth will set you free.'",
    depthKa: "თავისუფლება არ არის ყველაფრის უფლება; ნამდვილი თავისუფლება ტყუილის, შიშისა და ილუზიებისგან განთავისუფლებაა.",
    depthEn: "Freedom is not doing whatever impulse demands; it is liberation from illusion, fear, and self-deception.",
  },
  "ROM.8.28": {
    ref: "ROM.8.28",
    plainKa: "„ღვთის მოყვარულთათვის ყველაფერი სასიკეთოდ თანამშრომლობს“.",
    plainEn: "'In all things God works together for the good of those who love Him.'",
    depthKa: "ეს არ ნიშნავს, რომ ყველა ტრაგედია „კარგია“; ეს ნიშნავს, რომ ყველაზე მძიმე ტკივილიდანაც კი ღმერთს შეუძლია სიკეთე და სიბრძნე გამოიყვანოს.",
    depthEn: "This does not call tragedy 'good'; it promises God can weave healing, strength, and meaning even out of our hardest chapters.",
  },
  "1CO.13.4": {
    ref: "1CO.13.4",
    plainKa: "„სიყვარული სულგრძელია, სიყვარული კეთილია, არ შურს, არ ტრაბახობს, არ ამპარტავნობს“.",
    plainEn: "'Love is patient, love is kind. It does not envy, it does not boast, it is not proud.'",
    depthKa: "პავლე სიყვარულს გრძნობით კი არა, ყოველდღიური საქციელით ზომავს — მოთმინება და სიკეთე სიყვარულის პირველი ორი ტესტია.",
    depthEn: "Paul measures love not by butterflies or slogans, but by patience, kindness, and freedom from envy.",
  },
  "1JN.4.8": {
    ref: "1JN.4.8",
    plainKa: "„ვისაც არ უყვარს, მას არ შეუცვნია ღმერთი, რადგან ღმერთი სიყვარულია“.",
    plainEn: "'Whoever does not love does not know God, because God is love.'",
    depthKa: "ბიბლიის უმწვერვალესი განსაზღვრება: ღმერთს კი არ „აქვს“ სიყვარული, არამედ მისი არსი თავად სიყვარულია.",
    depthEn: "Scripture's supreme definition: God does not merely possess love—His very being is love.",
  },
  "REV.21.4": {
    ref: "REV.21.4",
    plainKa: "„და მოსწმენდს ღმერთი ყოველ ცრემლს მათი თვალებიდან, და სიკვდილი აღარ იქნება...“",
    plainEn: "'He will wipe every tear from their eyes, and death shall be no more...'",
    depthKa: "ბიბლიის საბოლოო იმედი: ადამიანის არცერთი ცრემლი არ არის დავიწყებული — ისტორია სრულდება სრული განკურნებით.",
    depthEn: "The Bible's final promise: no human tear is forgotten, and history ends in complete restoration.",
  },
};

export const ALL_CHAPTER_COMMENTARIES: Record<string, ChapterCommentary> = {
  ...OT_PENTATEUCH_HISTORY_PART_1,
  ...OT_HISTORY_JOB_PART_2,
  ...OT_PROPHETS_COMPLETE_PART_3,
  ...DC_CHAPTERS_PART_1,
  ...DC_CHAPTERS_PART_2,
  ...OT_WISDOM_PENTATEUCH_650,
  ...PSALMS_COMPLETE_150_EXPANSION,
  ...NT_COMPLETE_EXPANSION,
  ...CHAPTER_COMMENTARIES_250_EXPANSION,
  ...CHAPTER_COMMENTARIES_150_EXPANSION,
  ...CHAPTER_COMMENTARIES,
  ...EXTRA_CHAPTER_COMMENTARIES,
};

export const ALL_VERSE_COMMENTARIES: Record<string, VerseCommentary> = {
  ...VERSE_COMMENTARIES,
  ...EXTRA_VERSE_COMMENTARIES,
};
