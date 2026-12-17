export interface OldGeorgianWord {
  stem: string; // lowercase substring matched against Old Georgian verse text
  oldKa: string;
  modernKa: string;
  en: string;
}

/**
 * 60+ frequent Classical / Old Georgian biblical words & stems.
 * Automatically detected per chapter in FullBibleReader so modern readers
 * immediately understand archaic Old Georgian vocabulary on any of the 1,185 chapters.
 */
export const OLD_GEORGIAN_GLOSSARY: OldGeorgianWord[] = [
  { stem: "დასაბამ", oldKa: "დასაბამად", modernKa: "თავდაპირველად, დასაწყისში", en: "in the beginning" },
  { stem: "ქუეყან", oldKa: "ქუეყანაჲ", modernKa: "დედამიწა, ქვეყანა", en: "earth, land" },
  { stem: "სიტყუა", oldKa: "სიტყუაჲ", modernKa: "სიტყვა (ლოგოსი)", en: "word (Logos)" },
  { stem: "უფსკრულ", oldKa: "უფსკრული", modernKa: "უძირო სიღრმე, უფსკრული", en: "abyss, deep" },
  { stem: "განწვალ", oldKa: "განწვალა", modernKa: "გაჰყო, გამიჯნა", en: "separated, divided" },
  { stem: "მწუხრ", oldKa: "მწუხრი", modernKa: "საღამო", en: "evening" },
  { stem: "განთიად", oldKa: "განთიადი", modernKa: "დილა, ცისკარი", en: "morning, dawn" },
  { stem: "ჴმელ", oldKa: "ჴმელი", modernKa: "ხმელეთი, მიწა", en: "dry land" },
  { stem: "მნათობ", oldKa: "მნათობნი", modernKa: "ციური მნათობები (მზე, მთვარე)", en: "heavenly lights" },
  { stem: "სამშჳნველ", oldKa: "სამშჳნველი", modernKa: "ცოცხალი სული, სამშვინველი", en: "living soul, breath" },
  { stem: "ხატება", oldKa: "ხატებაჲ", modernKa: "ხატება, სულიერი მსგავსება", en: "image, spiritual likeness" },
  { stem: "მაყუალ", oldKa: "მაყუალი", modernKa: "მაყვლის ბუჩქი", en: "bramble bush" },
  { stem: "სასუფეველ", oldKa: "სასუფეველი", modernKa: "ღვთის სამეფო", en: "kingdom of God" },
  { stem: "ნეტარ", oldKa: "ნეტარ არიან", modernKa: "ბედნიერნი, კურთხეულნი არიან", en: "blessed are" },
  { stem: "გლახაკ", oldKa: "გლახაკნი", modernKa: "ღარიბნი, თავმდაბალნი", en: "poor, humble" },
  { stem: "მშჳდ", oldKa: "მშჳდობაჲ / მშჳდნი", modernKa: "მშვიდობა / მშვიდნი, თვინიერნი", en: "peace / meek" },
  { stem: "სულგრძელ", oldKa: "სულგრძელი", modernKa: "მომთმენი, დიდსულოვანი", en: "patient, longsuffering" },
  { stem: "მოყუას", oldKa: "მოყუასი", modernKa: "მოყვასი, ახლობელი ადამიანი", en: "neighbor" },
  { stem: "წყალობ", oldKa: "წყალობაჲ", modernKa: "მოწყალება, გულმოწყალება", en: "mercy, steadfast love" },
  { stem: "ჭეშმარიტ", oldKa: "ჭეშმარიტებაჲ", modernKa: "ჭეშმარიტება, სიმართლე", en: "truth" },
  { stem: "სჯულ", oldKa: "სჯული", modernKa: "რჯული, კანონი", en: "law, Torah" },
  { stem: "უსჯულო", oldKa: "უსჯულოებაჲ", modernKa: "უსამართლობა, ცოდვა", en: "lawlessness, iniquity" },
  { stem: "აღთქუმ", oldKa: "აღთქუმაჲ", modernKa: "აღთქმა, საღვთო კავშირი", en: "covenant, promise" },
  { stem: "დაემკჳდრ", oldKa: "დაემკჳდრა", modernKa: "დასახლდა, დაივანა", en: "dwelt, pitched tent" },
  { stem: "ხორციელ", oldKa: "ჴორციელ იქმნა", modernKa: "ადამიანად მოვიდა, განკაცდა", en: "became flesh" },
  { stem: "მხოლოდშობილ", oldKa: "მხოლოდშობილი", modernKa: "ერთადერთი, მხოლოდშობილი ძე", en: "only-begotten" },
  { stem: "თანანადებ", oldKa: "თანანადებნი", modernKa: "ვალები, შეცოდებები", en: "debts, trespasses" },
  { stem: "მიტევებ", oldKa: "მიუტევე", modernKa: "აპატიე, შეუნდე", en: "forgive" },
  { stem: "განსაცდელ", oldKa: "განსაცდელი", modernKa: "ცდუნება, გამოცდა", en: "temptation, trial" },
  { stem: "შენდობ", oldKa: "შენდობაჲ", modernKa: "პატიება, მიტევება", en: "forgiveness" },
  { stem: "სინანულ", oldKa: "სინანული", modernKa: "მონანიება, გონების განახლება", en: "repentance (metanoia)" },
  { stem: "მკუდრეთით", oldKa: "მკუდრეთით", modernKa: "მკვდრეთით, სიკვდილიდან", en: "from the dead" },
  { stem: "საუკუნო", oldKa: "საუკუნოჲ", modernKa: "მარადიული", en: "eternal" },
  { stem: "რამეთუ", oldKa: "რამეთუ", modernKa: "რადგან, იმიტომ რომ", en: "for, because" },
  { stem: "უკუეთუ", oldKa: "უკუეთუ", modernKa: "თუ, თუკი", en: "if" },
  { stem: "ვითარცა", oldKa: "ვითარცა", modernKa: "როგორც, მსგავსად", en: "just as, like" },
  { stem: "ოდეს", oldKa: "ოდეს", modernKa: "როდესაც", en: "when" },
  { stem: "მუნ", oldKa: "მუნ", modernKa: "იქ", en: "there" },
  { stem: "აწ", oldKa: "აწ", modernKa: "ახლა, ამჟამად", en: "now" },
  { stem: "ფრიად", oldKa: "ფრიად", modernKa: "ძალიან, მეტად", en: "exceedingly, greatly" },
  { stem: "ჰრქუა", oldKa: "ჰრქუა", modernKa: "უთხრა", en: "said to him/her" },
  { stem: "იქმნა", oldKa: "იქმნა", modernKa: "შეიქმნა, გახდა, მოხდა", en: "came to be, happened" },
  { stem: "მწუანვილ", oldKa: "მწუანვილი", modernKa: "მწვანე ბალახი, საძოვარი", en: "green pasture" },
  { stem: "აჩრდილ", oldKa: "აჩრდილი", modernKa: "ჩრდილი", en: "shadow" },
  { stem: "შემუსრვილ", oldKa: "გული შემუსრვილი", modernKa: "თავმდაბალი, გულწრფელად მონანიე გული", en: "contrite heart" },
  { stem: "ამაოება", oldKa: "ამაოებაჲ", modernKa: "წარმავლობა, ნისლივით გაქრობა", en: "vanity, fleeting breath" },
  { stem: "წინაჲსწარმეტყუელ", oldKa: "წინაჲსწარმეტყუელი", modernKa: "წინასწარმეტყველი", en: "prophet" },
  { stem: "მოციქულ", oldKa: "მოციქული", modernKa: "გაგზავნილი, მოციქული", en: "apostle, sent one" },
  { stem: "მადლ", oldKa: "მადლი", modernKa: "ღვთის უსასყიდლო საჩუქარი, მადლი", en: "grace, gift" },
  { stem: "სარწმუნოებ", oldKa: "სარწმუნოებაჲ", modernKa: "რწმენა, ერთგულება", en: "faith, trust" },
  { stem: "სასოებ", oldKa: "სასოებაჲ", modernKa: "იმედი", en: "hope" },
  { stem: "სიყუარულ", oldKa: "სიყუარული", modernKa: "სიყვარული (აგაპე)", en: "love (agape)" },
  { stem: "ნუგეშინისმცემელ", oldKa: "ნუგეშინისმცემელი", modernKa: "ნუგეშისმცემელი (პარაკლეტოსი)", en: "Comforter, Advocate" },
  { stem: "განლაღნ", oldKa: "არა განლაღნის", modernKa: "არ ქედმაღლობს, არ ამპარტავნობს", en: "is not arrogant" },
  { stem: "მჭექარ", oldKa: "რვალი მჭექარე", modernKa: "მჟღერი სპილენძი (უშინაარსო ხმაური)", en: "clanging bronze" },
  { stem: "აღდგომ", oldKa: "აღდგომაჲ", modernKa: "აღდგომა, ახალი სიცოცხლე", en: "resurrection" },
  { stem: "საყდარ", oldKa: "საყდარი", modernKa: "ტახტი, საუფლო ტახტი", en: "throne" },
  { stem: "კრავ", oldKa: "კრავი", modernKa: "კრავი (ქრისტეს სიმბოლო)", en: "Lamb" },
];

export function detectOldGeorgianWordsInChapter(
  verses: Array<{ num: number; text: string }>,
  limit = 10
): OldGeorgianWord[] {
  if (verses.length === 0) return [];
  const combined = verses
    .map((v) => v.text)
    .join(" ")
    .toLowerCase();
  const matched: OldGeorgianWord[] = [];
  for (const entry of OLD_GEORGIAN_GLOSSARY) {
    if (combined.includes(entry.stem)) {
      matched.push(entry);
      if (matched.length >= limit) break;
    }
  }
  return matched;
}
