export interface GospelHarmonyJump {
  code: "MAT" | "MRK" | "LUK" | "JHN";
  chapter: number;
  verse: number;
}

export interface GospelParable {
  id: string;
  titleKa: string;
  titleEn: string;
  themeKa: string;
  themeEn: string;
  meaningKa: string;
  meaningEn: string;
  parallels: {
    MAT?: string;
    MRK?: string;
    LUK?: string;
    JHN?: string;
  };
  jump: GospelHarmonyJump;
}

export type MiracleCategory = "healing" | "nature" | "deliverance" | "resurrection";

export interface GospelMiracle {
  id: string;
  category: MiracleCategory;
  titleKa: string;
  titleEn: string;
  meaningKa: string;
  meaningEn: string;
  parallels: {
    MAT?: string;
    MRK?: string;
    LUK?: string;
    JHN?: string;
  };
  jump: GospelHarmonyJump;
}

type RawParable = [
  string, // id
  string, // titleKa
  string, // titleEn
  string, // themeKa
  string, // themeEn
  string, // meaningKa
  string, // meaningEn
  string | null, // MAT
  string | null, // MRK
  string | null, // LUK
  string | null, // JHN
  "MAT" | "MRK" | "LUK" | "JHN",
  number,
  number
];

const RAW_PARABLES: RawParable[] = [
  ["lamp-under-bushel", "სანთელი საწყაოს ქვეშ", "Lamp Under a Bushel", "მოწოდება", "Witness", "სინათლე დასამალად კი არა, სხვებისთვის გზის გასანათებლად ინთება.", "Light is kindled not to be hidden, but to illuminate the house for all.", "5:14-16", "4:21-22", "8:16", null, "MAT", 5, 14],
  ["wise-foolish-builders", "ბრძენი და უგუნური მშენებელი", "Wise & Foolish Builders", "საქმე", "Practice", "სიტყვის მოსმენა ქვიშაა, მისი ცხოვრებაში განხორციელება კი — კლდე.", "Hearing wisdom is sand; practicing it daily is bedrock.", "7:24-27", null, "6:47-49", null, "MAT", 7, 24],
  ["new-patch-old-garment", "ახალი საკერებელი ძველ სამოსზე", "New Patch on Old Garment", "განახლება", "Renewal", "სახარების სიახლე ძველ ფორმალისტურ ყალიბში ვერ ჩაიკეტება.", "The living newness of the Gospel cannot be stitched onto rigid formalism.", "9:16", "2:21", "5:36", null, "MAT", 9, 16],
  ["new-wine-old-wineskins", "ახალი ღვინო და ძველი ტიკები", "New Wine in Old Wineskins", "განახლება", "Renewal", "ახალი სულიერი სიცოცხლე გახსნილ, მოქნილ გულს მოითხოვს.", "New spiritual vitality requires an open, renewed heart.", "9:17", "2:22", "5:37-38", null, "MAT", 9, 17],
  ["sower", "მთესველი და ოთხი ნიადაგი", "The Sower & Four Soils", "სულიერი ნიადაგი", "Receptivity", "ერთი და იგივე სიტყვა სხვადასხვა გულში სხვადასხვა ნაყოფს იძლევა.", "The same seed yields vastly different harvests depending on the soil of the heart.", "13:3-23", "4:3-20", "8:5-15", null, "MAT", 13, 3],
  ["wheat-and-tares", "ხორბალი და ღვარძლი", "Wheat and Tares", "მოთმინება", "Patience", "სამყაროში სიკეთე და ბოროტება ერთად იზრდება — საბოლოო განკითხვა ღვთისაა.", "Good and evil grow side by side; final judgment belongs to God, not hasty zeal.", "13:24-30", null, null, null, "MAT", 13, 24],
  ["growing-seed", "თავისით მზარდი თესლი", "The Growing Seed", "ნდობა", "Trust", "ღვთის სამეფო ჩუმად და უხილავად იზრდება მაშინაც, როცა მთესველს სძინავს.", "God's kingdom grows quietly and invisibly even while the farmer sleeps.", null, "4:26-29", null, null, "MRK", 4, 26],
  ["mustard-seed", "მდოგვის მარცვალი", "The Mustard Seed", "ზრდა", "Growth", "ყველაზე პატარა სიკეთე დროთა განმავლობაში დიდ თავშესაფრად იქცევა.", "The smallest seed of goodness grows into a sheltering tree for many.", "13:31-32", "4:30-32", "13:18-19", null, "MAT", 13, 31],
  ["leaven", "საფუარი ფქვილში", "The Leaven", "გარდაქმნა", "Transformation", "სახარება შიგნიდან, ძალდაუტანებლად გარდაქმნის ადამიანსა და საზოგადოებას.", "Grace transforms the whole world quietly from within, never by coercion.", "13:33", null, "13:20-21", null, "MAT", 13, 33],
  ["hidden-treasure", "მინდორში დაფარული განძი", "Hidden Treasure", "ღირებულება", "Value", "ჭეშმარიტების აღმოჩენის სიხარული ყველა სხვა მიჯაჭვულობას ფასს უკარგავს.", "The joy of discovering ultimate truth outweighs every lesser attachment.", "13:44", null, null, null, "MAT", 13, 44],
  ["pearl-great-price", "ძვირფასი მარგალიტი", "Pearl of Great Price", "ძიება", "Seeking", "მთელი ცხოვრების ძიება სრულდება ერთი უძვირფასესი ჭეშმარიტების პოვნით.", "A lifetime of searching culminates in finding the one priceless reality.", "13:45-46", null, null, null, "MAT", 13, 45],
  ["dragnet", "ზღვაში ჩაგდებული ბადე", "The Dragnet", "მარადისობა", "Eternity", "სახარების ბადე ყველას იწვევს, საბოლოო გამორჩევა კი ისტორიის ბოლოს ხდება.", "The Gospel gathers all nations; final discernment belongs to the end of the age.", "13:47-50", null, null, null, "MAT", 13, 47],
  ["householder-treasures", "მწიგნობარი, რომელსაც გამოაქვს ძველი და ახალი", "New & Old Treasures", "სიბრძნე", "Wisdom", "ჭეშმარიტი ტრადიცია აერთიანებს ძველ საუნჯეს და ახალ ხედვას.", "Living tradition honors ancient wisdom while bringing forth fresh insight.", "13:52", null, null, null, "MAT", 13, 52],
  ["lost-sheep", "დაკარგული ცხვარი", "The Lost Sheep", "მოწყალება", "Mercy", "მწყემსი ტოვებს 99-ს და ეძებს ერთ დაკარგულს — თითოეული ადამიანი შეუცვლელია.", "The shepherd leaves ninety-nine to rescue the one—every person is irreplaceable.", "18:12-14", null, "15:4-7", null, "LUK", 15, 4],
  ["unforgiving-servant", "უმოწყალო მონა", "The Unforgiving Servant", "პატიება", "Forgiveness", "ვისაც უზარმაზარი ვალი აპატიეს, მას არ აქვს უფლება მცირეზე შური იძიოს.", "One forgiven an immense debt must extend mercy to a fellow debtor.", "18:23-35", null, null, null, "MAT", 18, 23],
  ["workers-vineyard", "ვენახის მუშაკები (მეთერთმეტე ჟამი)", "Workers in the Vineyard", "მადლი", "Grace", "ღვთის გულუხვობა საათობრივ ანგარიშზე მაღლა დგას — გვიან მოსულსაც სრული მადლი ეძლევა.", "God's generosity transcends human ledgers—even the eleventh-hour worker receives full grace.", "20:1-16", null, null, null, "MAT", 20, 1],
  ["two-sons", "ორი ძე ვენახში", "The Two Sons", "საქმე", "Obedience", "ლამაზი დაპირება არაფერია, თუ საქმით არ მტკიცდება; უკეთესია გვიანი სინანული.", "Polite promises mean nothing without action; honest change of heart wins.", "21:28-32", null, null, null, "MAT", 21, 28],
  ["wicked-tenants", "ბოროტი მევენახეები", "The Wicked Tenants", "პასუხისმგებლობა", "Stewardship", "რაც გვაბარია, ჩვენი საკუთრება კი არა, ნდობით მობარებული მსახურებაა.", "What we manage is a trust, not private ownership; rejecting the Son brings ruin.", "21:33-41", "12:1-9", "20:9-16", null, "MAT", 21, 33],
  ["wedding-banquet", "მეფის ძის ქორწილი", "The Wedding Banquet", "მოწვევა", "Invitation", "ღვთის სიხარულის სუფრა ყველასთვის ღიაა, ვინც გულით მიიღებს მოწვევას.", "The royal feast of joy is open to all who accept the invitation with a ready heart.", "22:2-14", null, "14:16-24", null, "MAT", 22, 2],
  ["budding-fig-tree", "ლეღვის ხის აყვავება", "The Budding Fig Tree", "სიფხიზლე", "Discernment", "როგორც გაზაფხულს ყლორტებით ვცნობთ, ისე უნდა ამოვიცნოთ დროის ნიშნები.", "Just as tender branches announce summer, spiritual alertness reads the signs of the times.", "24:32-35", "13:28-31", "21:29-31", null, "MAT", 24, 32],
  ["faithful-servant", "ერთგული და გონიერი მონა", "Faithful & Wise Servant", "ერთგულება", "Faithfulness", "ნამდვილი ერთგულება ისაა, როგორ იქცევი მაშინ, როცა არავინ გიყურებს.", "True character is revealed in how we serve when no one is watching.", "24:45-51", "13:34-37", "12:42-48", null, "MAT", 24, 45],
  ["ten-virgins", "ათი ქალწული (ზეთი ლამპარში)", "The Ten Virgins", "მზადყოფნა", "Readiness", "შინაგანი სინათლე და მოწყალების ზეთი სხვისგან ვერ ისესხება — იგი წინასწარ გროვდება.", "Inner spiritual light cannot be borrowed at the last moment; it is cultivated daily.", "25:1-13", null, null, null, "MAT", 25, 1],
  ["talents", "ტალანტების იგავი", "The Talents", "ნიჭი და შრომა", "Vocation", "შიშით დამარხული ნიჭი იკარგება; სიყვარულით გაცემული ნიჭი კი მრავლდება.", "Gifts buried out of fear wither; talents risked in service multiply.", "25:14-30", null, "19:12-27", null, "MAT", 25, 14],
  ["sheep-and-goats", "საბოლოო განკითხვა („ერთს ამ მცირეთაგანს“)", "Sheep & Goats", "თანაგრძნობა", "Compassion", "მშივრის, უცხოსა და სნეულის დახმარება თავად ქრისტეს მსახურებაა.", "Serving the hungry, stranger, and sick is serving Christ Himself.", "25:31-46", null, null, null, "MAT", 25, 31],
  ["two-debtors", "ორი მოვალე (500 და 50 დინარი)", "The Two Debtors", "მადლიერება", "Gratitude", "ვისაც მეტი ეპატია, მას მეტად უყვარს — მადლიერება სიყვარულს შობს.", "The one forgiven much loves much; deep gratitude awakens deep love.", null, null, "7:41-43", null, "LUK", 7, 41],
  ["good-samaritan", "კეთილი სამარიელი", "The Good Samaritan", "მოყვასი", "Neighbor Love", "მოყვასი ის კი არაა, ვინც შენს წრეს ეკუთვნის, არამედ ის, ვისაც შენი დახმარება სჭირდება.", "A neighbor is anyone in need before you—mercy crosses every ethnic and religious barrier.", null, null, "10:30-37", null, "LUK", 10, 30],
  ["friend-at-midnight", "მეგობარი შუაღამისას", "Friend at Midnight", "ლოცვა", "Persistence", "გულწრფელი და დაჟინებული ლოცვა ყოველთვის პოულობს მამის გულს.", "Honest, persistent prayer trusts the goodness of the Father's heart.", null, null, "11:5-8", null, "LUK", 11, 5],
  ["rich-fool", "უგუნური მდიდარი", "The Rich Fool", "უბრალოება", "Simplicity", "ადამიანის სიცოცხლე მისი ქონების სიჭარბეზე არ არის დამოკიდებული.", "A person's life does not consist in the abundance of possessions.", null, null, "12:16-21", null, "LUK", 12, 16],
  ["barren-fig-tree", "უნაყოფო ლეღვის ხე", "The Barren Fig Tree", "მეორე შანსი", "Second Chance", "ღვთის მოთმინება ყოველთვის გვაძლევს კიდევ ერთ წელს ნაყოფის გამოსაღებად.", "Divine patience always pleads for one more season of care and renewal.", null, null, "13:6-9", null, "LUK", 13, 6],
  ["lowest-seat", "უკანასკნელი ადგილი სუფრაზე", "Taking the Lowest Seat", "თავმდაბლობა", "Humility", "ვინც თავს აიმაღლებს, დამდაბლდება; ვინც თავს დაიმდაბლებს, ამაღლდება.", "Whoever exalts himself will be humbled, and whoever humbles himself will be exalted.", null, null, "14:7-11", null, "LUK", 14, 7],
  ["counting-the-cost", "კოშკის მშენებელი და მეფე ომში", "Counting the Cost", "სიმწიფე", "Commitment", "დიდი გზა გააზრებულ არჩევანსა და შინაგან სიმტკიცეს მოითხოვს.", "Every great calling requires sober reflection and wholehearted commitment.", null, null, "14:28-32", null, "LUK", 14, 28],
  ["lost-coin", "დაკარგული დრაქმა", "The Lost Coin", "ძვირფასობა", "Worth", "ღმერთი სანთლით ეძებს თითოეულ დაკარგულ სულს და ხარობს მისი პოვნით.", "God lights a lamp and sweeps the house for every single lost soul.", null, null, "15:8-10", null, "LUK", 15, 8],
  ["prodigal-son", "უძღები შვილი და მოწყალე მამა", "The Prodigal Son", "სინანული და სიყვარული", "Grace & Return", "მამა გარბის დაკარგული შვილის შესახვედრად — შინ დაბრუნების კარი ყოველთვის ღიაა.", "The father runs to embrace the returning child—the door home never closes.", null, null, "15:11-32", null, "LUK", 15, 11],
  ["shrewd-manager", "გონიერი მმართველი", "The Shrewd Manager", "სიბრძნე", "Prudence", "მიწიერი რესურსები უნდა მოვახმაროთ ადამიანთა მეგობრობასა და მარადიულ სიკეთეს.", "Use temporary material resources creatively to build lasting mercy and friendship.", null, null, "16:1-9", null, "LUK", 16, 1],
  ["rich-man-lazarus", "მდიდარი და გლახაკი ლაზარე", "Rich Man & Lazarus", "სამართლიანობა", "Justice", "უგულებელყოფა და გულგრილობა კართან მწოლიარე გაჭირვებულისადმი უმძიმესი ცოდვაა.", "Indifference to the suffering neighbor right outside our gate blinds the soul.", null, null, "16:19-31", null, "LUK", 16, 19],
  ["unworthy-servants", "მონა მინდვრიდან", "Humble Service", "უანგარობა", "Duty", "სიკეთე ჯილდოს მოთხოვნით კი არა, მადლიერი და თავმდაბალი გულით კეთდება.", "Goodness is done out of love and duty, never out of entitled pride.", null, null, "17:7-10", null, "LUK", 17, 7],
  ["persistent-widow", "ქვრივი და უსამართლო მსაჯული", "The Persistent Widow", "იმედი", "Perseverance", "არ დანებდე ლოცვასა და სიმართლის ძიებაში — ღმერთი არასდროს ტოვებს მართალს.", "Never lose heart in prayer and justice—God hears the cry of the vulnerable.", null, null, "18:1-8", null, "LUK", 18, 1],
  ["pharisee-tax-collector", "ფარისეველი და მეზვერე", "Pharisee & Tax Collector", "სიმდაბლე", "Humility", "გულწრფელი „ღმერთო, მილხინე ცოდვილსა ამას“ ამპარტავნულ თვითქებაზე მაღლა დგას.", "A humble plea for mercy outweighs proud religious self-congratulation.", null, null, "18:9-14", null, "LUK", 18, 9],
  ["good-shepherd", "კეთილი მწყემსი", "The Good Shepherd", "მზრუნველობა", "Care", "კეთილი მწყემსი სახელით იცნობს თითოეულს და სულს დებს თავისი სამწყსოსთვის.", "The Good Shepherd knows each by name and lays down His life for the flock.", null, null, null, "10:1-18", "JHN", 10, 1],
  ["true-vine", "ჭეშმარიტი ვაზი და რტოები", "The True Vine", "ერთობა", "Abiding", "ვაზთან კავშირის გარეშე რტო ვერ იხარებს — ნაყოფი სიყვარულში დარჩენით იბადება.", "Abiding in the living Vine produces enduring fruit of love and joy.", null, null, null, "15:1-8", "JHN", 15, 1],
];

export const GOSPEL_PARABLES_40: GospelParable[] = RAW_PARABLES.map(
  ([id, titleKa, titleEn, themeKa, themeEn, meaningKa, meaningEn, MAT, MRK, LUK, JHN, code, chapter, verse]) => ({
    id,
    titleKa,
    titleEn,
    themeKa,
    themeEn,
    meaningKa,
    meaningEn,
    parallels: {
      ...(MAT ? { MAT } : {}),
      ...(MRK ? { MRK } : {}),
      ...(LUK ? { LUK } : {}),
      ...(JHN ? { JHN } : {}),
    },
    jump: { code, chapter, verse },
  })
);

type RawMiracle = [
  string, // id
  MiracleCategory,
  string, // titleKa
  string, // titleEn
  string, // meaningKa
  string, // meaningEn
  string | null, // MAT
  string | null, // MRK
  string | null, // LUK
  string | null, // JHN
  "MAT" | "MRK" | "LUK" | "JHN",
  number,
  number
];

const RAW_MIRACLES: RawMiracle[] = [
  ["water-to-wine", "nature", "წყლის ღვინოდ ქცევა კანას გალილეაში", "Turning Water Into Wine at Cana", "პირველი სასწაული: ქრისტე აკურთხებს ადამიანურ სიხარულს, ოჯახს და სისავსეს.", "First sign: Christ blesses human celebration, marriage, and overflowing joy.", null, null, null, "2:1-11", "JHN", 2, 1],
  ["royal-official-son", "healing", "მეფის მოხელის ძის განკურნება შორიდან", "Healing the Royal Official's Son", "რწმენა სიტყვისადმი მანძილსა და სიკვდილის შიშს სძლევს.", "Trust in Christ's word heals across distance and breaks the fear of death.", null, null, null, "4:46-54", "JHN", 4, 46],
  ["capernaum-demoniac", "deliverance", "კაპერნაუმის სინაგოგაში შეპყრობილის გათავისუფლება", "Delivering the Man in Capernaum Synagogue", "ქრისტეს სიტყვა ათავისუფლებს შინაგანი ბორკილებისა და ბნელი ძალებისგან.", "Christ's authority frees the human person from inner bondage.", null, "1:23-28", "4:33-37", null, "MRK", 1, 23],
  ["peters-mother-in-law", "healing", "პეტრეს სიდედრის განკურნება ციებ-ცხელებისგან", "Healing Peter's Mother-in-Law", "ნაზი, ხელის შეხებით კურნება — და განკურნებული მაშინვე სიხარულით ემსახურება სხვებს.", "A gentle touch restores health, immediately overflowing into joyful service.", "8:14-15", "1:30-31", "4:38-39", null, "MRK", 1, 30],
  ["miraculous-catch-1", "nature", "თევზების სასწაულებრივი ჭერა გალილეის ზღვაზე", "First Miraculous Catch of Fish", "უიმედო ღამის შემდეგ ქრისტეს სიტყვაზე გადაგდებული ბადე ივსება.", "After an empty night, casting the net at Christ's word brings abundance.", null, null, "5:4-11", null, "LUK", 5, 4],
  ["cleansing-leper", "healing", "კეთროვნის განწმენდა შეხებით", "Cleansing a Leper", "იესო ხელს ახებს საზოგადოებისგან გარიყულს და აღადგენს მის ადამიანურ ღირსებას.", "Jesus touches the outcast everyone else feared, restoring both body and dignity.", "8:2-4", "1:40-45", "5:12-16", null, "MRK", 1, 40],
  ["paralytic-roof", "healing", "სახურავიდან ჩაშვებული დავრდომილის განკურნება", "Healing the Paralytic Lowered Through the Roof", "მეგობრების რწმენა და პატიების ძალა ადამიანს ფეხზე აყენებს.", "Friends' solidarity and divine forgiveness lift the paralyzed man to walk again.", "9:2-8", "2:3-12", "5:18-26", null, "MRK", 2, 3],
  ["bethesda-pool", "healing", "ბეთეზდის აუზთან 38 წლის სნეულის განკურნება", "Healing at the Pool of Bethesda", "„გინდა განიკურნო?“ — ქრისტე მიდის მასთან, ვისაც არავინ ჰყავდა დამხმარე.", "'Do you want to be made well?'—Christ seeks out the one left alone for 38 years.", null, null, null, "5:1-15", "JHN", 5, 1],
  ["withered-hand", "healing", "ხელგამხმარი კაცის განკურნება შაბათს", "Healing the Man With a Withered Hand", "ადამიანის გადარჩენა და სიკეთის ქმნა ყოველ ფორმალურ წესზე მაღლა დგას.", "Healing a human being stands above rigid legalism on any day.", "12:9-14", "3:1-6", "6:6-11", null, "MRK", 3, 1],
  ["centurion-servant", "healing", "ასისთავის მსახურის განკურნება", "Healing the Centurion's Servant", "რომაელი ოფიცრის თავმდაბალი რწმენა აჩვენებს, რომ მადლი ყველა ერისთვისაა.", "A Roman officer's humble faith reveals that grace embraces all nations.", "8:5-13", null, "7:1-10", null, "MAT", 8, 5],
  ["widows-son-nain", "resurrection", "ნაინელი ქვრივის ერთადერთი ძის აღდგინება", "Raising the Widow's Son at Nain", "ქრისტე უსიტყვო თანაგრძნობით აჩერებს სამგლოვიარო პროცესიას და სიცოცხლეს აბრუნებს.", "Moved by unasked compassion, Christ halts a funeral and restores an only son.", null, null, "7:11-17", null, "LUK", 7, 11],
  ["calming-storm", "nature", "ქარიშხლის დაცხრომა გალილეის ზღვაზე", "Calming the Storm", "„დადუმდი, ჩაწყნარდი“ — ქრისტეს თანდასწრება ქაოსს მშვიდობად აქცევს.", "'Peace, be still'—Christ's presence turns raging chaos into calm.", "8:23-27", "4:35-41", "8:22-25", null, "MRK", 4, 35],
  ["gadarene-demoniac", "deliverance", "გადარინელი შეპყრობილის განკურნება", "Healing the Gerasene Demoniac", "სასაფლაოებში მცხოვრები კაცი გონზე მოდის და სიყვარულის მაცნედ ბრუნდება შინ.", "A tormented outcast is restored to peace of mind and sent home as a witness.", "8:28-34", "5:1-20", "8:26-39", null, "MRK", 5, 1],
  ["bleeding-woman", "healing", "12 წლით სისხლმდინარე დედაკაცის განკურნება", "Healing the Bleeding Woman", "სამოსის კიდეზე მშვიდი შეხება და იესოს თბილი მიმართვა: „ასულო, შენმა რწმენამ გიხსნა“.", "A quiet touch of faith meets Christ's tender affirmation: 'Daughter, go in peace.'", "9:20-22", "5:25-34", "8:43-48", null, "MRK", 5, 25],
  ["jairus-daughter", "resurrection", "იაიროსის ასულის აღდგინება („ტალითა კუმი“)", "Raising Jairus's Daughter", "„ნუ გეშინია, მხოლოდ ირწმუნე“ — ქრისტე ხელს ჰკიდებს გოგონას და აცოცხლებს.", "'Do not fear, only believe'—Christ takes the child by the hand and calls her back to life.", "9:18-26", "5:21-43", "8:40-56", null, "MRK", 5, 21],
  ["two-blind-men-mat9", "healing", "ორი უსინათლოს თვალის ახელა", "Healing Two Blind Men", "„თქვენი რწმენისამებრ იყოს“ — სინათლე უბრუნდება იმას, ვინც დაჟინებით ეძებს.", "Sight is restored to those who persist in calling on the Son of David.", "9:27-31", null, null, null, "MAT", 9, 27],
  ["mute-demoniac-mat9", "deliverance", "მუნჯი შეპყრობილის ამეტყველება", "Healing a Mute Man", "დაკარგული ხმისა და თავისუფალი მეტყველების დაბრუნება.", "Restoring voice and human communion where silence once imprisoned.", "9:32-34", null, null, null, "MAT", 9, 32],
  ["feeding-5000", "nature", "ხუთი პურითა და ორი თევზით 5,000-ის დაპურება", "Feeding the 5,000", "ერთადერთი სასწაული ოთხივე სახარებაში: გაზიარებული მცირედი ღვთის ხელში ყველას ჰყოფნის.", "Recorded in all four Gospels: a small gift shared freely feeds a multitude.", "14:13-21", "6:30-44", "9:10-17", "6:1-14", "JHN", 6, 1],
  ["walking-on-water", "nature", "წყალზე სიარული ღამის ქარიშხალში", "Walking on Water", "„ნუ გეშინიათ, მე ვარ“ — როცა პეტრე ეჭვში იძირება, ქრისტე მყისიერად უწვდის ხელს.", "'Take heart, it is I'—the instant Peter sinks in doubt, Christ's hand catches him.", "14:22-33", "6:45-52", null, "6:16-21", "MAT", 14, 22],
  ["canaanite-woman-daughter", "deliverance", "ქანაანელი დედის ასულის განკურნება", "Healing the Canaanite Woman's Daughter", "უცხოელი დედის გამბედავი სიყვარული და რწმენა იესოს აღტაცებას იწვევს.", "A foreign mother's courageous love and wit earn Christ's highest praise.", "15:21-28", "7:24-30", null, null, "MAT", 15, 21],
  ["deaf-mute-decapolis", "healing", "ყრუ-მუნჯის განკურნება („ეფფათა — გაიხსენ!“)", "Healing the Deaf & Mute Man (Ephphatha)", "ქრისტე ცალკე გაჰყავს ადამიანი ბრბოდან და სიყვარულით უხსნის სმენასა და მეტყველებას.", "Jesus gently steps aside from the crowd and speaks 'Ephphatha'—'Be opened!'", null, "7:31-37", null, null, "MRK", 7, 31],
  ["feeding-4000", "nature", "შვიდი პურით 4,000 ადამიანის დაპურება", "Feeding the 4,000", "თანაგრძნობა მშიერი ხალხისადმი წარმართულ მხარეშიც კი.", "Compassion for the hungry reaches beyond borders into Gentile territory.", "15:32-39", "8:1-10", null, null, "MRK", 8, 1],
  ["blind-man-bethsaida", "healing", "ბეთსაიდელი უსინათლოს ეტაპობრივი განკურნება", "Healing the Blind Man at Bethsaida", "სულიერი ხედვაც ხშირად ეტაპობრივად იწმინდება, სანამ ყველაფერი ნათლად გამოჩნდება.", "Just like spiritual understanding, clear sight sometimes dawns step by step.", null, "8:22-26", null, null, "MRK", 8, 22],
  ["boy-with-seizures", "deliverance", "მთვარეული ყრმის განკურნება ფერისცვალების შემდეგ", "Healing the Boy With an Unclean Spirit", "მამის გულწრფელი ლოცვა: „მწამს, უფალო, შეეწიე ჩემს ურწმუნოებას!“", "The father's honest prayer: 'I believe; help my unbelief!'", "17:14-21", "9:14-29", "9:37-43", null, "MRK", 9, 14],
  ["coin-in-fish-mouth", "nature", "სტატირი თევზის პირში (ტაძრის გადასახადი)", "Coin in the Fish's Mouth", "თავისუფლება და მშვიდობიანი თავმდაბლობა, რათა სხვა არ დაბრკოლდეს.", "Inner freedom paired with peaceful courtesy so as not to cause offense.", "17:24-27", null, null, null, "MAT", 17, 24],
  ["blind-from-birth", "healing", "შობითგან ბრმის თვალის ახელა (სილოამის აუზი)", "Healing the Man Born Blind", "ტანჯვა არ არის წინაპართა ცოდვის სასჯელი — ქრისტე „სოფლის ნათელია“.", "Refutes blaming disability on sin—revealing Christ as the Light of the World.", null, null, null, "9:1-41", "JHN", 9, 1],
  ["bent-woman-sabbath", "healing", "18 წლით წელში მოხრილი ქალის გასწორება", "Healing the Woman Bent Double for 18 Years", "ქრისტე შაბათსაც ათავისუფლებს დატანჯულ ადამიანს, რათა მან ცას ახედოს.", "Christ straightens a woman bent for eighteen years so she can stand tall again.", null, null, "13:10-17", null, "LUK", 13, 10],
  ["man-with-dropsy", "healing", "წყალმანკით დაავადებულის განკურნება", "Healing the Man With Dropsy", "მოწყალება ყოველთვის წინ უსწრებს ფარისევლურ კრიტიკას.", "Active mercy always takes precedence over cold religious scrutiny.", null, null, "14:1-6", null, "LUK", 14, 1],
  ["ten-lepers", "healing", "ათი კეთროვნის განკურნება და ერთი მადლიერი სამარიელი", "Cleansing Ten Lepers", "ათივე განიკურნა, მაგრამ მხოლოდ უცხოელი სამარიელი დაბრუნდა მადლობის სათქმელად.", "Ten were healed, yet only the outsider Samaritan returned to give thanks.", null, null, "17:11-19", null, "LUK", 17, 11],
  ["raising-lazarus", "resurrection", "ოთხი დღის მკვდარი ლაზარეს აღდგინება", "Raising Lazarus From the Dead", "„იესო ატირდა“ (იოან. 11:35) — ღმერთი ჩვენს მწუხარებას იზიარებს და სიკვდილს ამარცხებს.", "'Jesus wept'—God shares our grief and calls life out of the tomb.", null, null, null, "11:1-44", "JHN", 11, 1],
  ["bartimaeus", "healing", "იერიქონელი უსინათლო ბარტიმეოსის განკურნება", "Healing Blind Bartimaeus", "ბრბო აჩუმებს, მაგრამ ბარტიმეოსი არ ნებდება და „რა გინდა გაგიკეთო?“-ზე იღებს ნათელს.", "Silenced by the crowd, Bartimaeus persists and receives sight along the road.", "20:29-34", "10:46-52", "18:35-43", null, "MRK", 10, 46],
  ["withered-fig-tree", "nature", "უნაყოფო ლეღვის ხის გახმობა", "The Barren Fig Tree", "გაფრთხილება გარეგნული ფოთლების (ფორმალობის) წინააღმდეგ, რომელსაც სიკეთის ნაყოფი არ აქვს.", "A prophetic warning against showy outward leaves without genuine fruit.", "21:18-22", "11:12-25", null, null, "MRK", 11, 12],
  ["malchus-ear", "healing", "გეთსიმანიის ბაღში მალქოსის ყურის განკურნება", "Healing Malchus's Ear in Gethsemane", "დაპატიმრების წამსაც ქრისტე კრძალავს ძალადობას და მტრის მსახურს კურნავს.", "Even at the moment of arrest, Christ forbids the sword and heals His captor.", null, null, "22:50-51", null, "LUK", 22, 50],
  ["miraculous-catch-2", "nature", "აღდგომის შემდგომი 153 თევზის სასწაული", "Post-Resurrection Catch of 153 Fish", "ტიბერიადის ზღვის ნაპირზე აღმდგარი ქრისტე საუზმეს უმზადებს მოწაფეებს და აღადგენს პეტრეს.", "By the shore of Galilee, the risen Christ prepares breakfast and restores Peter.", null, null, null, "21:1-14", "JHN", 21, 1],
  ["blind-mute-mat12", "deliverance", "ბრმა და მუნჯი შეპყრობილის განკურნება", "Healing a Blind & Mute Man", "ქრისტე სულიწმიდის ძალით აბრუნებს სინათლესაც და ხმასაც.", "By the Spirit of God, Christ restores both vision and voice.", "12:22-23", null, "11:14", null, "MAT", 12, 22],
  ["multitudes-gennesaret", "healing", "გენესარეთის ხალხის განკურნება", "Healing the Crowds at Gennesaret", "სოფლებსა და ქალაქებში ყველა სნეული, ვინც რწმენით მიეახლა, განიკურნა.", "Across towns and villages, all who reached out in trust were made whole.", "14:34-36", "6:53-56", null, null, "MRK", 6, 53],
  ["multitudes-galilee-mountain", "healing", "გალილეის მთაზე მრავალთა განკურნება", "Healing Multitudes by the Sea of Galilee", "კოჭლები, უსინათლონი და მუნჯნი იკურნებიან — ესაიას წინასწარმეტყველების აღსრულება.", "The lame walk, the blind see, and the mute speak—fulfilling Isaiah's hope.", "15:29-31", null, null, null, "MAT", 15, 29],
];

export const GOSPEL_MIRACLES_37: GospelMiracle[] = RAW_MIRACLES.map(
  ([id, category, titleKa, titleEn, meaningKa, meaningEn, MAT, MRK, LUK, JHN, code, chapter, verse]) => ({
    id,
    category,
    titleKa,
    titleEn,
    meaningKa,
    meaningEn,
    parallels: {
      ...(MAT ? { MAT } : {}),
      ...(MRK ? { MRK } : {}),
      ...(LUK ? { LUK } : {}),
      ...(JHN ? { JHN } : {}),
    },
    jump: { code, chapter, verse },
  })
);
