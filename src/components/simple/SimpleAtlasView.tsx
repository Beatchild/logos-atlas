"use client";

import React, { useRef, useState } from "react";
import type { EraId } from "@/domain/types";
import { ScrollProgressHairline } from "@/components/ui/EditorialMotion";
import {
  AnimatedIdeaJourneyPlayer,
  DailyDiscoveryStrip,
} from "./AnimatedDiscoveryAndTours";
import { KidsFiveMinStoriesSection } from "./EthicsInstitutionsKidsViews";
import { ScholarPassportCertificate } from "./ScholarPassportCertificate";
import { KNOWLEDGE_GRAPH } from "@/data/knowledge";
import { NODE_ARTWORKS } from "@/data/knowledge/node-artworks";
import { useAtlas } from "@/state/AtlasContext";
import { BeginnerThesesSection } from "./BeginnerThesesSection";
import { BeginnerRoadmapAndFaq } from "./BeginnerRoadmapAndFaq";
import {
  DailyReflectionStrip,
  GeorgianMasterpiecesSection,
  GospelLivingExplorer,
} from "./GospelLivingSection";
import { FamilyDialoguesSection, HardQuestionsSection } from "./LivingCultureSection";
import { ChristianTraditionSection } from "./ChristianTraditionSection";
import { StudyTracksAndGlossarySection } from "./GrandChristianExpansion";
import { BiblicalPeopleSection } from "./LivingReferenceViews";
import { TeacherHubAndFamilyStoriesSection } from "./GeorgiaArtClassroomViews";
import { GuessAuthorAndApostlesSection } from "./ExhibitionAndLibraryViews";
import { GoldenQuotesTreasurySection } from "./BridgePowerTreasuryViews";
import { MasterpiecesWatchlistSection } from "./CivilizationVineCanonViews";
import { Encyclopedia100View } from "./Encyclopedia100View";
import {
  Georgia25SacredSitesView,
  MasterTimeline2000View,
} from "./Timeline2000AndSacred25Views";
import {
  LogosMasteryQuiz30View,
  SacredArt30GalleryView,
} from "./SacredArt30AndQuiz30Views";
import { CoreIdeasVisualExplainer } from "./CoreIdeasVisualExplainer";
import { IdeasGenealogyStoryboard } from "./IdeasGenealogyStoryboard";
import { MiniCourses7DayView } from "./MiniCourses7DayView";
import { LivingVerseMomentCard } from "./LivingVerseMomentCard";
import { DailyLectionaryCard } from "./DailyLectionaryCard";
import { AskAtlasResearchStudio } from "./AskAtlasResearchStudio";
import { PersonalJourneyDashboard } from "./PersonalJourneyDashboard";
import { PersonalStudyNotebookView } from "./PersonalStudyNotebookView";
import { GreatDebatesAndQuestionsView } from "./GreatDebatesAndQuestionsView";
import { AcademyFlashcardsView } from "./AcademyFlashcardsView";
import { EducatorAndShareStudioView } from "./EducatorAndShareStudioView";
import { QuoteArena100View } from "./QuoteArena100View";
import { CouncilsAndProphetsView } from "./CouncilsAndProphetsView";
import { WomenOfFaithAndCultureView } from "./WomenOfFaithAndCultureView";
import { RustaveliAndBiblicalCitiesView } from "./RustaveliAndBiblicalCitiesView";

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

interface OpeningBridge {
  id: string;
  fromId: string;
  toId: string;
  spanKa: string;
  spanEn: string;
  ka: { label: string; from: string; to: string; story: string };
  en: { label: string; from: string; to: string; story: string };
}

const OPENING_BRIDGES: OpeningBridge[] = [
  {
    id: "word-light",
    fromId: "gen-1",
    toId: "john-1",
    spanKa: "1,500 წელი",
    spanEn: "1,500 years",
    ka: {
      label: "სიტყვა და სინათლე",
      from: "დაბადება 1 (1400 ძვ.წ.)",
      to: "იოანე 1 (90 ახ.წ.)",
      story: "ბიბლიის პირველი სიტყვა „დასაბამად“ 1,500 წლის შემდეგ ზუსტად მეორდება იოანეს სახარებაში — ორი წიგნი ერთ დიდ ისტორიად იკვრება.",
    },
    en: {
      label: "Word & Light",
      from: "Genesis 1 (1400 BC)",
      to: "John 1 (90 AD)",
      story: "The Bible's very first phrase 'In the beginning' echoes word-for-word 1,500 years later in John's Gospel, linking two eras into one story.",
    },
  },
  {
    id: "athens-gelati",
    fromId: "plato",
    toId: "petritsi",
    spanKa: "1,500 წელი",
    spanEn: "1,500 years",
    ka: {
      label: "ათენი → გელათი",
      from: "პლატონი (380 ძვ.წ.)",
      to: "იოანე პეტრიწი (1120)",
      story: "ძველი საბერძნეთის აკადემიის იდეები XII საუკუნის საქართველოში, გელათის აკადემიაში გაცოცხლდა — სწორედ ამიტომ ეძახდნენ მას „მეორე ათენს“.",
    },
    en: {
      label: "Athens → Gelati",
      from: "Plato (380 BC)",
      to: "Ioane Petritsi (1120 AD)",
      story: "Ideas from Plato's ancient Athens came alive again at Georgia's Gelati Academy — earning it the name 'The Second Athens'.",
    },
  },
  {
    id: "music-space",
    fromId: "bach",
    toId: "kepler",
    spanKa: "პლანეტების ჰარმონია",
    spanEn: "Cosmic Harmony",
    ka: {
      label: "ვარსკვლავები და მუსიკა",
      from: "კეპლერი (1619)",
      to: "ბახი (1727)",
      story: "კეპლერმა პლანეტების მოძრაობაში მუსიკალური ჰარმონია დაინახა, ბახმა კი მათემატიკური ჰარმონია მუსიკად აქცია, რომელიც NASA-მ კოსმოსში გაგზავნა.",
    },
    en: {
      label: "Stars & Music",
      from: "Kepler (1619)",
      to: "Bach (1727)",
      story: "Kepler heard music in planetary orbits, while Bach turned mathematical harmony into music that NASA later sent into interstellar space.",
    },
  },
  {
    id: "think-yourself",
    fromId: "socrates",
    toId: "mamardashvili",
    spanKa: "2,400 წელი",
    spanEn: "2,400 years",
    ka: {
      label: "იფიქრე შენი თავით",
      from: "სოკრატე (400 ძვ.წ.)",
      to: "მამარდაშვილი (1984)",
      story: "სოკრატე ათენში, მამარდაშვილი კი თბილისში — 2,400 წლის დაშორებით ორივე ერთსა და იმავეს გვასწავლის: არასდროს შეწყვიტო საკუთარი თავით ფიქრი.",
    },
    en: {
      label: "Think for Yourself",
      from: "Socrates (400 BC)",
      to: "Mamardashvili (1984)",
      story: "2,400 years apart — Socrates in Athens and Mamardashvili in Tbilisi teach the same fearless lesson: always think for yourself.",
    },
  },
];

const ETERNAL_QUESTIONS = [
  {
    id: "friendship",
    ka: {
      q: "რა არის ნამდვილი მეგობრობა?",
      answers: [
        { era: "ot" as EraId, who: "იგავნი (950 ძვ.წ.)", text: "„მეგობარი ყოველ დროს მოყვარულია, ძმა კი გასაჭირისთვის იბადება.“" },
        { era: "antiquity" as EraId, who: "არისტოტელე (340 ძვ.წ.)", text: "„ნამდვილი მეგობრობა ერთი სულია ორ სხეულში — როცა მეგობარს სიკეთეს უსურვებ მხოლოდ მისივე გულისთვის.“" },
        { era: "nt" as EraId, who: "იოანე 15 (90 ახ.წ.)", text: "„იმაზე დიდი სიყვარული არავის აქვს, რომ სული დადოს თავისი მეგობრებისთვის.“" },
        { era: "patristic" as EraId, who: "შოთა რუსთაველი (1200)", text: "„ხამს მოყვარე მოყვრისათვის თავი ჭირსა არ დამრიდად, გული მისცეს გულისათვის, სიყვარული გზად და ხიდად.“" },
        { era: "modern" as EraId, who: "მამარდაშვილი (1984)", text: "„ნამდვილი მეგობარი ის არის, ვინც არ გიფარავს სიმართლეს და გეხმარება, უკეთესი გახდე.“" },
      ],
    },
    en: {
      q: "What is true friendship?",
      answers: [
        { era: "ot" as EraId, who: "Proverbs (950 BC)", text: "“A friend loves at all times, and a brother is born for a time of adversity.”" },
        { era: "antiquity" as EraId, who: "Aristotle (340 BC)", text: "“True friendship is a single soul dwelling in two bodies — wishing good for your friend for their own sake.”" },
        { era: "nt" as EraId, who: "John 15 (90 AD)", text: "“Greater love has no one than this: to lay down one's life for one's friends.”" },
        { era: "patristic" as EraId, who: "Shota Rustaveli (1200)", text: "“A true friend does not spare himself in hardship, giving heart for heart as road and bridge.”" },
        { era: "modern" as EraId, who: "Mamardashvili (1984)", text: "“A real friend never flatters you with illusions, but stands beside you in honesty.”" },
      ],
    },
  },
  {
    id: "freedom",
    ka: {
      q: "რა არის თავისუფლება?",
      answers: [
        { era: "ot" as EraId, who: "გამოსვლა (1300 ძვ.წ.)", text: "„მონობიდან გამოსვლა მხოლოდ პირველი ნაბიჯია — ნამდვილი თავისუფლება პასუხისმგებლობაა.“" },
        { era: "antiquity" as EraId, who: "სოკრატე (400 ძვ.წ.)", text: "„თავისუფალია ის, ვინც საკუთარი შიშებისა და ბრბოს აზრის მონა არ არის.“" },
        { era: "nt" as EraId, who: "იოანე 8:32 (90 ახ.წ.)", text: "„შეიცნობთ ჭეშმარიტებას და ჭეშმარიტება გაგათავისუფლებთ თქვენ.“" },
        { era: "patristic" as EraId, who: "გრიგოლ ნოსელი (379)", text: "„არავის აქვს უფლება სხვა ადამიანი იყიდოს ან დაიმონოს — ყველა თავისუფლად იბადება.“" },
        { era: "modern" as EraId, who: "ჰანა არენდტი (1958)", text: "„თავისუფლება არის ძალა, შეწყვიტო ძველი შეცდომა და დაიწყო სრულიად ახალი, კეთილი საქმე.“" },
      ],
    },
    en: {
      q: "What is real freedom?",
      answers: [
        { era: "ot" as EraId, who: "Exodus (1300 BC)", text: "“Leaving bondage is only step one — true freedom means caring for the vulnerable.”" },
        { era: "antiquity" as EraId, who: "Socrates (400 BC)", text: "“Free is the person who refuses to be ruled by fear or the pressure of the crowd.”" },
        { era: "nt" as EraId, who: "John 8:32 (90 AD)", text: "“You will know the truth, and the truth will set you free.”" },
        { era: "patristic" as EraId, who: "Gregory of Nyssa (379)", text: "“No one has the right to own another human being — every person is born free.”" },
        { era: "modern" as EraId, who: "Hannah Arendt (1958)", text: "“Freedom is the human power to interrupt old cycles and begin something genuinely new.”" },
      ],
    },
  },
  {
    id: "beauty",
    ka: {
      q: "რატომ არსებობს სილამაზე და მუსიკა?",
      answers: [
        { era: "ot" as EraId, who: "ფსალმუნები (1000 ძვ.წ.)", text: "„ცანი უთხრობენ ღვთის დიდებას — მთელი სამყარო ერთი დიდი საგალობელია.“" },
        { era: "antiquity" as EraId, who: "პლატონი (380 ძვ.წ.)", text: "„მშვენიერება არის ფანჯარა, რომელიც ადამიანს ყოველდღიურობიდან უმაღლესი სიკეთისკენ ახედებს.“" },
        { era: "nt" as EraId, who: "მათე 6 (70 ახ.წ.)", text: "„შეხედეთ ველის შროშანებს — მეფე სოლომონიც კი არ შემოსილა მათსავით ლამაზად.“" },
        { era: "patristic" as EraId, who: "იოანე დამასკელი (730)", text: "„ხელოვნება, ფერი და მუსიკა არ არის ზედმეტი — ისინი გვეხმარება უხილავი სიკეთის დანახვაში.“" },
        { era: "modern" as EraId, who: "ბახი & კეპლერი (1619–1750)", text: "„ვარსკვლავების ორბიტები და მუსიკის ნოტები ერთი და იმავე კოსმიური ჰარმონიის ენაა.“" },
      ],
    },
    en: {
      q: "Why do beauty and music exist?",
      answers: [
        { era: "ot" as EraId, who: "Psalms (1000 BC)", text: "“The heavens declare the glory of God — the whole universe is one grand song.”" },
        { era: "antiquity" as EraId, who: "Plato (380 BC)", text: "“Beauty is the window that lifts our eyes from ordinary routines toward the highest Good.”" },
        { era: "nt" as EraId, who: "Matthew 6 (70 AD)", text: "“Look at the wildflowers of the field — not even Solomon in all his splendor was dressed like one of these.”" },
        { era: "patristic" as EraId, who: "John of Damascus (730)", text: "“Color, painting, and song are not extras — they help our senses glimpse invisible beauty.”" },
        { era: "modern" as EraId, who: "Bach & Kepler (1619–1750)", text: "“Planetary orbits and musical harmony speak the exact same mathematical language.”" },
      ],
    },
  },
];

export function SimpleAtlasView() {
  const { lang, eraColors, setSimpleMode, setLens, selectNode } = useAtlas();
  const [selectedEra, setSelectedEra] = useState<EraId | "all">("all");
  const [activeStoryId, setActiveStoryId] = useState<string>("gen-1");
  const [readIds, setReadIds] = useState<string[]>(["gen-1"]);
  const [speaking, setSpeaking] = useState<boolean>(false);
  const [bridgeIdx, setBridgeIdx] = useState<number>(0);
  const [questionIdx, setQuestionIdx] = useState<number>(0);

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

  const activeBridge = OPENING_BRIDGES[bridgeIdx] ?? OPENING_BRIDGES[0];

  const [chapter, setChapter] = useState<
    "theses" | "gospel" | "tradition" | "stories" | "encyclopedia" | "museum" | "roadmap"
  >("theses");

  const openInFullAtlas = (id: string) => {
    setSimpleMode(false);
    setLens("atlas");
    selectNode(id);
  };

  // Deterministic "Daily Encounter" rotating cleanly across all 124 Atlas nodes by calendar day
  const daySeed = Math.floor(Date.now() / 86_400_000);
  const dailyNode = KNOWLEDGE_GRAPH.nodes[daySeed % KNOWLEDGE_GRAPH.nodes.length];
  const dailyArt = dailyNode ? NODE_ARTWORKS[dailyNode.id] : null;

  const CHAPTER_TABS = [
    { id: "theses", ka: "მთავარი იდეები", en: "Core Ideas" },
    { id: "gospel", ka: "იგავები", en: "Parables" },
    { id: "tradition", ka: "ტრადიცია", en: "Tradition" },
    { id: "stories", ka: "ამბები", en: "Stories" },
    { id: "encyclopedia", ka: "ენციკლოპედია და ქრონიკა", en: "Encyclopedia & Timeline" },
    { id: "museum", ka: "მუზეუმი და ვიქტორინა", en: "Museum & Quiz" },
    { id: "roadmap", ka: "კურსები და მარშრუტი", en: "Courses & Roadmap" },
  ] as const;

  const scrollRef = useRef<HTMLDivElement | null>(null);

  return (
    <div
      ref={scrollRef}
      className="h-full w-full flex-1 overflow-y-auto bg-[var(--bg-canvas)] px-5 pb-16 md:px-10"
    >
      <ScrollProgressHairline containerRef={scrollRef} />
      <div className="mx-auto max-w-[1100px] space-y-10 pt-8 md:pt-12">
        {/* Asymmetric Museum Editorial Hero (Zero Heavy Box, Seamless Light + Dark Theme) */}
        <section className="grid grid-cols-1 items-center gap-8 border-b border-[var(--border-hairline)] pb-10 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2.5 text-[11.5px] font-medium tracking-[0.06em] uppercase text-[var(--accent)]">
              <span>{lang === "ka" ? "3,500-წლიანი ცოცხალი ატლასი" : "3,500-Year Living Atlas"}</span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="font-mono-num text-[var(--text-muted)]">
                {lang === "ka" ? "ძვ.წ. 1400 — 2026" : "1400 BC — 2026"}
              </span>
            </div>

            <h1 className="font-serif mt-3.5 text-[32px] leading-[1.14] font-medium tracking-[-0.025em] text-[var(--text-primary)] md:text-[44px]">
              {lang === "ka"
                ? "ბიბლია, აზროვნება და ქართული მემკვიდრეობა ერთ სივრცეში"
                : "Scripture, Philosophy & Georgian Heritage in One Living Archive"}
            </h1>

            <p className="mt-4 max-w-xl text-[15px] leading-[1.7] text-[var(--text-secondary)]">
              {lang === "ka"
                ? "წაიკითხე სრული 66-წიგნიანი ქართული ბიბლია განმარტებებით, იკვლიე 338,733 პარალელი და აღმოაჩინე, როგორ ესაუბრება ათასწლეულების სიბრძნე დღევანდელობას."
                : "Read the complete 66-book Georgian Bible with commentary, explore 338,733 cross-references, and trace how three millennia of wisdom speak today."}
            </p>

            {/* Clean Human-Crafted Pill Actions */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setSimpleMode(false);
                  setLens("reading");
                }}
                className="btn-ed-primary"
              >
                {lang === "ka" ? "წაიკითხე ბიბლია" : "Read the Bible"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSimpleMode(false);
                  setLens("atlas");
                }}
                className="btn-ed-secondary"
              >
                {lang === "ka" ? "გახსენი ატლასი" : "Explore Atlas"}
              </button>
              <button
                type="button"
                onClick={() => setChapter("museum")}
                className="btn-ed-ghost"
              >
                {lang === "ka" ? "მუზეუმი და ვიქტორინა" : "Museum & Quiz"}
              </button>
            </div>

            {/* Quiet Hairline Stat Bar */}
            <div className="mt-8 grid grid-cols-2 gap-4 border-t border-[var(--border-hairline)] pt-5 sm:grid-cols-4">
              <div>
                <div className="font-mono-num text-lg font-medium text-[var(--text-primary)]">30,478</div>
                <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                  {lang === "ka" ? "ბიბლიის მუხლი" : "Bible verses"}
                </div>
              </div>
              <div>
                <div className="font-mono-num text-lg font-medium text-[var(--accent)]">338,733</div>
                <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                  {lang === "ka" ? "ბიბლიური პარალელი" : "Cross-references"}
                </div>
              </div>
              <div>
                <div className="font-mono-num text-lg font-medium text-[var(--text-primary)]">1,009</div>
                <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                  {lang === "ka" ? "მოაზროვნე" : "Thinkers"}
                </div>
              </div>
              <div>
                <div className="font-mono-num text-lg font-medium text-[var(--text-primary)]">150+</div>
                <div className="mt-0.5 text-[11.5px] text-[var(--text-muted)]">
                  {lang === "ka" ? "თავის განმარტება" : "Chapter notes"}
                </div>
              </div>
            </div>
          </div>

          {/* Right Museum Artwork Plate */}
          <figure className="lg:col-span-5">
            <div className="overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              <img
                src="/plates/kintsvisi-archangel.jpg"
                alt="Kintsvisi Archangel Fresco"
                className="aspect-[4/3] w-full object-cover object-center"
              />
            </div>
            <figcaption className="mt-2.5 flex items-center justify-between text-[11.5px] text-[var(--text-muted)]">
              <span>
                {lang === "ka"
                  ? "ყინწვისის მთავარანგელოზი · ფრესკა"
                  : "Kintsvisi Archangel · Fresco"}
              </span>
              <span className="font-mono-num">XIII ს.</span>
            </figcaption>
          </figure>
        </section>

        {/* Clean Underline Chapter Navigation (No Chunky Box Container) */}
        <nav
          aria-label={lang === "ka" ? "განყოფილებები" : "Sections"}
          className="no-scrollbar -mx-2 flex items-center gap-1 overflow-x-auto border-b border-[var(--border-hairline)] px-2"
        >
          {CHAPTER_TABS.map((t) => {
            const active = chapter === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setChapter(t.id)}
                className={`relative cursor-pointer whitespace-nowrap px-3.5 pb-3 pt-1 text-[13.5px] transition-colors ${
                  active
                    ? "font-medium text-[var(--text-primary)]"
                    : "text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                }`}
              >
                {t[lang]}
                {active && (
                  <span className="absolute inset-x-3 bottom-0 h-[2px] bg-[var(--accent)]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Unified Borderless 2-Column Editorial Strip: Daily Passage + Daily Encounter */}
        <section className="grid grid-cols-1 gap-8 border-b border-[var(--border-hairline)] pb-9 md:grid-cols-12 md:gap-0 md:divide-x md:divide-[var(--border-hairline)]">
          <div className="md:col-span-7 md:pr-8">
            <LivingVerseMomentCard />
          </div>

          {dailyNode && (
            <div className="flex flex-col justify-between gap-4 md:col-span-5 md:pl-8">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.06em] uppercase text-[var(--accent)]">
                    {lang === "ka" ? "დღის შეხვედრა" : "Daily Encounter"}
                  </span>
                  <span className="font-mono-num text-[11px] text-[var(--text-muted)]">
                    {dailyNode.year}
                  </span>
                </div>

                <div className="mt-3 flex items-start gap-3.5">
                  {dailyArt && (
                    <img
                      src={dailyArt.src}
                      alt={dailyNode[lang].name}
                      style={{ objectPosition: dailyArt.objectPosition ?? "center 20%" }}
                      className="h-14 w-14 shrink-0 rounded-md border border-[var(--border-hairline)] object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <h3 className="font-serif text-[18px] font-medium leading-snug text-[var(--text-primary)]">
                      {dailyNode[lang].name}
                    </h3>
                    <p className="mt-1 text-[13px] leading-relaxed text-[var(--text-secondary)]">
                      {dailyNode[lang].subtitle}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openInFullAtlas(dailyNode.id)}
                  className="btn-ed-chip"
                >
                  {lang === "ka" ? "იხილე ატლასში" : "Inspect in Atlas"}
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Real-Time Daily Lectionary & Saints Calendar (v12.5) */}
        <DailyLectionaryCard />

        {/* Grounded Cross-Corpus Research Assistant — "Ask the Atlas" (v13.0) */}
        <AskAtlasResearchStudio />

        {/* Chapter 1: Visual 3-Part Core Ideas Explainer + Ideas Genealogy Storyboard + Great Debates + 12 Core Theses */}
        {chapter === "theses" && (
          <div className="space-y-10">
            <CoreIdeasVisualExplainer />
            <GreatDebatesAndQuestionsView />
            <IdeasGenealogyStoryboard />
            <BeginnerThesesSection compact />
            <DailyReflectionStrip />
          </div>
        )}

        {/* Chapter 2: 7 Gospel Parables, 10 Phrases in Context, Everyday Idioms, & Lord's Prayer */}
        {chapter === "gospel" && <GospelLivingExplorer />}

        {/* Chapter 2b: Living Christian Tradition (Liturgy, Nicene Creed, Feasts, Beatitudes, 7 Mysteries, Desert Fathers) */}
        {chapter === "tradition" && <ChristianTraditionSection />}

        {/* Chapter 3: 5 Eras + 16 Stories + 5 Georgian Heritage Masterpieces */}
        {chapter === "stories" && (
          <div className="space-y-9">
            {/* Interactive Opening Plate */}
            <section id="simple-bridge" className="border-b border-[var(--border-hairline)] pb-8">
          <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
            <h2 className="font-display text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka"
                ? "ორი საუკუნის შეხვედრა"
                : "Where Two Centuries Meet"}
            </h2>

            <div className="flex flex-wrap gap-x-5 gap-y-2">
              {OPENING_BRIDGES.map((b, idx) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setBridgeIdx(idx)}
                  className={[
                    "cursor-pointer border-b-2 pb-1 text-[12.5px] transition",
                    bridgeIdx === idx
                      ? "border-[var(--accent)] font-semibold text-[var(--text-primary)]"
                      : "border-transparent text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  <span className="font-mono-num mr-1 text-[10.5px] text-[var(--text-muted)]">0{idx + 1}</span>
                  {b[lang].label}
                </button>
              ))}
            </div>
          </div>

          <div
            key={activeBridge.id}
            className="anim-drawer-reveal grid items-center gap-6 border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:grid-cols-[1.1fr_0.9fr] md:p-6"
          >
            {/* Clean Engraved 2-Node Ink Bridge */}
            <div>
              <svg viewBox="0 0 420 112" className="h-[104px] w-full" role="img" aria-label={activeBridge[lang].label}>
                <line x1="56" y1="74" x2="364" y2="74" stroke="var(--border-hairline)" strokeWidth="1" strokeDasharray="3 4" />
                <path
                  d="M 56 74 Q 210 4 364 74"
                  pathLength={1}
                  fill="none"
                  stroke="var(--accent)"
                  strokeWidth="2.4"
                  className="anim-chord-ink"
                />
                <text x="210" y="28" textAnchor="middle" fill="var(--accent-bright)" fontSize="11" fontWeight="600" fontFamily="var(--font-mono)">
                  {lang === "ka" ? activeBridge.spanKa : activeBridge.spanEn}
                </text>

                <circle cx="56" cy="74" r="5.5" fill="var(--chrome-active-bg)" stroke="var(--bg-surface)" strokeWidth="2" />
                <text x="56" y="99" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
                  {activeBridge[lang].from}
                </text>

                <circle cx="364" cy="74" r="5.5" fill="var(--accent)" stroke="var(--bg-surface)" strokeWidth="2" />
                <text x="364" y="99" textAnchor="middle" fill="var(--text-primary)" fontSize="11.5" fontWeight="600" fontFamily="var(--font-sans)">
                  {activeBridge[lang].to}
                </text>
              </svg>
            </div>

            {/* Plain-Language Bridge Explanation & 1-Click Jump */}
            <div className="space-y-3.5">
              <p className="text-[15px] leading-[1.7] text-[var(--text-primary)]">
                {activeBridge[lang].story}
              </p>
              <div className="flex flex-wrap gap-4 text-[13px]">
                <button
                  type="button"
                  onClick={() => pickStory(activeBridge.fromId)}
                  className="cursor-pointer border-b border-[var(--border-strong)] pb-0.5 font-medium text-[var(--text-primary)] hover:text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "პირველი ამბავი →" : "First Story →"}
                </button>
                <button
                  type="button"
                  onClick={() => pickStory(activeBridge.toId)}
                  className="cursor-pointer border-b border-[var(--accent)] pb-0.5 font-medium text-[var(--accent-bright)]"
                >
                  {lang === "ka" ? "მეორე ამბავი →" : "Second Story →"}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Clean Numbered Horizontal Era Index */}
        <DailyDiscoveryStrip />
        <AnimatedIdeaJourneyPlayer />
        <KidsFiveMinStoriesSection />
        <ScholarPassportCertificate />

        <section id="simple-eras" className="scroll-mt-8 border-b border-[var(--border-hairline)] pb-6">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="font-display text-[20px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ხუთი ეპოქა" : "Five Eras"}
            </h2>
            {selectedEra !== "all" && (
              <button
                type="button"
                onClick={() => setSelectedEra("all")}
                className="cursor-pointer font-mono-num text-[11.5px] text-[var(--accent-bright)] hover:underline"
              >
                {lang === "ka" ? "ყველა ეპოქა" : "All eras"}
              </button>
            )}
          </div>
          <div className="grid divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)] lg:grid-cols-5 lg:divide-x lg:divide-y-0">
            {SIMPLE_ERAS.map((era) => {
              const active = selectedEra === era.id;
              return (
                <button
                  key={era.id}
                  type="button"
                  onClick={() => setSelectedEra(active ? "all" : era.id)}
                  className={[
                    "cursor-pointer p-3.5 text-left transition",
                    active
                      ? "bg-[var(--bg-surface)]"
                      : "hover:bg-[var(--bg-surface)]/60",
                  ].join(" ")}
                >
                  <span
                    className="mb-2 block h-[2px] w-7"
                    style={{ background: eraColors[era.id] }}
                  />
                  <div className={`text-[13.5px] ${active ? "font-semibold text-[var(--accent-bright)]" : "font-medium text-[var(--text-primary)]"}`}>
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

        {/* Step 2: Zero-Chrome Hairline Story Index + Editorial Reading Sheet */}
        <section id="simple-stories" className="scroll-mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          {/* Left: Zero-Chrome Hairline Story List (Awwwards-style hover arrow reveal) */}
          <div>
            <h2 className="font-display mb-3 text-[22px] font-semibold text-[var(--text-primary)]">
              {lang === "ka" ? "ამბები და მოაზროვნეები" : "Stories & Thinkers"}{" "}
              <span className="font-mono-num text-[13px] font-normal text-[var(--text-muted)]">
                ({filteredStories.length})
              </span>
            </h2>
            <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)] bg-[var(--bg-surface)]">
              {filteredStories.map((st) => {
                const active = st.id === activeStory.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    onClick={() => pickStory(st.id)}
                    className={[
                      "group flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition",
                      active
                        ? "bg-[var(--bg-canvas)]"
                        : "hover:bg-[var(--bg-canvas)]/60",
                    ].join(" ")}
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <span
                        className="mt-1.5 h-2 w-2 shrink-0 rounded-[1px]"
                        style={{ background: eraColors[st.era] }}
                      />
                      <div className="min-w-0">
                        <div className="font-mono-num text-[10.5px] text-[var(--text-muted)]">
                          {st.year} · {st[lang].role}
                        </div>
                        <div
                          className={`mt-0.5 text-[14.5px] leading-snug transition-transform duration-200 group-hover:translate-x-1 ${
                            active
                              ? "font-semibold text-[var(--text-primary)]"
                              : "font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                          }`}
                        >
                          {st[lang].name}
                        </div>
                      </div>
                    </div>
                    <span
                      className={`font-mono-num shrink-0 text-[12px] transition-opacity ${
                        active
                          ? "text-[var(--accent-bright)] opacity-100"
                          : "text-[var(--text-muted)] opacity-0 group-hover:opacity-100"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Calm Editorial Book Sheet (zero heavy drop shadows, zero nested boxes) */}
          <div className="lg:sticky lg:top-6 lg:self-start">
            <article
              key={activeStory.id}
              className="anim-drawer-reveal border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:p-7"
            >
              {NODE_ARTWORKS[activeStory.id] && (
                <figure className="mb-5">
                  <div className="overflow-hidden rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)]">
                    <img
                      src={NODE_ARTWORKS[activeStory.id].src}
                      alt={lang === "ka" ? NODE_ARTWORKS[activeStory.id].titleKa : NODE_ARTWORKS[activeStory.id].titleEn}
                      style={{ objectPosition: NODE_ARTWORKS[activeStory.id].objectPosition ?? "center 22%" }}
                      className="aspect-[16/9] w-full object-cover"
                    />
                  </div>
                  <figcaption className="mt-1.5 flex items-baseline justify-between gap-2 text-[11px] text-[var(--text-muted)]">
                    <span>
                      {lang === "ka" ? NODE_ARTWORKS[activeStory.id].titleKa : NODE_ARTWORKS[activeStory.id].titleEn}
                    </span>
                    <span className="shrink-0 font-mono-num text-[10px]">
                      {lang === "ka" ? NODE_ARTWORKS[activeStory.id].creditKa : NODE_ARTWORKS[activeStory.id].creditEn}
                    </span>
                  </figcaption>
                </figure>
              )}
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

                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--text-muted)] uppercase">
                    {lang === "ka" ? "რატომ არის ეს დღესაც მნიშვნელოვანი?" : "WHY DOES IT MATTER TODAY?"}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.68] text-[var(--text-secondary)]">
                    {activeStory[lang].whyToday}
                  </p>
                </div>

                <div className="border-t border-[var(--border-hairline)] pt-4">
                  <div className="font-mono-num text-[10.5px] tracking-[0.08em] text-[var(--accent-bright)] uppercase">
                    {lang === "ka" ? "იცოდი თუ არა?" : "DID YOU KNOW?"}
                  </div>
                  <p className="mt-1 text-[14px] leading-[1.65] text-[var(--text-primary)]">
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
            <BiblicalPeopleSection />
            <GuessAuthorAndApostlesSection />
            <GeorgianMasterpiecesSection />
          </div>
        )}

        {/* Chapter 4: 5-Step Reading Roadmap, Curated Study Tracks, Glossary, Hard Questions & Eternal Questions */}
        {chapter === "roadmap" && (
          <div className="space-y-10">
            <PersonalJourneyDashboard />
            <PersonalStudyNotebookView />
            <MiniCourses7DayView />
            <AcademyFlashcardsView />
            <EducatorAndShareStudioView />
            <StudyTracksAndGlossarySection />
            <TeacherHubAndFamilyStoriesSection />
            <GoldenQuotesTreasurySection />
            <MasterpiecesWatchlistSection />
            <HardQuestionsSection />
            <FamilyDialoguesSection />
            <BeginnerRoadmapAndFaq section="all" />

            <section className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <div className="mb-4 flex flex-col justify-between gap-3 border-b border-[var(--border-hairline)] pb-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono-num text-[10.5px] tracking-[0.1em] text-[var(--accent-bright)] uppercase">
                {lang === "ka"
                  ? "ერთი კითხვა · 5 ეპოქის პასუხი"
                  : "ONE ETERNAL QUESTION · 5 ANSWERS ACROSS 3,500 YEARS"}
              </div>
              <h2 className="font-display mt-1 text-[24px] font-semibold text-[var(--text-primary)]">
                {ETERNAL_QUESTIONS[questionIdx][lang].q}
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {ETERNAL_QUESTIONS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setQuestionIdx(idx)}
                  className={[
                    "cursor-pointer rounded-[6px] border px-3 py-1.5 text-[12px] font-medium transition",
                    questionIdx === idx
                      ? "border-[var(--border-strong)] bg-[var(--chrome-active-bg)] text-[var(--chrome-active-ink)]"
                      : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)] hover:text-[var(--text-primary)]",
                  ].join(" ")}
                >
                  {item[lang].q}
                </button>
              ))}
            </div>
          </div>

          <div
            key={ETERNAL_QUESTIONS[questionIdx].id}
            className="anim-drawer-reveal grid gap-3 sm:grid-cols-2 lg:grid-cols-5"
          >
            {ETERNAL_QUESTIONS[questionIdx][lang].answers.map((ans, idx) => (
              <div
                key={idx}
                className="flex flex-col rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5"
              >
                <span
                  className="mb-2 block h-1.5 w-7 rounded-[2px]"
                  style={{ background: eraColors[ans.era] }}
                />
                <div className="font-mono-num text-[10.5px] font-semibold text-[var(--text-primary)]">
                  {ans.who}
                </div>
                <p className="mt-1.5 text-[12.5px] leading-[1.6] text-[var(--text-secondary)]">
                  {ans.text}
                </p>
              </div>
            ))}
          </div>
        </section>
          </div>
        )}

        {/* Chapter 5: Grand 100-Concept Encyclopedia, 2,000-Year Master Timeline, 19 Councils & 32 Prophets/Apostles */}
        {chapter === "encyclopedia" && (
          <div className="space-y-10">
            <Encyclopedia100View />
            <MasterTimeline2000View />
            <CouncilsAndProphetsView />
            <WomenOfFaithAndCultureView />
            <RustaveliAndBiblicalCitiesView />
          </div>
        )}

        {/* Chapter 6: 25 Sacred Centers, 30 Masterpieces Gallery & LOGOS Academy Quiz */}
        {chapter === "museum" && (
          <div className="space-y-8">
            <SacredArt30GalleryView />
            <Georgia25SacredSitesView />
            <QuoteArena100View />
            <LogosMasteryQuiz30View />
          </div>
        )}
      </div>
    </div>
  );
}
