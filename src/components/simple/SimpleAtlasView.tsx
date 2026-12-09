"use client";

import React, { useState } from "react";
import type { EraId } from "@/domain/types";
import { useAtlas } from "@/state/AtlasContext";

interface SimpleStory {
  id: string;
  era: EraId;
  year: string;
  friends: string[];
  ka: {
    name: string;
    role: string;
    simple: string;
    whyToday: string;
    funFact: string;
  };
  en: {
    name: string;
    role: string;
    simple: string;
    whyToday: string;
    funFact: string;
  };
}

const SIMPLE_ERAS: Array<{
  id: EraId;
  ka: { title: string; desc: string };
  en: { title: string; desc: string };
}> = [
  {
    id: "ot",
    ka: { title: "1. სამყაროს დასაწყისი", desc: "ძველი აღთქმა — შექმნა, თავისუფლება და დიდი კითხვები" },
    en: { title: "1. Beginning of the World", desc: "Old Testament — creation, freedom, and big questions" },
  },
  {
    id: "antiquity",
    ka: { title: "2. ძველი ბერძენი ბრძენები", desc: "ადამიანები, რომლებმაც კითხვების დასმა გვასწავლეს" },
    en: { title: "2. Ancient Greek Thinkers", desc: "People who taught humanity how to ask brave questions" },
  },
  {
    id: "nt",
    ka: { title: "3. სახარების ამბავი", desc: "ახალი აღთქმა — სიყვარულის, პატიებისა და სინათლის ამბავი" },
    en: { title: "3. The Gospel Story", desc: "New Testament — love, forgiveness, and a new beginning" },
  },
  {
    id: "patristic",
    ka: { title: "4. წმინდა მამები და საქართველო", desc: "პირველი საავადმყოფოები, ათონი, გელათი და რუსთაველი" },
    en: { title: "4. Church Fathers & Georgia", desc: "First hospitals, Mount Athos, Gelati Academy & Rustaveli" },
  },
  {
    id: "modern",
    ka: { title: "5. მეცნიერება, მუსიკა და დღეს", desc: "ვარსკვლავები, გენეტიკა, ბახი, მამარდაშვილი და AI" },
    en: { title: "5. Science, Music & Today", desc: "Stars, genetics, Bach, Mamardashvili, and AI" },
  },
];

const SIMPLE_STORIES: SimpleStory[] = [
  {
    id: "gen-1",
    era: "ot",
    year: "1400 ძვ.წ.",
    friends: ["john-1", "basil-great"],
    ka: {
      name: "დაბადება — სამყაროს დასაწყისი",
      role: "ძველი აღთქმის პირველი წიგნი",
      simple: "ეს არის ამბავი იმის შესახებ, რომ სამყარო შემთხვევითი ქაოსი კი არ არის, არამედ სიყვარულით და წესრიგით შექმნილი სახლია, სადაც ყოველი ადამიანი ძალიან ძვირფასია.",
      whyToday: "აქედან მოდის იდეა, რომ ყველა ადამიანი — მიუხედავად იმისა, ვინ არის და სად ცხოვრობს — თანაბარი ღირსების მქონეა.",
      funFact: "ბიბლიის სულ პირველი სიტყვა ებრაულად არის „ბერეშით“ (დასაბამად) — ზუსტად იმავე სიტყვით იწყება იოანეს სახარებაც 1,500 წლის შემდეგ!",
    },
    en: {
      name: "Genesis — The Beginning",
      role: "First Book of the Old Testament",
      simple: "A story telling us that the universe is not random chaos, but a home crafted with beauty and care, where every single person has priceless worth.",
      whyToday: "This is the root of the idea that every human being — regardless of background — deserves equal dignity.",
      funFact: "The very first word in Hebrew is 'Bereshit' (In the beginning) — and 1,500 years later, John's Gospel opens with the exact same phrase!",
    },
  },
  {
    id: "job",
    era: "ot",
    year: "600 ძვ.წ.",
    friends: ["dostoevsky", "gen-1"],
    ka: {
      name: "იობის წიგნი — რატომ ხდება ცუდი ამბები?",
      role: "უძველესი პოემა გულწრფელ კითხვებზე",
      simple: "იობი კეთილი ადამიანია, რომელსაც უმიზეზოდ უბედურება დაატყდა თავს. მისი მეგობრები ცდილობენ გააჩუმონ, მაგრამ იობი გაბედულად სვამს კითხვას: „რატომ?“",
      whyToday: "გვასწავლის, რომ რთული კითხვების დასმა და სიმართლის თქმა სირცხვილი კი არა, სიმამაცეა.",
      funFact: "მწერლები და ფილოსოფოსები (მათ შორის დოსტოევსკი) იობის წიგნს მსოფლიო ლიტერატურის ერთ-ერთ უძლიერეს წიგნად მიიჩნევენ.",
    },
    en: {
      name: "Book of Job — Why Do Hard Things Happen?",
      role: "Ancient Poem of Honest Questions",
      simple: "Job is a good person who faces unfair hardship. When his friends offer easy excuses, Job bravely refuses to pretend and asks honest questions.",
      whyToday: "Teaches us that asking tough questions honestly is a sign of courage, not weakness.",
      funFact: "Writers like Dostoevsky called Job one of the most powerful pieces of literature ever written.",
    },
  },
  {
    id: "socrates",
    era: "antiquity",
    year: "469–399 ძვ.წ.",
    friends: ["plato", "mamardashvili"],
    ka: {
      name: "სოკრატე — კაცი, რომელიც კითხვებს სვამდა",
      role: "ათენელი ფილოსოფოსი",
      simple: "სოკრატეს არც ერთი წიგნი არ დაუწერია — ის ათენის ქუჩებში დადიოდა და ადამიანებს საინტერესო კითხვებს უსვამდა, რათა თავად ეფიქრათ და არა სხვისი ნათქვამი გაემეორებინათ.",
      whyToday: "მისი მთავარი წესი დღესაც მუშაობს: „ვიცი, რომ არაფერი ვიცი“ — ნამდვილი სწავლა ცნობისმოყვარეობით იწყება.",
      funFact: "XX საუკუნის დიდ ქართველ ფილოსოფოსს, მერაბ მამარდაშვილს, მეგობრები „ქართველ სოკრატეს“ ეძახდნენ!",
    },
    en: {
      name: "Socrates — The Man Who Asked Questions",
      role: "Athenian Philosopher",
      simple: "Socrates never wrote a single book — he walked through Athens asking curious questions so people would think for themselves instead of blindly repeating rumors.",
      whyToday: "His motto still powers all learning: 'I know that I know nothing' — real wisdom starts with curiosity.",
      funFact: "Friends called Georgia's great 20th-century thinker Merab Mamardashvili 'the Georgian Socrates'!",
    },
  },
  {
    id: "plato",
    era: "antiquity",
    year: "428–348 ძვ.წ.",
    friends: ["socrates", "petritsi"],
    ka: {
      name: "პლატონი — მღვიმის ამბავი",
      role: "პირველი „აკადემიის“ დამფუძნებელი",
      simple: "პლატონმა ათენში გახსნა მსოფლიოში პირველი უნივერსიტეტი — „აკადემია“. მან მოიგონა ცნობილი „მღვიმის ამბავი“: თუ მხოლოდ ჩრდილებს უყურებ კედელზე, ნამდვილ მზეს ვერასდროს ნახავ.",
      whyToday: "დღეს ტელეფონის ეკრანები ხშირად პლატონის მღვიმის ჩრდილებს ჰგავს — მნიშვნელოვანია, გარეთ გავიდეთ და ნამდვილი სამყარო დავინახოთ.",
      funFact: "სიტყვა „აკადემია“ (მათ შორის გელათის აკადემია!) სწორედ პლატონის სკოლის ბაღის სახელიდან მოდის.",
    },
    en: {
      name: "Plato — The Story of the Cave",
      role: "Founder of the First Academy",
      simple: "Plato opened the world's first university ('The Academy') in Athens. His famous Cave story warns that staring only at shadows on a wall keeps us from seeing real sunlight.",
      whyToday: "Today, glowing screens can act like Plato's shadows — reminding us to step outside and explore reality.",
      funFact: "The word 'Academy' (including Georgia's Gelati Academy!) comes directly from Plato's garden school.",
    },
  },
  {
    id: "john-1",
    era: "nt",
    year: "90 ახ.წ.",
    friends: ["gen-1", "petritsi"],
    ka: {
      name: "იოანეს სახარება — „პირველითგან იყო სიტყვა“",
      role: "ხიდი ბიბლიასა და ფილოსოფიას შორის",
      simple: "იოანემ გამოიყენა ძველი ბერძნული სიტყვა „ლოგოსი“ (აზრი, სიტყვა, წესრიგი) და თქვა: სამყაროს მთავარი აზრი ცივი ფორმულა კი არ არის, არამედ ცოცხალი სიყვარული და სინათლეა.",
      whyToday: "სწორედ ამ იდეის გამო დაერქვა ჩვენს პროექტსაც „Logos Atlas“!",
      funFact: "იოანე 1:1 ქართულად XI საუკუნეში გიორგი მთაწმინდელმა ისე ლამაზად თარგმნა, რომ დღემდე უცვლელად იკითხება.",
    },
    en: {
      name: "Gospel of John — 'In the Beginning Was the Word'",
      role: "Bridge Between Scripture & Philosophy",
      simple: "John used the Greek word 'Logos' (meaning, reason, harmony) to say that the deepest secret of the universe isn't a cold machine, but living light and love.",
      whyToday: "That single word is the inspiration behind the name of this entire project — Logos Atlas!",
      funFact: "Its classical Georgian translation by Giorgi Mtatsmindeli in the 11th century is still read today.",
    },
  },
  {
    id: "st-nino",
    era: "patristic",
    year: "326 ახ.წ.",
    friends: ["basil-great", "petritsi"],
    ka: {
      name: "წმინდა ნინო — ქართული კულტურის ახალი ეპოქა",
      role: "ქართლის განმანათლებელი",
      simple: "კაპადოკიიდან მოსულმა ახალგაზრდა ქალმა საქართველოში ქრისტიანობა შემოიტანა — ამას მოჰყვა ქართული წიგნების, სკოლების, ტაძრებისა და ანბანის დიდი აყვავება.",
      whyToday: "საქართველო მსოფლიოში ერთ-ერთი უძველესი ქრისტიანული კულტურაა — სწორედ აქედან იწყება ჩვენი ატლასის ქართული ხაზი.",
      funFact: "წმინდა ნინო იმავე მხარიდან (კაპადოკიიდან) იყო, საიდანაც მსოფლიოში პირველი საავადმყოფოს შემქმნელი წმ. ბასილი დიდი!",
    },
    en: {
      name: "St. Nino — Dawn of Georgian Literary Culture",
      role: "Enlightener of Iberia (Georgia)",
      simple: "A young woman from Cappadocia brought Christianity to Georgia in the 4th century, sparking centuries of Georgian books, schools, architecture, and polyphonic music.",
      whyToday: "Marks the beginning of Georgia's 1,700-year cultural bridge between East and West.",
      funFact: "St. Nino came from Cappadocia — the exact same region as St. Basil, who built the world's first public hospital!",
    },
  },
  {
    id: "basil-great",
    era: "patristic",
    year: "372 ახ.წ.",
    friends: ["gen-1", "mendel"],
    ka: {
      name: "ბასილი დიდი — პირველი საჯარო საავადმყოფო",
      role: "მოაზროვნე და ქველმოქმედი",
      simple: "ბასილი დიდი ფიქრობდა, რომ კეთილი სიტყვები საკმარისი არ არის — თუ ადამიანები ავად არიან, მათ დახმარება სჭირდებათ. მან ააშენა „ბასილიადა“ — მთელი ქალაქი ექიმებითა და სასწავლებლით.",
      whyToday: "თანამედროვე საავადმყოფოების იდეა, სადაც ყველას უფასოდ ეხმარებიან, სწორედ IV საუკუნეში ბასილი დიდმა დაიწყო.",
      funFact: "მანვე დაწერა წიგნი ახალგაზრდებისთვის: „რატომ უნდა იკითხონ ბავშვებმა ძველი ბერძენი მწერლები“ — ფუტკარივით საუკეთესო ყვავილებიდან თაფლის შესაგროვებლად!",
    },
    en: {
      name: "St. Basil — The World's First Public Hospital",
      role: "Thinker & Humanitarian Pioneer",
      simple: "Basil believed kind words aren't enough — sick people need real care. He built the 'Basiliad', a whole city of doctors, nurses, and schools open to everyone.",
      whyToday: "The modern idea of a public hospital caring for all people began right here in the 4th century.",
      funFact: "He also wrote a famous essay telling students to read classic literature like bees gathering honey from the best flowers!",
    },
  },
  {
    id: "petritsi",
    era: "patristic",
    year: "1120 ახ.წ.",
    friends: ["plato", "rustaveli", "mamardashvili"],
    ka: {
      name: "იოანე პეტრიწი — გელათი, „მეორე ათენი“",
      role: "გელათის აკადემიის დიდი ფილოსოფოსი",
      simple: "დავით აღმაშენებლის დროს იოანე პეტრიწმა ქუთაისთან, გელათის აკადემიაში შექმნა უმაღლესი სასწავლებელი, სადაც ქართველ სტუდენტებს პლატონს, ასტრონომიასა და მუსიკას ასწავლიდა.",
      whyToday: "გვაჩვენებს, რომ ჯერ კიდევ XII საუკუნეში საქართველო ევროპული განათლებისა და მეცნიერების ერთ-ერთი მთავარი ცენტრი იყო.",
      funFact: "პეტრიწმა ქართულ ენაში ათეულობით ახალი ფილოსოფიური სიტყვა მოიგონა, რომ ძველი ბერძნული იდეები ზუსტად გადმოეთარგმნა!",
    },
    en: {
      name: "Ioane Petritsi — Gelati, 'The Second Athens'",
      role: "Master Philosopher of Gelati Academy",
      simple: "Under King David the Builder, Petritsi taught Plato, astronomy, and philosophy at Georgia's Gelati Academy — turning it into a famed 'Second Athens'.",
      whyToday: "Proves that 12th-century Georgia was already a vibrant center of world scholarship.",
      funFact: "Petritsi invented dozens of brand-new Georgian words so his students could discuss complex philosophy in their native language!",
    },
  },
  {
    id: "rustaveli",
    era: "patristic",
    year: "1200 ახ.წ.",
    friends: ["petritsi", "mamardashvili"],
    ka: {
      name: "შოთა რუსთაველი — მეგობრობა და სიკეთის გამარჯვება",
      role: "„ვეფხისტყაოსნის“ ავტორი",
      simple: "რუსთაველმა გელათის აკადემიის რთული ფილოსოფია აქცია თავგადასავლებით სავსე პოემად — მეგობრობაზე, ერთგულებაზე და იმაზე, რომ ბოროტება ხანმოკლეა, სიკეთე კი ყოველთვის იმარჯვებს.",
      whyToday: "„რასაცა გასცემ შენია, რაც არა — დაკარგულია“ — ეს სიტყვები 800 წლის შემდეგაც ყველაზე ზუსტი ცხოვრებისეული წესია.",
      funFact: "რუსთაველი პოემაში პირდაპირ ახსენებს „ბრძენ დივნოსს“ — ფილოსოფოს დიონისე არეოპაგელს, რომელიც ასევე ჩვენს ატლასშია!",
    },
    en: {
      name: "Shota Rustaveli — Friendship & Triumph of Good",
      role: "Author of The Knight in the Panther's Skin",
      simple: "Rustaveli turned Gelati's philosophy into an unforgettable adventure poem about loyalty, courage, and why goodness always outlasts evil.",
      whyToday: "'What you give away is yours; what you keep is lost' — still one of the wisest rules for life 800 years later.",
      funFact: "In his poem, Rustaveli quotes 'wise Divnos' — the philosopher Pseudo-Dionysius, who is also right here in our Atlas!",
    },
  },
  {
    id: "bach",
    era: "modern",
    year: "1685–1750",
    friends: ["gen-1", "mendel"],
    ka: {
      name: "იოჰან სებასტიან ბახი — მუსიკა როგორც მათემატიკა",
      role: "მსოფლიოს უდიდესი კომპოზიტორი",
      simple: "ბახი წერდა მუსიკას, სადაც რამდენიმე სხვადასხვა მელოდია ერთდროულად ჟღერს და ერთ საოცარ ჰარმონიას ქმნის — ზუსტად ისე, როგორც ქართულ მრავალხმიან სიმღერაში!",
      whyToday: "ბახის მუსიკას დღესაც იყენებენ კინოში, კოსმოსურ ზონდებში და ტვინის განვითარების კვლევებში.",
      funFact: "1977 წელს NASA-მ კოსმოსში გაგზავნილ „ვოიაჯერის“ ოქროს ფირფიტაზე ბახის მუსიკაც ჩაწერა — ქართულ „ჩაკრულოსთან“ ერთად!",
    },
    en: {
      name: "J. S. Bach — Music as Living Mathematics",
      role: "Master of Harmony & Counterpoint",
      simple: "Bach wove multiple independent melodies together into one breathtaking harmony — much like Georgia's famous polyphonic singing!",
      whyToday: "Bach's music still powers films, math classrooms, and even humanity's message to the stars.",
      funFact: "In 1977, NASA placed Bach on the Voyager Golden Record sent into interstellar space — right alongside Georgia's folk song 'Chakrulo'!",
    },
  },
  {
    id: "mendel",
    era: "modern",
    year: "1865",
    friends: ["basil-great", "turing"],
    ka: {
      name: "გრეგორ მენდელი — ბერი, რომელმაც გენეტიკა აღმოაჩინა",
      role: "თანამედროვე გენეტიკის მამა",
      simple: "მენდელი მონასტრის ბაღში 8 წელი თესავდა 28,000 ბარდის მცენარეს, ითვლიდა მათ ფერებსა და ფორმებს — და აღმოაჩინა კანონი, როგორ გადაეცემა თვისებები მშობლებიდან შვილებს.",
      whyToday: "მისი აღმოჩენის გარეშე დღეს არც თანამედროვე მედიცინა იარსებებდა და არც დნმ-ის კვლევა.",
      funFact: "მენდელი ამტკიცებს, რომ რწმენა და მეცნიერება მტრები არ არიან — ორივეს ერთი და იგივე ცნობისმოყვარეობა ამოძრავებს!",
    },
    en: {
      name: "Gregor Mendel — The Monk Who Discovered Genetics",
      role: "Father of Modern Genetics",
      simple: "In his monastery garden, Mendel grew 28,000 pea plants over eight years, carefully counting colors and shapes — and discovered how traits pass from parents to children.",
      whyToday: "Without his patient garden experiments, modern medicine and DNA science wouldn't exist.",
      funFact: "Mendel shows that faith and science aren't enemies — both are powered by curiosity about how the world works!",
    },
  },
  {
    id: "mamardashvili",
    era: "modern",
    year: "1930–1990",
    friends: ["socrates", "petritsi", "turing"],
    ka: {
      name: "მერაბ მამარდაშვილი — იფიქრე შენი თავით!",
      role: "XX საუკუნის დიდი ქართველი ფილოსოფოსი",
      simple: "მამარდაშვილი ამბობდა, რომ ადამიანი „ავტომატურად“ ვერ იაზროვნებს — ფიქრი სპორტივით ყოველდღიურ ძალისხმევასა და სიმამაცეს მოითხოვს, რომ სხვისი გამეორების ნაცვლად შენი სიმართლე იპოვო.",
      whyToday: "ინტერნეტისა და ჭორების ეპოქაში ეს ყველაზე მნიშვნელოვანი უნარია: გაჩერდე, დაფიქრდე და არ დაიჯერო ყველაფერი გადაუმოწმებლად.",
      funFact: "მის ლექციებზე თბილისში დარბაზები იმდენად ივსებოდა, რომ სტუდენტები ფანჯრის რაფებზეც კი ისხდნენ მოსასმენად!",
    },
    en: {
      name: "Merab Mamardashvili — Think for Yourself!",
      role: "Great 20th-Century Georgian Philosopher",
      simple: "Mamardashvili taught that real thinking never happens on autopilot — like a muscle, it takes daily wakeful effort and courage to find truth instead of following the crowd.",
      whyToday: "In an age of viral rumors and endless feeds, pausing to think for yourself is a superpower.",
      funFact: "His lectures in Tbilisi were so popular that students sat on windowsills just to listen!",
    },
  },
  {
    id: "turing",
    era: "modern",
    year: "1950–2026",
    friends: ["mendel", "mamardashvili"],
    ka: {
      name: "ალან ტიურინგი და AI — შეუძლია მანქანას ფიქრი?",
      role: "კომპიუტერისა და AI-ს შემქმნელი",
      simple: "ტიურინგმა გამოიგონა თანამედროვე კომპიუტერის იდეა და დასვა კითხვა: თუ კომპიუტერი ადამიანივით გელაპარაკება, ესე იგი ის ფიქრობს? მაგრამ კომპიუტერს არ აქვს გული, მეგობრობა და სინდისი.",
      whyToday: "AI საოცარი ინსტრუმენტია სწავლისთვის, მაგრამ მთავარი მაინც ადამიანია — შენი ფანტაზია, სიკეთე და არჩევანი.",
      funFact: "ტიურინგამდე 300 წლით ადრე, 19 წლის ფრანგმა ბიჭმა ბლეზ პასკალმა ააწყო მსოფლიოში ერთ-ერთი პირველი გამომთვლელი მანქანა!",
    },
    en: {
      name: "Alan Turing & AI — Can Machines Think?",
      role: "Pioneer of Computers & Artificial Intelligence",
      simple: "Turing helped invent modern computers and asked: if a machine chats like a human, is it truly thinking? Machines calculate fast, but only humans have heart, friendship, and conscience.",
      whyToday: "AI is an amazing tool for learning, yet human imagination, kindness, and choices remain irreplaceable.",
      funFact: "300 years before Turing, a 19-year-old named Blaise Pascal built one of the world's very first mechanical calculators!",
    },
  },
  {
    id: "ps-110",
    era: "ot",
    year: "1000 ძვ.წ.",
    friends: ["gen-1", "bach"],
    ka: {
      name: "მეფე დავითი და ფსალმუნები — უძველესი სიმღერები",
      role: "პოეტი, მუსიკოსი და მეფე",
      simple: "ფსალმუნები 150 უძველესი ლექსი და სიმღერაა, სადაც ადამიანი არაფერს მალავს — აქ არის სიხარულიც, შიშიც, მადლიერებაც და იმედიც.",
      whyToday: "გვასწავლის, რომ მუსიკა და პოეზია ჩვენი გრძნობების გამოხატვის საუკეთესო ენაა.",
      funFact: "ძველ საქართველოში ბავშვები წერა-კითხვას სწორედ ფსალმუნების წიგნით სწავლობდნენ!",
    },
    en: {
      name: "King David & the Psalms — Ancient Songs",
      role: "Poet, Musician & King",
      simple: "The Psalms are 150 ancient poems and songs expressing every human feeling — joy, wonder, fear, and hope.",
      whyToday: "Reminds us that music and poetry are humanity's timeless language of the heart.",
      funFact: "In medieval Georgia, children learned to read and write using the Book of Psalms as their first textbook!",
    },
  },
  {
    id: "grigol-khandzteli",
    era: "patristic",
    year: "759–861",
    friends: ["st-nino", "petritsi"],
    ka: {
      name: "გრიგოლ ხანძთელი — უდაბნოში აშენებული სკოლები",
      role: "ტაო-კლარჯეთის სამონასტრო სკოლების დამფუძნებელი",
      simple: "გრიგოლ ხანძთელმა კლდეებსა და უღრან ტყეებში ააშენა სკოლები და წიგნის სახელოსნოები (სკრიპტორიუმები), სადაც ბერები ულამაზეს ქართულ წიგნებს წერდნენ და ხატავდნენ.",
      whyToday: "მისმა მოწაფემ დაწერა უკვდავი ფრაზა: საქართველო იქ არის, სადაც ქართული ენა, წიგნი და კულტურა ცოცხლობს.",
      funFact: "ხანძთისა და შატბერდის სკოლებში გადაწერილი წიგნები 1,100 წლის შემდეგაც შენახულია!",
    },
    en: {
      name: "Grigol of Khandzta — Schools Built in the Wilderness",
      role: "Founder of Tao-Klarjeti Scriptoria",
      simple: "Grigol built monasteries, schools, and book workshops deep in rugged canyons where monks copied and illustrated treasured Georgian manuscripts.",
      whyToday: "Inspired the famous idea that a nation lives wherever its language, books, and culture thrive.",
      funFact: "Books copied in his workshops are still preserved more than 1,100 years later!",
    },
  },
  {
    id: "kepler",
    era: "modern",
    year: "1571–1630",
    friends: ["gen-1", "bach", "mendel"],
    ka: {
      name: "იოჰანეს კეპლერი — პლანეტების მუსიკა",
      role: "ასტრონომი და მათემატიკოსი",
      simple: "კეპლერმა აღმოაჩინა, რომ პლანეტები მზის გარშემო ზუსტი ელიფსებით მოძრაობენ და ამ კანონებს „სამყაროს ჰარმონია“ უწოდა.",
      whyToday: "კეპლერის ფორმულებით დღესაც ითვლიან კოსმოსური რაკეტებისა და სატელიტების ფრენას!",
      funFact: "კეპლერს სჯეროდა, რომ ყოველ პლანეტას თავისი მუსიკალური ნოტი აქვს და მზის სისტემა ერთ დიდ ორკესტრს ჰგავს!",
    },
    en: {
      name: "Johannes Kepler — The Music of the Planets",
      role: "Astronomer & Mathematician",
      simple: "Kepler discovered that planets orbit the Sun in precise ellipses and called his discovery 'The Harmony of the World'.",
      whyToday: "Space engineers still use Kepler's exact equations to launch rockets and satellites!",
      funFact: "Kepler wrote musical notes for every planet, imagining the solar system as a cosmic orchestra!",
    },
  },
];

const KIDS_QUIZ = [
  {
    id: "q1",
    ka: {
      q: "ვინ დააარსა მსოფლიოში პირველი საჯარო საავადმყოფო IV საუკუნეში?",
      options: ["წმ. ბასილი დიდი", "პლატონი", "ალან ტიურინგი"],
      answer: 0,
      explain: "წმ. ბასილი დიდმა კესარიაში ააშენა „ბასილიადა“ — პირველი საჯარო საავადმყოფო ყველასთვის!",
    },
    en: {
      q: "Who founded the world's first public hospital in the 4th century?",
      options: ["St. Basil the Great", "Plato", "Alan Turing"],
      answer: 0,
      explain: "St. Basil built the 'Basiliad' in Caesarea — antiquity's first public hospital open to all!",
    },
  },
  {
    id: "q2",
    ka: {
      q: "რომელმა ბერმა აღმოაჩინა გენეტიკის კანონები მონასტრის ბაღში 28,000 ბარდის დარგვით?",
      options: ["იოანე პეტრიწი", "გრეგორ მენდელი", "სოკრატე"],
      answer: 1,
      explain: "გრეგორ მენდელმა ბრნოს მონასტრის ბაღში აღმოაჩინა მემკვიდრეობითობის კანონები!",
    },
    en: {
      q: "Which friar discovered the laws of genetics by growing 28,000 pea plants in his monastery garden?",
      options: ["Ioane Petritsi", "Gregor Mendel", "Socrates"],
      answer: 1,
      explain: "Gregor Mendel uncovered modern genetics through patient experiments in Brno!",
    },
  },
  {
    id: "q3",
    ka: {
      q: "რომელი ქართული აკადემია იყო ცნობილი როგორც „მეორე ათენი“ XII საუკუნეში?",
      options: ["გელათის აკადემია", "ალექსანდრია", "რომი"],
      answer: 0,
      explain: "დავით აღმაშენებლის მიერ დაარსებულ გელათის აკადემიაში ასწავლიდა დიდი ფილოსოფოსი იოანე პეტრიწი!",
    },
    en: {
      q: "Which 12th-century Georgian academy was famously called 'The Second Athens'?",
      options: ["Gelati Academy", "Alexandria", "Rome"],
      answer: 0,
      explain: "Founded by King David the Builder, Gelati Academy was home to philosopher Ioane Petritsi!",
    },
  },
  {
    id: "q4",
    ka: {
      q: "რომელი კომპოზიტორის მუსიკა გაიგზავნა NASA-ს კოსმოსურ ხომალდზე ქართულ „ჩაკრულოსთან“ ერთად?",
      options: ["იოჰან სებასტიან ბახი", "შოთა რუსთაველი", "არისტოტელე"],
      answer: 0,
      explain: "1977 წელს „ვოიაჯერის“ ოქროს ფირფიტაზე ბახის მუსიკა და ქართული „ჩაკრულო“ ერთად გაემგზავრნენ კოსმოსში!",
    },
    en: {
      q: "Whose music flew into interstellar space on NASA's Voyager Golden Record alongside Georgia's 'Chakrulo'?",
      options: ["Johann Sebastian Bach", "Shota Rustaveli", "Aristotle"],
      answer: 0,
      explain: "In 1977, Bach's music and Georgia's polyphonic 'Chakrulo' launched into deep space together!",
    },
  },
];

export function SimpleAtlasView() {
  const { lang, eraColors, setSimpleMode, setLens, selectNode } = useAtlas();
  const [selectedEra, setSelectedEra] = useState<EraId | "all">("all");
  const [activeStoryId, setActiveStoryId] = useState<string>("gen-1");
  const [readIds, setReadIds] = useState<string[]>(["gen-1"]);
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});

  const pickStory = (id: string) => {
    setActiveStoryId(id);
    setReadIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
    }
  };

  const toggleSpeak = (story: SimpleStory) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const text = `${story[lang].name}. ${story[lang].simple} ${story[lang].whyToday} ${story[lang].funFact}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === "ka" ? "ka-GE" : "en-US";
    utter.rate = 0.96;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    window.speechSynthesis.cancel();
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const filteredStories =
    selectedEra === "all"
      ? SIMPLE_STORIES
      : SIMPLE_STORIES.filter((s) => s.era === selectedEra);

  const activeStory =
    SIMPLE_STORIES.find((s) => s.id === activeStoryId) ?? SIMPLE_STORIES[0];

  const correctCount = KIDS_QUIZ.filter((q) => quizAnswers[q.id] === q[lang].answer).length;

  const openInFullAtlas = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  return (
    <div className="h-full w-full flex-1 overflow-y-auto bg-[var(--bg-canvas)] px-5 py-7 pb-24 md:px-10 md:py-9">
      <div className="mx-auto max-w-[1060px] space-y-8">
        {/* Friendly Welcome Banner */}
        <section className="flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono-num text-[11px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
              {lang === "ka"
                ? "მარტივი და საბავშვო რეჟიმი · რთული ტერმინების გარეშე"
                : "SIMPLE & KIDS MODE · ZERO JARGON"}
            </div>
            <h1 className="font-display mt-1 text-[32px] leading-[1.12] font-semibold text-[var(--text-primary)] md:text-[40px]">
              {lang === "ka"
                ? "როგორ უკავშირდება დიდი იდეები ერთმანეთს?"
                : "How Do Big Ideas Connect Across Time?"}
            </h1>
            <p className="mt-2 max-w-[60ch] text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {lang === "ka"
                ? "აირჩიე ერთ-ერთი ეპოქა ან გმირი ქვემოთ, წაიკითხე მისი ამბავი 20 წამში და ბოლოს შეამოწმე შენი თავი სახალისო ვიქტორინაში."
                : "Pick any era or hero below, read their story in 20 seconds, follow their connections, and test yourself in the fun quiz at the bottom."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="font-mono-num rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2 text-[12px] text-[var(--text-secondary)]">
              {lang === "ka" ? "წაკითხული:" : "Read:"} {readIds.length}/{SIMPLE_STORIES.length}
            </span>
            {readIds.length >= 3 && (
              <span className="font-mono-num rounded-[6px] border border-[var(--accent-border)] bg-[var(--accent-soft)] px-2.5 py-2 text-[11.5px] font-medium text-[var(--accent-bright)]">
                ★ {lang === "ka" ? "მკვლევარი" : "Explorer"}
              </span>
            )}
            {correctCount === KIDS_QUIZ.length && (
              <span className="font-mono-num rounded-[6px] border border-[#166960] bg-[#166960]/12 px-2.5 py-2 text-[11.5px] font-medium text-[#166960]">
                ★ {lang === "ka" ? "ვიქტორინის ჩემპიონი" : "Quiz Champion"}
              </span>
            )}
            <button
              type="button"
              onClick={() => setSimpleMode(false)}
              className="inline-flex h-[40px] shrink-0 cursor-pointer items-center justify-center rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 text-[13px] font-medium text-[var(--text-primary)] hover:bg-[var(--bg-elevated)]"
            >
              {lang === "ka" ? "სრული 90-კვანძიანი ატლასი →" : "Full 90-Node Atlas →"}
            </button>
          </div>
        </section>

        {/* Step 1: 5 Big Clear Era Doors */}
        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-[20px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ნაბიჯი 1 · აირჩიე ეპოქა" : "Step 1 · Pick an Era"}
            </h2>
            {selectedEra !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedEra("all")}
                className="cursor-pointer font-mono-num text-[11.5px] text-[var(--accent-bright)] hover:underline"
              >
                {lang === "ka" ? "მაჩვენე ხუთივე ეპოქა" : "Show all 5 eras"}
              </button>
            )}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {SIMPLE_ERAS.map((era) => {
              const active = selectedEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedEra(active ? "all" : era.id)}
                  className={[
                    "cursor-pointer rounded-[8px] border p-4 text-left transition",
                    active
                      ? "border-[var(--border-strong)] bg-[var(--bg-surface)] shadow-[0_6px_18px_rgba(20,19,17,0.08)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)]",
                  ].join(" ")}
                >
                  <span
                    className="mb-2 block h-2 w-8 rounded-[2px]"
                    style={{ background: eraColors[era.id] }}
                  />
                  <div className="text-[14px] font-semibold text-[var(--text-primary)]">
                    {era[lang].title}
                  </div>
                  <p className="mt-1 text-[12px] leading-snug text-[var(--text-secondary)]">
                    {era[lang].desc}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Step 2: Story Cards + Big Reading Spotlight */}
        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Left: Clean Clickable Story List */}
          <div>
            <h2 className="font-display mb-3 text-[20px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ნაბიჯი 2 · აირჩიე ამბავი" : "Step 2 · Pick a Story"} ({filteredStories.length})
            </h2>
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-1">
              {filteredStories.map((st) => {
                const active = st.id === activeStory.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => pickStory(st.id)}
                    className={[
                      "flex w-full cursor-pointer items-start gap-3 rounded-[8px] border p-3.5 text-left transition",
                      active
                        ? "border-[var(--accent)] bg-[var(--bg-surface)] shadow-[0_4px_14px_rgba(20,19,17,0.06)]"
                        : "border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-hover)]",
                    ].join(" ")}
                  >
                    <span
                      className="is-dot mt-1.5 h-3 w-3 shrink-0"
                      style={{ background: eraColors[st.era] }}
                    />
                    <div className="min-w-0">
                      <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                        {st.year} · {st[lang].role}
                      </div>
                      <div className="mt-0.5 text-[15px] font-semibold text-[var(--text-primary)]">
                        {st[lang].name}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Warm, Large-Print Story Card */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <article
              key={activeStory.id}
              className="anim-drawer-reveal rounded-[10px] border border-[var(--border-strong)] bg-[var(--bg-surface)] p-6 shadow-[0_12px_32px_rgba(20,19,17,0.07)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 font-mono-num text-[11px] text-[var(--text-muted)]">
                  <span
                    className="is-dot h-2.5 w-2.5"
                    style={{ background: eraColors[activeStory.era] }}
                  />
                  <span>{activeStory.year}</span>
                  <span>·</span>
                  <span>{activeStory[lang].role}</span>
                </div>
                <button
                  type="button"
                  onClick={() => toggleSpeak(activeStory)}
                  className={`cursor-pointer rounded-[6px] border px-3 py-1 font-mono-num text-[11.5px] font-medium transition ${
                    speaking
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--chrome-active-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--accent-border)]"
                  }`}
                >
                  {speaking
                    ? lang === "ka"
                      ? "■ გაჩერება"
                      : "■ Stop"
                    : lang === "ka"
                      ? "▶ წამიკითხე ხმამაღლა"
                      : "▶ Read Aloud"}
                </button>
              </div>

              <h3 className="font-display mt-2 text-[28px] leading-tight font-semibold text-[var(--text-primary)]">
                {activeStory[lang].name}
              </h3>

              <div className="mt-4 space-y-4">
                <div>
                  <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                    {lang === "ka" ? "მარტივად 20 წამში" : "IN 20 SECONDS"}
                  </div>
                  <p className="mt-1 text-[15.5px] leading-[1.7] text-[var(--text-primary)]">
                    {activeStory[lang].simple}
                  </p>
                </div>

                <div className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
                  <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "რატომ არის ეს დღესაც მნიშვნელოვანი?" : "WHY DOES IT MATTER TODAY?"}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.65] text-[var(--text-primary)]">
                    {activeStory[lang].whyToday}
                  </p>
                </div>

                <div className="rounded-[8px] border-l-3 border-[var(--accent)] bg-[var(--accent-soft)] p-4">
                  <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                    {lang === "ka" ? "იცოდი თუ არა?" : "FUN FACT"}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.6] text-[var(--text-primary)]">
                    {activeStory[lang].funFact}
                  </p>
                </div>

                {/* Clickable Connected Stories */}
                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <div className="mb-2 font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "ვისთან არის დაკავშირებული? (დააჭირე და გააგრძელე)" : "CONNECTED STORIES (CLICK TO JUMP)"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeStory.friends.map((fid) => {
                      const friend = SIMPLE_STORIES.find((s) => s.id === fid);
                      if (!friend) return null;
                      return (
                        <button
                          key={fid}
                          type="button"
                          onClick={() => pickStory(fid)}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3 py-1.5 text-[13px] font-medium text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-bright)]"
                        >
                          <span
                            className="is-dot h-2 w-2"
                            style={{ background: eraColors[friend.era] }}
                          />
                          {friend[lang].name.split("—")[0].trim()} →
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    type="button"
                    onClick={() => openInFullAtlas(activeStory.id)}
                    className="cursor-pointer font-mono-num text-[11.5px] font-medium text-[var(--text-secondary)] underline-offset-4 hover:text-[var(--accent-bright)] hover:underline"
                  >
                    {lang === "ka" ? "მეტის გაგება სრულ ატლასში →" : "Explore deeper in Full Atlas →"}
                  </button>
                </div>
              </div>
            </article>
          </div>
        </section>

        {/* Step 3: Fun Interactive Discovery Quiz */}
        <section className="rounded-[10px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
            <div>
              <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
                {lang === "ka" ? "ნაბიჯი 3 · გაიგე თამაშით" : "STEP 3 · FUN DISCOVERY QUIZ"}
              </div>
              <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
                {lang === "ka" ? "რამდენი საიდუმლო გამოიცანი?" : "How Many Mysteries Can You Solve?"}
              </h2>
            </div>
            <div className="font-mono-num rounded-[6px] border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--accent-bright)]">
              ★ {correctCount} / {KIDS_QUIZ.length}
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {KIDS_QUIZ.map((item, qIdx) => {
              const loc = item[lang];
              const picked = quizAnswers[item.id];
              const isAnswered = picked !== undefined;
              const isCorrect = picked === loc.answer;
              return (
                <div
                  key={item.id}
                  className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
                >
                  <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                    0{qIdx + 1} / 0{KIDS_QUIZ.length}
                  </div>
                  <div className="mt-1 text-[14.5px] font-semibold text-[var(--text-primary)]">
                    {loc.q}
                  </div>
                  <div className="mt-3 flex flex-col gap-1.5">
                    {loc.options.map((opt, idx) => {
                      const chosen = picked === idx;
                      const right = idx === loc.answer;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [item.id]: idx }))}
                          className={[
                            "cursor-pointer rounded-[6px] border px-3 py-2 text-left text-[13px] font-medium transition",
                            !isAnswered
                              ? "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-hover)]"
                              : right
                                ? "border-[#166960] bg-[#166960]/12 text-[#166960]"
                                : chosen
                                  ? "border-[var(--danger)] bg-[var(--danger-soft)] text-[var(--danger)]"
                                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] opacity-55",
                          ].join(" ")}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <p
                      className={`mt-2.5 text-[12.5px] leading-snug ${
                        isCorrect ? "text-[#166960]" : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {isCorrect ? (lang === "ka" ? "სწორია! " : "Correct! ") : ""}
                      {loc.explain}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
