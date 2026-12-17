"use client";

import React, { useMemo, useState } from "react";
import { KNOWLEDGE_GRAPH, NODE_BY_ID } from "@/data/knowledge";
import { useAtlas } from "@/state/AtlasContext";

export interface ThinkerDuelRound {
  id: string;
  questionKa: string;
  questionEn: string;
  leftReplyKa: string;
  leftReplyEn: string;
  rightReplyKa: string;
  rightReplyEn: string;
  synthesisKa: string;
  synthesisEn: string;
}

export interface ThinkerDuelEntry {
  id: string;
  leftNodeId: string;
  rightNodeId: string;
  ka: { title: string; leftName: string; rightName: string; eraGap: string };
  en: { title: string; leftName: string; rightName: string; eraGap: string };
  rounds: ThinkerDuelRound[];
}

export const THINKER_DUELS: ThinkerDuelEntry[] = [
  {
    id: "plato-petritsi",
    leftNodeId: "plato",
    rightNodeId: "petritsi",
    ka: { title: "პლატონი ↔ იოანე პეტრიწი", leftName: "პლატონი (ძვ.წ. IV ს.)", rightName: "იოანე პეტრიწი (XII ს., გელათი)", eraGap: "1,500 წელი" },
    en: { title: "Plato ↔ Ioane Petritsi", leftName: "Plato (4th c. BC)", rightName: "Ioane Petritsi (12th c., Gelati)", eraGap: "1,500 Years" },
    rounds: [
      {
        id: "one",
        questionKa: "რა არის სამყაროს უმაღლესი წყარო?",
        questionEn: "What is the ultimate source of reality?",
        leftReplyKa: "„სიკეთის იდეა — როგორც მზე, რომელიც არა მხოლოდ ანათებს, არამედ არსებობას ანიჭებს ყველაფერს.“",
        leftReplyEn: "'The Form of the Good—like the Sun, giving both light and being to all things.'",
        rightReplyKa: "„დიახ, პლატონ — მაგრამ გელათში ვიცით, რომ ეს ‚პირველი ერთი‘ ცივი აბსტრაქცია კი არა, ცოცხალი და მოყვარული შემოქმედია.“",
        rightReplyEn: "'Yes, Plato—yet at Gelati we know that this First One is not a cold abstraction, but a living, loving Creator.'",
        synthesisKa: "პეტრიწმა ქართულ ენაზე აჩვენა, რომ ბერძნული გონება და ქრისტიანული გამოცხადება ერთმანეთს კი არ ებრძვის, არამედ აღრმავებს.",
        synthesisEn: "Petritsi showed in Georgian that Greek philosophy and Christian revelation deepen rather than cancel each other.",
      },
      {
        id: "evil",
        questionKa: "საიდან ჩნდება ბოროტება?",
        questionEn: "Where does evil come from?",
        leftReplyKa: "„ადამიანი ბოროტებას უმეცრებით სჩადის — ვინც ჭეშმარიტად იცის სიკეთე, მას აირჩევს.“",
        leftReplyEn: "'People do wrong out of ignorance—to truly know the good is to choose it.'",
        rightReplyKa: "„ბოროტებას საკუთარი არსება არ აქვს — იგი სიკეთის ნაკლებობა და თავისუფალი ნების არასწორი მიმართულებაა.“",
        rightReplyEn: "'Evil has no substance of its own—it is a privation of goodness and a misdirection of freedom.'",
        synthesisKa: "სწორედ ამ დიალოგიდან იბადება რუსთაველის სტრიქონი: „ბოროტსა სძლია კეთილმან, არსება მისი გრძელია“.",
        synthesisEn: "From this exact synthesis emerges Rustaveli's famous line: 'Good conquers evil; its essence endures.'",
      },
      {
        id: "language",
        questionKa: "შეუძლია თუ არა ფილოსოფიას ყველა ენაზე საუბარი?",
        questionEn: "Can philosophy speak in every language?",
        leftReplyKa: "„აზრი ბგერაზე მაღლა დგას — დიალოგი სულის შინაგანი საუბარია საკუთარ თავთან.“",
        leftReplyEn: "'Thought stands above mere sound—dialogue is the soul's inner conversation with itself.'",
        rightReplyKa: "„ამიტომაც შევქმენი ქართული ფილოსოფიური ტერმინოლოგია, რათა ქართული ენა ათენის ტოლი მეცნიერების ენა ყოფილიყო.“",
        rightReplyEn: "'That is why I forged Georgian philosophical terminology—so Georgian could stand as an equal language of science and thought.'",
        synthesisKa: "გელათის აკადემიამ ქართული ენა მსოფლიო ფილოსოფიის სრულუფლებიან ენად აქცია.",
        synthesisEn: "Gelati Academy established classical Georgian as a full-fledged philosophical language.",
      },
    ],
  },
  {
    id: "socrates-paul",
    leftNodeId: "socrates",
    rightNodeId: "paul-athens",
    ka: { title: "სოკრატე ↔ პავლე ათენში", leftName: "სოკრატე (ძვ.წ. V ს.)", rightName: "პავლე მოციქული (I ს.)", eraGap: "450 წელი" },
    en: { title: "Socrates ↔ Paul at Athens", leftName: "Socrates (5th c. BC)", rightName: "Apostle Paul (1st c. AD)", eraGap: "450 Years" },
    rounds: [
      {
        id: "conscience",
        questionKa: "რატომ არ უნდა ვუღალატოთ სინდისს?",
        questionEn: "Why must we never betray conscience?",
        leftReplyKa: "„სჯობს უსამართლობა დაითმინო, ვიდრე თავად ჩაიდინო უსამართლობა — დაუმორჩილებელი სინდისი სულს იცავს.“",
        leftReplyEn: "'It is better to suffer wrong than to do wrong—an honest conscience guards the soul.'",
        rightReplyKa: "„სინდისი ყველა ადამიანის გულში დაწერილი კანონია — და სწორედ სიყვარული აძლევს მას ძალას, არ დანებდეს.“",
        rightReplyEn: "'Conscience is the law written on every human heart—and love gives it the courage to endure.'",
        synthesisKa: "ორივემ საკუთარი სიცოცხლით დაამტკიცა, რომ შინაგანი სიმართლე ძალაუფლებაზე ძლიერია.",
        synthesisEn: "Both proved with their lives that inner truth outlasts political power.",
      },
      {
        id: "unknown-god",
        questionKa: "შეიძლება თუ არა გონებით ღმერთის ძიება?",
        questionEn: "Can reason search for the divine?",
        leftReplyKa: "„მე ვიცი, რომ არაფერი ვიცი — მაგრამ სწორედ ეს თავმდაბლობაა ჭეშმარიტების ძიების დასაწყისი.“",
        leftReplyEn: "'I know that I know nothing—and that humility is the beginning of genuine inquiry.'",
        rightReplyKa: "„ათენში თქვენს ‚უცნობ ღმერთს‘ ვხედავ — ადამიანი შექმნილია იმისთვის, რომ ეძებოს და იპოვოს ის, ვინც შორს არ არის.“",
        rightReplyEn: "'In Athens I honor your altar to the Unknown God—humanity is made to seek and find One who is never far away.'",
        synthesisKa: "სოკრატული თავმდაბლობა და პავლეს არეოპაგის სიტყვა ერთი ხიდის ორი მხარეა.",
        synthesisEn: "Socratic humility and Paul's Areopagus speech form two arches of the same bridge.",
      },
      {
        id: "death",
        questionKa: "რატომ არ ეშინია ბრძენს სიკვდილის?",
        questionEn: "Why need we not be ruled by fear of death?",
        leftReplyKa: "„კარგ ადამიანს ვერავითარი ბოროტება ვერ დაემართება ვერც სიცოცხლეში და ვერც სიკვდილის შემდეგ.“",
        leftReplyEn: "'No true harm can come to a good person, either in life or after death.'",
        rightReplyKa: "„სიკვდილო, სად არის შენი ნესტარი? სიყვარული სიკვდილზე ძლიერია და არასოდეს მთავრდება.“",
        rightReplyEn: "'O death, where is your sting? Love is stronger than death and never ends.'",
        synthesisKa: "შიშისგან გათავისუფლება ორივე ტრადიციაში ნამდვილი თავისუფლების საზომია.",
        synthesisEn: "Freedom from fear marks true human maturity in both traditions.",
      },
    ],
  },
  {
    id: "nietzsche-dostoevsky",
    leftNodeId: "nietzsche",
    rightNodeId: "dostoevsky",
    ka: { title: "ნიცშე ↔ დოსტოევსკი", leftName: "ფრიდრიხ ნიცშე (XIX ს.)", rightName: "ფიოდორ დოსტოევსკი (XIX ს.)", eraGap: "თანამედროვეები" },
    en: { title: "Nietzsche ↔ Dostoevsky", leftName: "Friedrich Nietzsche (19th c.)", rightName: "Fyodor Dostoevsky (19th c.)", eraGap: "Contemporaries" },
    rounds: [
      {
        id: "compassion",
        questionKa: "თანაგრძნობა სისუსტეა თუ ძალა?",
        questionEn: "Is compassion weakness or strength?",
        leftReplyKa: "„მეშინია, რომ სიბრალული ადამიანს ასუსტებს და დიადი შემოქმედებითი ნების ნაცვლად პასიურობას ზრდის.“",
        leftReplyEn: "'I fear pity weakens humanity and replaces creative strength with passive resignation.'",
        rightReplyKa: "„ნამდვილი თანაგრძნობა ყველაზე დიდი გამბედაობაა — ადამიანი, რომელიც სხვის ტკივილს იზიარებს, საკუთარ ეგოს ამარცხებს.“",
        rightReplyEn: "'Active compassion demands the highest courage—overcoming ego to carry another's pain.'",
        synthesisKa: "ნიცშემ თავად აღიარა, რომ დოსტოევსკი ერთადერთი ფსიქოლოგი იყო, ვისგანაც რამე ისწავლა.",
        synthesisEn: "Nietzsche himself called Dostoevsky the only psychologist from whom he had something to learn.",
      },
      {
        id: "freedom",
        questionKa: "რა ხდება, თუ ღმერთი არ არსებობს?",
        questionEn: "What happens to ethics without transcendence?",
        leftReplyKa: "„ადამიანმა თავად უნდა შექმნას ახალი ღირებულებები, რათა ნიჰილიზმმა არ შთანთქას.“",
        leftReplyEn: "'Humanity must forge its own values or be swallowed by nihilism.'",
        rightReplyKa: "„თუ უმაღლესი აზრი არ არსებობს, ძლიერი სუსტს გაანადგურებს — ამიტომაა თავისუფლება სიყვარულის გარეშე სახიფათო.“",
        rightReplyEn: "'Without transcendent dignity, the strong crush the weak—freedom without love devours itself.'",
        synthesisKa: "XX საუკუნის ტოტალიტარიზმმა ორივეს გაფრთხილება მწვავედ აქტუალური გახადა.",
        synthesisEn: "20th-century totalitarianism proved both thinkers' warnings prophetically urgent.",
      },
      {
        id: "beauty",
        questionKa: "შეუძლია თუ არა სილამაზეს ადამიანის გადარჩენა?",
        questionEn: "Can beauty save the human spirit?",
        leftReplyKa: "„ხელოვნებისა და მუსიკის გარეშე ცხოვრება შეცდომა იქნებოდა.“",
        leftReplyEn: "'Without music and art, life would be a mistake.'",
        rightReplyKa: "„სილამაზე გადაარჩენს სამყაროს — მაგრამ არა მხოლოდ გარეგნული, არამედ სიკეთითა და სიმართლით გაბრწყინებული სილამაზე.“",
        rightReplyEn: "'Beauty will save the world—not cosmetic beauty, but beauty radiant with goodness and truth.'",
        synthesisKa: "ორივე ხედავს, რომ ადამიანი მხოლოდ ციფრებით ვერ ცოცხლობს — მას სილამაზე და აზრი სჭირდება.",
        synthesisEn: "Both recognize that humans cannot live by calculation alone—we require beauty and meaning.",
      },
    ],
  },
  {
    id: "maximus-mamardashvili",
    leftNodeId: "maximus",
    rightNodeId: "mamardashvili",
    ka: { title: "წმ. მაქსიმე ↔ მერაბ მამარდაშვილი", leftName: "მაქსიმე აღმსარებელი (VII ს.)", rightName: "მერაბ მამარდაშვილი (XX ს.)", eraGap: "1,300 წელი" },
    en: { title: "St. Maximus ↔ Merab Mamardashvili", leftName: "Maximus the Confessor (7th c.)", rightName: "Merab Mamardashvili (20th c.)", eraGap: "1,300 Years" },
    rounds: [
      {
        id: "effort",
        questionKa: "როგორ ხდება ადამიანი ნამდვილად ადამიანი?",
        questionEn: "How does a person truly become human?",
        leftReplyKa: "„ადამიანი ყოველდღე თავისუფალი ნებით აერთიანებს დაყოფილ სამყაროს — ეს შინაგანი ღვაწლია.“",
        leftReplyEn: "'Through daily free effort, the human person heals divisions within self and cosmos.'",
        rightReplyKa: "„ადამიანად არ იბადებიან ერთხელ და სამუდამოდ — ადამიანი ხარ მხოლოდ იმ წამს, როცა აზროვნებისა და სინდისის ძალისხმევას წევ.“",
        rightReplyEn: "'Humanity is not an automatic possession—it exists only in the active effort of thought and conscience.'",
        synthesisKa: "ორივე ქართულ მიწასთან დაკავშირებული მოაზროვნე (მაქსიმე ცაგერში განისვენებს) ადამიანს ცოცხალ შინაგან ძალისხმევად აღწერს.",
        synthesisEn: "Both thinkers linked to Georgia (St. Maximus rests in Tsageri) define humanity as awake, active inner effort.",
      },
      {
        id: "freedom-truth",
        questionKa: "რატომ ეშინიათ ადამიანებს თავისუფლების?",
        questionEn: "Why do people fear real freedom?",
        leftReplyKa: "„რადგან თავისუფლება ნიშნავს სიყვარულზე პასუხისმგებლობას და ეგოიზმის დათმობას.“",
        leftReplyEn: "'Because true freedom means surrendering egoism and accepting responsibility to love.'",
        rightReplyKa: "„რადგან თავისუფალი აზროვნება არ გაძლევს საშუალებას, შენი შეცდომა სხვას ან სისტემას გადააბრალო.“",
        rightReplyEn: "'Because free thought removes the comfort of blaming the crowd or the system for your own choices.'",
        synthesisKa: "პასუხისმგებლობა თავისუფლების ტვირთი კი არა, მისი ფრთებია.",
        synthesisEn: "Personal responsibility is not the burden of freedom—it is its wings.",
      },
      {
        id: "dialogue",
        questionKa: "რა არის ჭეშმარიტი კულტურა?",
        questionEn: "What is authentic culture?",
        leftReplyKa: "„კულტურა არის მატერიალური სამყაროს ფერისცვალება სიყვარულით.“",
        leftReplyEn: "'Culture is the transfiguration of the material world through love.'",
        rightReplyKa: "„კულტურა არის სივრცე, სადაც ადამიანებს შეუძლიათ ერთმანეთის გაგება ძალადობის გარეშე.“",
        rightReplyEn: "'Culture is the shared space where human beings can understand one another without violence.'",
        synthesisKa: "კულტურა ადამიანურობის საერთო სახლია.",
        synthesisEn: "Culture is the shared home where human dignity stays visible.",
      },
    ],
  },
  {
    id: "kepler-turing",
    leftNodeId: "kepler",
    rightNodeId: "turing",
    ka: { title: "კეპლერი ↔ ალან ტურინგი (AI)", leftName: "იოჰანეს კეპლერი (XVII ს.)", rightName: "ალან ტურინგი (XX ს.)", eraGap: "330 წელი" },
    en: { title: "Kepler ↔ Alan Turing (AI Era)", leftName: "Johannes Kepler (17th c.)", rightName: "Alan Turing (20th c.)", eraGap: "330 Years" },
    rounds: [
      {
        id: "math",
        questionKa: "სამყარო გამოთვლადია?",
        questionEn: "Is the universe mathematical?",
        leftReplyKa: "„სამყარო გეომეტრიული ჰარმონიითაა შექმნილი — პლანეტებიც კი მათემატიკურ მუსიკას ასრულებენ.“",
        leftReplyEn: "'The cosmos is written in geometric harmony—even planets trace mathematical music.'",
        rightReplyKa: "„დიახ — და ბუნების კანონების გამოთვლის ძალამ მიგვიყვანა უნივერსალურ გამომთვლელ მანქანამდე.“",
        rightReplyEn: "'Yes—and formalizing computation led us to the universal computing machine.'",
        synthesisKa: "მათემატიკური წესრიგის რწმენამ ააშენა როგორც ასტრონომია, ისე თანამედროვე კომპიუტერული მეცნიერება.",
        synthesisEn: "Trust in mathematical intelligibility built both astronomy and modern computing.",
      },
      {
        id: "mind",
        questionKa: "შეუძლია თუ არა მანქანას ადამიანივით სიყვარული?",
        questionEn: "Can a machine love or wonder like a person?",
        leftReplyKa: "„გამოთვლა ინსტრუმენტია, მაგრამ გაოცება, მადლიერება და სიყვარული ცოცხალი სულის თვისებაა.“",
        leftReplyEn: "'Calculation is an instrument, but wonder, gratitude, and love belong to a living soul.'",
        rightReplyKa: "„მანქანას შეუძლია რთული ამოცანების ამოხსნა, მაგრამ ადამიანური სინდისისა და ღირებულებების არჩევანი მაინც ჩვენზეა.“",
        rightReplyEn: "'Machines can solve formidable problems, yet moral judgment and human values remain our responsibility.'",
        synthesisKa: "AI ეპოქაში ადამიანის უნიკალურობა არის სინდისი, თანაგრძნობა და თავისუფალი არჩევანი.",
        synthesisEn: "In the AI era, humanity's irreplaceable core is conscience, compassion, and free choice.",
      },
      {
        id: "future",
        questionKa: "რას უნდა ემსახუროს ტექნოლოგია?",
        questionEn: "What should technology serve?",
        leftReplyKa: "„სიმართლის ძიებასა და ადამიანის გაოცებას სამყაროს სილამაზის წინაშე.“",
        leftReplyEn: "'The pursuit of truth and deepening human wonder before creation.'",
        rightReplyKa: "„რუტინული შრომის შემსუბუქებას, რათა ადამიანებს მეტი დრო დარჩეთ შემოქმედებისა და ფიქრისთვის.“",
        rightReplyEn: "'Relieving mechanical drudgery so people have more freedom for creativity and thought.'",
        synthesisKa: "ტექნოლოგია მაშინ არის წარმატებული, როცა ადამიანს უფრო ადამიანურს ხდის.",
        synthesisEn: "Technology succeeds when it makes human life more humane.",
      },
    ],
  },
];

/** 1. Thinker Duel Simulator — Interactive Cross-Epoch Dialogue */
export function ThinkerDuelSimulator() {
  const { lang, selectNode, setLens } = useAtlas();
  const [duelIdx, setDuelIdx] = useState(0);
  const [roundIdx, setRoundIdx] = useState(0);

  const duel = THINKER_DUELS[duelIdx] ?? THINKER_DUELS[0];
  const round = duel.rounds[roundIdx] ?? duel.rounds[0];

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "ორი ეპოქის დიალოგი · ინტერაქტიული სიმულატორი"
            : "Cross-Epoch Dialogue · Interactive Simulator"}
        </div>
        <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "მოაზროვნეთა დუელი: დასვი კითხვა" : "Thinker Duel: Ask Two Eras the Same Question"}
        </h2>
      </div>

      {/* 5 Duel Pair Pills */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {THINKER_DUELS.map((d, idx) => (
          <button
            key={d.id}
            type="button"
            onClick={() => {
              setDuelIdx(idx);
              setRoundIdx(0);
            }}
            className={`tactile-press cursor-pointer rounded-[5px] border px-2.5 py-1.5 text-[11.5px] ${
              idx === duelIdx
                ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-hover)]"
            }`}
          >
            {d[lang].title}
          </button>
        ))}
      </div>

      {/* 3 Question Buttons */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <span className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--text-muted)]">
          {lang === "ka" ? "აირჩიე კითხვა:" : "Ask:"}
        </span>
        {duel.rounds.map((r, idx) => (
          <button
            key={r.id}
            type="button"
            onClick={() => setRoundIdx(idx)}
            className={`tactile-press cursor-pointer rounded-[5px] border px-3 py-1.5 text-[12px] ${
              idx === roundIdx
                ? "border-[var(--accent)] bg-[var(--bg-elevated)] font-semibold text-[var(--text-primary)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {idx + 1}. {lang === "ka" ? r.questionKa : r.questionEn}
          </button>
        ))}
      </div>

      {/* Side-by-Side Replies */}
      <div
        key={`${duel.id}-${round.id}`}
        className="editorial-enter mt-4 space-y-3"
      >
        <div className="grid gap-3 md:grid-cols-2">
          <article className="flex flex-col justify-between rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
            <div>
              <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                {duel[lang].leftName}
              </div>
              <p className="font-serif-ed mt-2 text-[14.5px] leading-[1.68] text-[var(--text-primary)]">
                {lang === "ka" ? round.leftReplyKa : round.leftReplyEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(duel.leftNodeId);
              }}
              className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
            >
              {lang === "ka" ? "ატლასში →" : "Open in Atlas →"}
            </button>
          </article>

          <article className="flex flex-col justify-between rounded-[6px] border border-[var(--accent)]/40 bg-[var(--bg-canvas)] p-4">
            <div>
              <div className="font-mono-num text-[10.5px] font-semibold text-[var(--accent-bright)]">
                {duel[lang].rightName}
              </div>
              <p className="font-serif-ed mt-2 text-[14.5px] leading-[1.68] text-[var(--text-primary)]">
                {lang === "ka" ? round.rightReplyKa : round.rightReplyEn}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setLens("atlas");
                selectNode(duel.rightNodeId);
              }}
              className="mt-3 self-start cursor-pointer font-mono-num text-[10.5px] text-[var(--text-muted)] hover:text-[var(--accent-bright)]"
            >
              {lang === "ka" ? "ატლასში →" : "Open in Atlas →"}
            </button>
          </article>
        </div>

        <div className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)]/60 p-3.5">
          <span className="font-mono-num text-[10px] uppercase tracking-[0.12em] text-[var(--accent-bright)]">
            {lang === "ka" ? `სინთეზი (${duel.ka.eraGap}): ` : `Synthesis (${duel.en.eraGap}): `}
          </span>
          <span className="text-[13px] text-[var(--text-primary)]">
            {lang === "ka" ? round.synthesisKa : round.synthesisEn}
          </span>
        </div>
      </div>
    </section>
  );
}

const CURATED_COMPARE_PAIRS: Array<{ a: string; b: string; ka: string; en: string }> = [
  { a: "rustaveli", b: "dante", ka: "რუსთაველი ↔ დანტე", en: "Rustaveli ↔ Dante" },
  { a: "job", b: "kierkegaard", ka: "იობი ↔ კირკეგორი", en: "Job ↔ Kierkegaard" },
  { a: "gen-1", b: "john-1", ka: "დაბადება ↔ იოანე 1:1", en: "Genesis ↔ John 1:1" },
  { a: "plato", b: "augustine", ka: "პლატონი ↔ ავგუსტინე", en: "Plato ↔ Augustine" },
  { a: "basil-great", b: "pascal", ka: "ბასილი დიდი ↔ პასკალი", en: "St. Basil ↔ Pascal" },
];

/** Compute shortest undirected BFS path between any 2 of the 94 Atlas nodes */
function findShortestBridge(startId: string, endId: string): string[] | null {
  if (startId === endId) return [startId];
  const adj = new Map<string, string[]>();
  for (const e of KNOWLEDGE_GRAPH.edges) {
    if (!adj.has(e.source)) adj.set(e.source, []);
    if (!adj.has(e.target)) adj.set(e.target, []);
    adj.get(e.source)!.push(e.target);
    adj.get(e.target)!.push(e.source);
  }
  const queue: string[][] = [[startId]];
  const visited = new Set<string>([startId]);
  while (queue.length > 0) {
    const path = queue.shift()!;
    const last = path[path.length - 1];
    for (const next of adj.get(last) ?? []) {
      if (next === endId) return [...path, next];
      if (!visited.has(next)) {
        visited.add(next);
        queue.push([...path, next]);
      }
    }
  }
  return null;
}

/** 2. Side-by-Side 94-Node Comparator with Shortest BFS Bridge */
export function NodeSideBySideComparator() {
  const { lang, selectNode, setLens } = useAtlas();
  const [nodeAId, setNodeAId] = useState<string>("rustaveli");
  const [nodeBId, setNodeBId] = useState<string>("dante");

  const nodeA = NODE_BY_ID[nodeAId] ?? KNOWLEDGE_GRAPH.nodes[0];
  const nodeB = NODE_BY_ID[nodeBId] ?? KNOWLEDGE_GRAPH.nodes[1];

  const comparison = useMemo(() => {
    const yearGap = Math.abs(nodeA.yearNum - nodeB.yearNum);
    const bridge = findShortestBridge(nodeA.id, nodeB.id);

    const neighborsA = new Set<string>();
    const neighborsB = new Set<string>();
    for (const e of KNOWLEDGE_GRAPH.edges) {
      if (e.source === nodeA.id) neighborsA.add(e.target);
      if (e.target === nodeA.id) neighborsA.add(e.source);
      if (e.source === nodeB.id) neighborsB.add(e.target);
      if (e.target === nodeB.id) neighborsB.add(e.source);
    }
    const shared = Array.from(neighborsA).filter((id) => neighborsB.has(id));
    return { yearGap, bridge, shared };
  }, [nodeA, nodeB]);

  return (
    <section className="rounded-[8px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 md:p-6">
      <div className="border-b border-[var(--border-hairline)] pb-4">
        <div className="font-mono-num text-[10.5px] uppercase tracking-[0.14em] text-[var(--accent-bright)]">
          {lang === "ka"
            ? "94 კვანძის შედარება · გრაფის უმოკლესი ხიდი (BFS)"
            : "94-Node Comparator · Shortest Knowledge Graph Bridge"}
        </div>
        <h2 className="font-display mt-1 text-[22px] font-semibold tracking-[-0.02em] text-[var(--text-primary)]">
          {lang === "ka" ? "შეადარე ნებისმიერი ორი მოაზროვნე ან წიგნი" : "Compare Any Two Thinkers or Texts Side-by-Side"}
        </h2>
      </div>

      {/* Curated Quick Pairs */}
      <div className="mt-3.5 flex flex-wrap gap-1.5">
        {CURATED_COMPARE_PAIRS.map((p) => (
          <button
            key={`${p.a}-${p.b}`}
            type="button"
            onClick={() => {
              setNodeAId(p.a);
              setNodeBId(p.b);
            }}
            className={`tactile-press cursor-pointer rounded-[5px] border px-2.5 py-1 text-[11.5px] ${
              nodeAId === p.a && nodeBId === p.b
                ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--text-primary)]"
                : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            }`}
          >
            {p[lang]}
          </button>
        ))}
      </div>

      {/* Two Dropdowns */}
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <select
          value={nodeAId}
          onChange={(e) => setNodeAId(e.target.value)}
          className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
        >
          {KNOWLEDGE_GRAPH.nodes.map((n) => (
            <option key={n.id} value={n.id}>
              {n[lang].name} ({n.year})
            </option>
          ))}
        </select>

        <select
          value={nodeBId}
          onChange={(e) => setNodeBId(e.target.value)}
          className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-3 py-2 text-[13px] text-[var(--text-primary)] outline-none focus:border-[var(--accent)]"
        >
          {KNOWLEDGE_GRAPH.nodes.map((n) => (
            <option key={n.id} value={n.id}>
              {n[lang].name} ({n.year})
            </option>
          ))}
        </select>
      </div>

      {/* Shortest Bridge Ribbon */}
      <div className="mt-4 rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 font-mono-num text-[10.5px]">
          <span className="text-[var(--accent-bright)]">
            {lang === "ka"
              ? `დროითი მანძილი: ${comparison.yearGap} წელი`
              : `Time Span: ${comparison.yearGap} years`}
          </span>
          <span className="text-[var(--text-muted)]">
            {lang === "ka"
              ? `საერთო კავშირები: ${comparison.shared.length}`
              : `Shared Connections: ${comparison.shared.length}`}
          </span>
        </div>

        {comparison.bridge && (
          <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
            <span className="font-mono-num text-[10px] uppercase text-[var(--text-muted)]">
              {lang === "ka" ? "იდეური ხიდი:" : "Shortest Path:"}
            </span>
            {comparison.bridge.map((nid, idx) => {
              const n = NODE_BY_ID[nid];
              if (!n) return null;
              return (
                <React.Fragment key={nid}>
                  <button
                    type="button"
                    onClick={() => {
                      setLens("atlas");
                      selectNode(nid);
                    }}
                    className="tactile-press cursor-pointer rounded-[4px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-0.5 text-[11.5px] font-medium text-[var(--text-primary)] hover:border-[var(--accent)]"
                  >
                    {n[lang].shortName}
                  </button>
                  {idx < comparison.bridge!.length - 1 && (
                    <span className="font-mono-num text-[11px] text-[var(--accent-bright)]">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}
      </div>

      {/* Side-by-Side Summaries */}
      <div className="mt-3.5 grid gap-3 md:grid-cols-2">
        {[nodeA, nodeB].map((n) => (
          <article
            key={n.id}
            className="rounded-[6px] border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4"
          >
            <div className="font-mono-num text-[10px] text-[var(--accent-bright)]">
              {n.year} · {n.geo[lang]}
            </div>
            <h3 className="font-display mt-1 text-[18px] font-semibold text-[var(--text-primary)]">
              {n[lang].name}
            </h3>
            <p className="mt-1.5 text-[13px] leading-[1.62] text-[var(--text-secondary)]">
              {n[lang].essence}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
