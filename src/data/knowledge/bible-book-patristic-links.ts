export interface BookPatristicNote {
  authorKa: string;
  authorEn: string;
  century: string;
  ka: string;
  en: string;
  nodeId: string;
}

export const BIBLE_BOOK_PATRISTIC_LINKS: Record<string, BookPatristicNote[]> = {
  GEN: [
    {
      authorKa: "წმ. ბასილი დიდი",
      authorEn: "St. Basil the Great",
      century: "IV ს.",
      ka: "„ექვსთა დღეთა“ (Hexaemeron): დაბადების 1-ლი თავი მეცნიერული სახელმძღვანელო კი არა, სამყაროს მშვენიერების ჰიმნია.",
      en: "In the Hexaemeron, Genesis 1 is read not as a textbook of physics, but as a doxology of creation's order.",
      nodeId: "basil-great",
    },
    {
      authorKa: "წმ. ავგუსტინე",
      authorEn: "St. Augustine",
      century: "V ს.",
      ka: "ღმერთმა სამყარო დროში კი არ შექმნა, არამედ დრო შექმნა სამყაროსთან ერთად.",
      en: "God did not create the world in time, but created time together with the world.",
      nodeId: "augustine",
    },
    {
      authorKa: "წმ. ეფრემ ასური",
      authorEn: "St. Ephrem the Syrian",
      century: "IV ს.",
      ka: "სამოთხის ხეები სიმბოლური სარკეა, რომელშიც ღმერთი ადამიანს საკუთარ თავისუფლებას უჩვენებს.",
      en: "The trees of Paradise are a symbolic mirror through which God reveals human freedom.",
      nodeId: "ephrem-syrian",
    },
  ],
  EXO: [
    {
      authorKa: "წმ. გრიგოლ ნოსელი",
      authorEn: "St. Gregory of Nyssa",
      century: "IV ს.",
      ka: "„მოსეს ცხოვრება“: სინას მთის ნისლში შესვლა ნიშნავს, რომ ღვთის შეცნობა უსასრულო აღმასვლაა (ეპექტასისი).",
      en: "In Life of Moses, entering the Sinai cloud signifies that knowing God is an endless ascent (epektasis).",
      nodeId: "gregory-nyssa",
    },
    {
      authorKa: "ფილონ ალექსანდრიელი",
      authorEn: "Philo of Alexandria",
      century: "I ს.",
      ka: "ეგვიპტიდან გამოსვლა სულის განთავისუფლებაა ვნებების მონობისგან ლოგოსის წინამძღოლობით.",
      en: "The Exodus from Egypt figures the soul's liberation from enslavement to passions under the Logos.",
      nodeId: "philo",
    },
  ],
  JOB: [
    {
      authorKa: "წმ. იოანე ოქროპირი",
      authorEn: "St. John Chrysostom",
      century: "IV ს.",
      ka: "იობი გვიჩვენებს, რომ ტანჯვა არ არის ღვთისგან მიტოვების ნიშანი — იგი ადამიანის შინაგან თავისუფლებას ცდის.",
      en: "Job proves that suffering is not abandonment by God—it tests and reveals human moral freedom.",
      nodeId: "chrysostom",
    },
    {
      authorKa: "სერენ კირკეგორი",
      authorEn: "Søren Kierkegaard",
      century: "XIX ს.",
      ka: "იობის ღირსება იმაშია, რომ იგი მეგობრების ცრუ თეოლოგიას არ ეგუება და პირდაპირ ღმერთს ედავება.",
      en: "Job's nobility lies in refusing his friends' false theology and contending honestly with God.",
      nodeId: "kierkegaard",
    },
  ],
  PSA: [
    {
      authorKa: "წმ. ათანასე დიდი",
      authorEn: "St. Athanasius",
      century: "IV ს.",
      ka: "„მარკელინესადმი ეპისტოლე“: სხვა წიგნები გვასწავლის, რა ვქნათ; ფსალმუნები კი გვასწავლის, როგორ ვიგრძნოთ და ვილოცოთ.",
      en: "Letter to Marcellinus: other books tell us what to do; the Psalms become the mirror of our own soul's emotions.",
      nodeId: "athanasius",
    },
    {
      authorKa: "გიორგი მთაწმინდელი",
      authorEn: "Giorgi Mtatsmindeli",
      century: "XI ს.",
      ka: "ქართული დავითნის რედაქცია ათონის ივერთა მონასტერში საუკუნეების განმავლობაში ქართული ენისა და ლოცვის ეტალონად იქცა.",
      en: "His Athonite Georgian Psalter recension became the benchmark of classical Georgian liturgy and language.",
      nodeId: "giorgi-mtatsmindeli",
    },
  ],
  ECC: [
    {
      authorKa: "წმ. გრიგოლ ნოსელი",
      authorEn: "St. Gregory of Nyssa",
      century: "IV ს.",
      ka: "„ამაოება ამაოთა“ გვასწავლის არა სიცოცხლის სიძულვილს, არამედ იმის გარჩევას, თუ რა არის წარმავალი და რა — მარადიული.",
      en: "'Vanity of vanities' teaches not hatred of life, but discernment between the fleeting and the eternal.",
      nodeId: "gregory-nyssa",
    },
    {
      authorKa: "ბლეზ პასკალი",
      authorEn: "Blaise Pascal",
      century: "XVII ს.",
      ka: "ადამიანის ყველა უბედურება იქიდან მოდის, რომ მას მშვიდად ჯდომა საკუთარ ოთახში არ შეუძლია — ეკლესიასტეს პირდაპირი ექო.",
      en: "All human restlessness stems from fleeing silence—a direct seventeenth-century echo of Ecclesiastes.",
      nodeId: "pascal",
    },
  ],
  ISA: [
    {
      authorKa: "წმ. იერონიმე",
      authorEn: "St. Jerome",
      century: "IV–V ს.",
      ka: "ესაია წინასწარმეტყველზე მეტად „ძველი აღთქმის მახარებელია“, რადგან ყველაზე ნათლად წინასწარმეტყველებს ქრისტეს ვნებასა და იმედს.",
      en: "Isaiah is called the 'Fifth Evangelist' because his prophecies illuminate the suffering servant and cosmic hope.",
      nodeId: "jerome",
    },
    {
      authorKa: "იოანე ოქროპირი",
      authorEn: "St. John Chrysostom",
      century: "IV ს.",
      ka: "ესაიას 53-ე თავი აჩვენებს, რომ ღვთის ძალაუფლება ძალადობაში კი არა, სხვისთვის თავგანწირვაში ვლინდება.",
      en: "Isaiah 53 reveals that divine power is manifested not in domination, but in self-giving for others.",
      nodeId: "chrysostom",
    },
  ],
  MAT: [
    {
      authorKa: "წმ. იოანე ოქროპირი",
      authorEn: "St. John Chrysostom",
      century: "IV ს.",
      ka: "90 ჰომილია მათეს სახარებაზე: მთაზე ქადაგება ახალი სინაა, სადაც კანონი გულის შინაგან სიწმინდედ გარდაიქმნება.",
      en: "In 90 Homilies on Matthew, the Sermon on the Mount is the new Sinai transforming external law into purity of heart.",
      nodeId: "chrysostom",
    },
    {
      authorKa: "მარტინ ლუთერ კინგი",
      authorEn: "Martin Luther King Jr.",
      century: "XX ს.",
      ka: "„მტრების სიყვარული“ (მათე 5:44) პასიური სისუსტე კი არა, ისტორიის შემცვლელი მორალური ძალაა.",
      en: "'Love your enemies' (Matt 5:44) is not passive weakness but an active moral force capable of transforming history.",
      nodeId: "mlk",
    },
  ],
  JHN: [
    {
      authorKa: "წმ. მაქსიმე აღმსარებელი",
      authorEn: "St. Maximus the Confessor",
      century: "VII ს.",
      ka: "ყოველი ქმნილების შიდა აზრი (ლოგოსი) იოანეს პროლოგის ერთ მარადიულ ლოგოსში ერთიანდება.",
      en: "The inner principle (logos) of every created thing converges into the one eternal Logos of John's Prologue.",
      nodeId: "maximus",
    },
    {
      authorKa: "იოანე პეტრიწი",
      authorEn: "Ioane Petritsi",
      century: "XII ს.",
      ka: "გელათის აკადემიაში იოანეს „პირველითგან იყო სიტყუაჲ“ ბერძნული ფილოსოფიისა და ქრისტიანული ღვთისმეტყველების მთავარი ხიდია.",
      en: "At Gelati Academy, John's Logos served as the bridge uniting Neoplatonic philosophy and Georgian theology.",
      nodeId: "petritsi",
    },
    {
      authorKa: "წმ. ავგუსტინე",
      authorEn: "St. Augustine",
      century: "V ს.",
      ka: "პლატონიკოსებთან წავიკითხე, რომ სიტყვა იყო დასაბამიდან, მაგრამ ვერსად ვნახე, რომ სიტყვა ხორციელ იქმნა.",
      en: "In the Platonists I found that the Word was in the beginning, yet never that the Word became flesh.",
      nodeId: "augustine",
    },
  ],
  ROM: [
    {
      authorKa: "წმ. ავგუსტინე",
      authorEn: "St. Augustine",
      century: "V ს.",
      ka: "მილანის ბაღში რომაელთა ეპისტოლის წაკითხვამ („აღიღე და წაიკითხე“) დასავლური აზროვნების მთელი კურსი შეცვალა.",
      en: "Reading Romans in the Milan garden ('Tolle, lege') transformed Augustine and shaped Western thought.",
      nodeId: "augustine",
    },
    {
      authorKa: "წმ. იოანე ოქროპირი",
      authorEn: "St. John Chrysostom",
      century: "IV ს.",
      ka: "ოქროპირი კვირაში ორჯერ ითხოვდა რომაელთა ეპისტოლის ხმამაღლა წაკითხვას, როგორც თავისუფლებისა და მადლის მწვერვალს.",
      en: "Chrysostom asked for Romans to be read aloud twice a week as the summit of grace and moral freedom.",
      nodeId: "chrysostom",
    },
  ],
  "1CO": [
    {
      authorKa: "წმ. მაქსიმე აღმსარებელი",
      authorEn: "St. Maximus the Confessor",
      century: "VII ს.",
      ka: "1 კორინთელთა 13 — სიყვარული (აგაპე) არის არა ემოცია, არამედ ადამიანისა და ღმერთის უმაღლესი ონტოლოგიური კავშირი.",
      en: "1 Corinthians 13 reveals agape not as mere sentiment, but as the highest ontological bond of being.",
      nodeId: "maximus",
    },
    {
      authorKa: "ფიოდორ დოსტოევსკი",
      authorEn: "Fyodor Dostoevsky",
      century: "XIX ს.",
      ka: "„ძმები კარამაზოვებში“ პავლეს სიყვარულის ჰიმნი ადამიანური სინდისისა და თანაგრძნობის მთავარი საზომია.",
      en: "In The Brothers Karamazov, Paul's hymn of love stands as the ultimate measure of conscience and compassion.",
      nodeId: "dostoevsky",
    },
  ],
  REV: [
    {
      authorKa: "წმ. ექვთიმე მთაწმინდელი",
      authorEn: "St. Ekvtime Mtatsmindeli",
      century: "X–XI ს.",
      ka: "ექვთიმე მთაწმინდელმა პირველმა თარგმნა იოანეს გამოცხადება ქართულ ენაზე ანდრია კესარიელის კომენტარებთან ერთად.",
      en: "Ekvtime Mtatsmindeli produced the foundational Georgian translation of Revelation with Andrew of Caesarea's commentary.",
      nodeId: "ekvtime-mtatsmindeli",
    },
    {
      authorKa: "დანტე ალიგიერი",
      authorEn: "Dante Alighieri",
      century: "XIV ს.",
      ka: "„ღვთაებრივი კომედიის“ კოსმოსური ხილვა და ახალი იერუსალიმის სიმბოლიკა პირდაპირ გამოცხადების წიგნს ეყრდნობა.",
      en: "The cosmic architecture of the Divine Comedy draws directly on the visionary symbolism of Revelation.",
      nodeId: "dante",
    },
  ],
};

export const DEFAULT_OT_PATRISTIC_NOTES: BookPatristicNote[] = [
  {
    authorKa: "წმ. გრიგოლ ნოსელი",
    authorEn: "St. Gregory of Nyssa",
    century: "IV ს.",
    ka: "ძველი აღთქმის ისტორია ალეგორიულად ადამიანის სულის განთავისუფლებისა და სულიერი ზრდის გზას ხატავს.",
    en: "Old Testament history unfolds spiritually as the journey of the soul toward freedom and likeness to God.",
    nodeId: "gregory-nyssa",
  },
  {
    authorKa: "გიორგი მთაწმინდელი",
    authorEn: "Giorgi Mtatsmindeli",
    century: "XI ს.",
    ka: "ქართული ბიბლიის სეპტუაგინტასთან შეჯერებამ უძველესი ქართული ლიტერატურული ენა შექმნა.",
    en: "Harmonizing the Georgian Bible with the Septuagint forged the bedrock of classical Georgian literature.",
    nodeId: "giorgi-mtatsmindeli",
  },
];

export const DEFAULT_NT_PATRISTIC_NOTES: BookPatristicNote[] = [
  {
    authorKa: "წმ. იოანე ოქროპირი",
    authorEn: "St. John Chrysostom",
    century: "IV ს.",
    ka: "ახალი აღთქმა არ არის განყენებული ფილოსოფია — იგი ყოველდღიური მოწყალების, თავისუფლებისა და სიყვარულის პრაქტიკაა.",
    en: "The New Testament is not abstract speculation—it is a lived practice of mercy, freedom, and love.",
    nodeId: "chrysostom",
  },
  {
    authorKa: "წმ. დიონისე არეოპაგელი",
    authorEn: "Pseudo-Dionysius",
    century: "V–VI ს.",
    ka: "წმინდა წერილის ყოველი სახელი და სიმბოლო კიბეა, რომელიც გონებას მიუწვდომელ ნათელთან აახლოებს.",
    en: "Every scriptural name and symbol serves as a ladder drawing the mind toward unapproachable light.",
    nodeId: "dionysius",
  },
];
