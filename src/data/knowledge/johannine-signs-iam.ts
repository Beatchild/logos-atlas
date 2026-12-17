export interface JohannineSign {
  number: string;
  ref: string;
  relatedNodeId: string;
  ka: { title: string; event: string; deeperMeaning: string };
  en: { title: string; event: string; deeperMeaning: string };
}

export interface JohannineIAm {
  number: string;
  ref: string;
  greek: string;
  relatedNodeId: string;
  ka: { statement: string; otRoot: string; meaning: string };
  en: { statement: string; otRoot: string; meaning: string };
}

/** The 7 Signs (Semeia) of John's Gospel */
export const SEVEN_SIGNS_JOHN: JohannineSign[] = [
  { number: "01", ref: "იოან. 2:1–11", relatedNodeId: "john-1",
    ka: { title: "წყლის ღვინოდ ქცევა კანას ქორწილში", event: "იესო აკურთხებს ქორწილს და ჩვეულებრივ წყალს საუკეთესო ღვინოდ აქცევს.", deeperMeaning: "სიხარული, სტუმართმოყვარეობა და ძველი რიტუალის ახალ სიცოცხლედ გარდაქმნა." },
    en: { title: "Water Turned into Wine at Cana", event: "Jesus blesses a village wedding, turning purification water into abundant joy.", deeperMeaning: "Celebrates human joy and transforms old ritual into living grace." } },
  { number: "02", ref: "იოან. 4:46–54", relatedNodeId: "john-1",
    ka: { title: "სამეფო მოხელის შვილის განკურნება", event: "იესო შორიდან, ერთი სიტყვით კურნავს მომაკვდავ ბავშვს.", deeperMeaning: "სიცოცხლის სიტყვა დისტანციასა და საზღვრებს არ სცნობს." },
    en: { title: "Healing the Royal Official's Son", event: "Jesus heals a dying child from afar by a single word.", deeperMeaning: "Life-giving grace transcends distance, class, and borders." } },
  { number: "03", ref: "იოან. 5:1–15", relatedNodeId: "john-1",
    ka: { title: "ბეთეზდას აუზთან 38-წლიანი სნეულის განკურნება", event: "„გინდა, რომ განიკურნო?“ — ადამიანი, რომელსაც დამხმარე არ ჰყავდა, ფეხზე დგება.", deeperMeaning: "თავისუფალი ნება და ღმერთის ყურადღება ყველაზე მივიწყებული ადამიანისადმი." },
    en: { title: "Healing at the Pool of Bethesda", event: "'Do you want to be healed?' — a man paralyzed for 38 years rises and walks.", deeperMeaning: "Honors human freedom and lifts the most overlooked." } },
  { number: "04", ref: "იოან. 6:1–14", relatedNodeId: "chrysostom",
    ka: { title: "5000 კაცის დაპურება ხუთი პურითა და ორი თევზით", event: "პატარა ბიჭის მიერ გაზიარებული პური მთელ ხალხს აპურებს.", deeperMeaning: "გულუხვი გაზიარება ამრავლებს სიკეთეს; ევქარისტიის წინასახე." },
    en: { title: "Feeding of the Five Thousand", event: "A boy's five loaves and two fish feed an entire multitude.", deeperMeaning: "Generosity multiplies; prefigures the Eucharist." } },
  { number: "05", ref: "იოან. 6:16–21", relatedNodeId: "exodus",
    ka: { title: "ზღვაზე სიარული ქარიშხალში", event: "„მე ვარ, ნუ გეშინიათ!“ — სიმშვიდე ღამის ქარიშხალში.", deeperMeaning: "ქაოსისა და შიშის შუაგულში ღვთაებრივი მყოფობა." },
    en: { title: "Walking on the Sea in the Storm", event: "'It is I; do not be afraid!' — calm presence amid night waves.", deeperMeaning: "Echoes Exodus: peace standing firm over chaos." } },
  { number: "06", ref: "იოან. 9:1–41", relatedNodeId: "palamas",
    ka: { title: "შობითგან ბრმის თვალის ახელა", event: "ბრმა ადამიანი ხედავს სინათლეს, ხოლო ამპარტავანი მსაჯულები სულიერად ბრმავდებიან.", deeperMeaning: "ნამდვილი ხედვა თავმდაბლობით იწყება." },
    en: { title: "Healing the Man Born Blind", event: "The blind man gains both physical and spiritual sight.", deeperMeaning: "True vision begins with humility rather than pride." } },
  { number: "07", ref: "იოან. 11:1–44", relatedNodeId: "john-1",
    ka: { title: "ოთხი დღის გარდაცვლილი ლაზარეს აღდგინება", event: "„იესომ იტირა“ — მეგობრისთვის დაღვრილი ცრემლი და სიკვდილის დამარცხება.", deeperMeaning: "სიყვარული სიკვდილზე ძლიერია; აღდგომის მთავარი წინასახე." },
    en: { title: "Raising of Lazarus", event: "'Jesus wept' — entering human grief before calling His friend back to life.", deeperMeaning: "Proclaims that love is stronger than death." } },
];

/** The 7 'I AM' (Ego Eimi) Sayings of John's Gospel — Echoing Exodus 3:14 */
export const SEVEN_IAM_SAYINGS: JohannineIAm[] = [
  { number: "01", ref: "იოან. 6:35", greek: "Ἐγώ εἰμι ὁ ἄρτος τῆς ζωῆς", relatedNodeId: "exodus",
    ka: { statement: "„მე ვარ პური სიცოცხლისა“", otRoot: "უდაბნოს მანანა (გამ. 16)", meaning: "ადამიანის სულიერი შიმშილი მხოლოდ ცოცხალი სიყვარულითა და აზრით ნაყრდება." },
    en: { statement: "'I am the Bread of Life'", otRoot: "Manna in the Wilderness (Exod 16)", meaning: "Deep human hunger is satisfied only by living communion and meaning." } },
  { number: "02", ref: "იოან. 8:12", greek: "Ἐγώ εἰμι τὸ φῶς τοῦ κόσμου", relatedNodeId: "gen-1",
    ka: { statement: "„მე ვარ ნათელი სოფლისა“", otRoot: "დაბადება 1:3 („იყოს ნათელი“)", meaning: "სინათლე, რომელიც ცხოვრების გზას ანათებს და სიბნელის შიშს ფანტავს." },
    en: { statement: "'I am the Light of the World'", otRoot: "Genesis 1:3 ('Let there be light')", meaning: "Illumination that guides life and scatters fear." } },
  { number: "03", ref: "იოან. 10:9", greek: "Ἐγώ εἰμι ἡ θύρα", relatedNodeId: "ps-110",
    ka: { statement: "„მე ვარ კარი“", otRoot: "ფსალმუნი 117:20 („კარი უფლისა“)", meaning: "ღია კარი თავისუფლების, უსაფრთხოებისა და „უხვი სიცოცხლისკენ“." },
    en: { statement: "'I am the Door'", otRoot: "Psalm 118:20 ('Gate of the Lord')", meaning: "An open threshold into safety, freedom, and abundant life." } },
  { number: "04", ref: "იოან. 10:11", greek: "Ἐγώ εἰμι ὁ ποιμὴν ὁ καλός", relatedNodeId: "ps-110",
    ka: { statement: "„მე ვარ მწყემსი კეთილი“", otRoot: "22-ე (23-ე) ფსალმუნი და ეზეკიელი 34", meaning: "ნამდვილი წინამძღოლი საკუთარ სიცოცხლეს დებს სხვების დასაცავად." },
    en: { statement: "'I am the Good Shepherd'", otRoot: "Psalm 23 & Ezekiel 34", meaning: "True leadership lays down its life for those it cares for." } },
  { number: "05", ref: "იოან. 11:25", greek: "Ἐγώ εἰμι ἡ ἀνάστασις καὶ ἡ ζωή", relatedNodeId: "corinthians-13",
    ka: { statement: "„მე ვარ აღდგომა და სიცოცხლე“", otRoot: "ეზეკიელი 37 (გაცოცხლება)", meaning: "სიცოცხლე არ მთავრდება საფლავთან — სიყვარული მარადიულია." },
    en: { statement: "'I am the Resurrection and the Life'", otRoot: "Ezekiel 37 (Dry Bones)", meaning: "Death does not have the final word over love." } },
  { number: "06", ref: "იოან. 14:6", greek: "Ἐγώ εἰμι ἡ ὁδὸς καὶ ἡ ἀλήθεια καὶ ἡ ζωή", relatedNodeId: "john-1",
    ka: { statement: "„მე ვარ გზა, ჭეშმარიტება და სიცოცხლე“", otRoot: "ფსალმუნი 118 (სიბრძნის გზა)", meaning: "ჭეშმარიტება მშრალი თეორია კი არა, ცოცხალი გზა და პიროვნებაა." },
    en: { statement: "'I am the Way, the Truth, and the Life'", otRoot: "Wisdom's Path in the Psalms", meaning: "Truth is not a cold formula, but a living way to walk." } },
  { number: "07", ref: "იოან. 15:1", greek: "Ἐγώ εἰμι ἡ ἄμπελος ἡ ἀληθινή", relatedNodeId: "st-nino",
    ka: { statement: "„მე ვარ ვაზი ჭეშმარიტი“", otRoot: "ესაია 5 · წმ. ნინოს ვაზის ჯვარი", meaning: "ერთობა და ნაყოფიერება — როგორც რტო ცოცხლობს ვაზთან ერთობით." },
    en: { statement: "'I am the True Vine'", otRoot: "Isaiah 5 · St. Nino's Grapevine Cross", meaning: "Fruitfulness grows organically from staying rooted in living love." } },
];
