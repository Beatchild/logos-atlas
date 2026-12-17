export interface NotationStage {
  id: string;
  century: string;
  relatedNodeId: string;
  ka: {
    name: string;
    origin: string;
    howItWorks: string;
    significance: string;
  };
  en: {
    name: string;
    origin: string;
    howItWorks: string;
    significance: string;
  };
}

export interface SilenceExhibitionRoom {
  roomNumber: string;
  era: string;
  image: string;
  relatedNodeId: string;
  ka: {
    title: string;
    subtitle: string;
    curatorNote: string;
    quote: string;
  };
  en: {
    title: string;
    subtitle: string;
    curatorNote: string;
    quote: string;
  };
}

export const MUSIC_NOTATION_STAGES: NotationStage[] = [
  {
    id: "georgian-neumes",
    century: "X ს. (978–988 წწ.)",
    relatedNodeId: "grigol-khandzteli",
    ka: {
      name: "ძველი ქართული ნევმები (მიქაელ მოდრეკილის იადგარი)",
      origin: "შატბერდი · ტაო-კლარჯეთი",
      howItWorks: "ტექსტის ზემოთ და ქვემოთ დაწერილი წერტილებისა და რკალების უნიკალური სისტემა, რომელიც ხმის აწევას, დაწევასა და პოლიფონიურ მოძრაობას აფიქსირებს.",
      significance: "მსოფლიო მუსიკის ისტორიაში ერთ-ერთი უძველესი დამოუკიდებელი სანოტო დამწერლობა.",
    },
    en: {
      name: "Old Georgian Neumes (Mikael Modrekili's Iadgari)",
      origin: "Shatberdi · Tao-Klarjeti",
      howItWorks: "Unique dots and curved signs placed above and below Georgian text indicating pitch contour, phrasing, and polyphonic voice movement.",
      significance: "One of the oldest independent musical notation systems in world history.",
    },
  },
  {
    id: "byzantine-neumes",
    century: "X–XII სს.",
    relatedNodeId: "john-damascus",
    ka: {
      name: "ბიზანტიური ნევმები და ოქტოიხოსი (რვა ხმა)",
      origin: "კონსტანტინოპოლი · ათონი · დამასკო",
      howItWorks: "წმ. იოანე დამასკელის მიერ სისტემატიზებული 8 კილო (ხმა), სადაც ნიშნები ზუსტ ინტერვალურ ნაბიჯებს აღნიშნავს იზონის ფონზე.",
      significance: "გააერთიანა მთელი აღმოსავლეთ ხმელთაშუაზღვისპირეთის ლიტურგიული მუსიკა.",
    },
    en: {
      name: "Byzantine Neumes & the Octoechos (8 Modes)",
      origin: "Constantinople · Mount Athos · Damascus",
      howItWorks: "Systematized by St. John of Damascus into eight melodic modes over a sustained harmonic drone (Ison).",
      significance: "Unified liturgical chant across the Eastern Mediterranean.",
    },
  },
  {
    id: "guido-staff",
    century: "XI ს. (~1025 წ.)",
    relatedNodeId: "hildegard",
    ka: {
      name: "გვიდო არეცოელის 4-ხაზიანი სანოტო სისტემა",
      origin: "იტალია (არეცოს მონასტერი)",
      howItWorks: "ბენედიქტელმა ბერმა შემოიღო ჰორიზონტალური ხაზები და მარცვლები (Ut/Do, Re, Mi, Fa, Sol, La) — პირველად გახდა შესაძლებელი უცნობი მელოდიის ფურცლიდან წაკითხვა.",
      significance: "თანამედროვე მსოფლიო სანოტო დამწერლობის პირდაპირი წინაპარი.",
    },
    en: {
      name: "Guido of Arezzo's 4-Line Musical Staff",
      origin: "Arezzo Abbey, Italy",
      howItWorks: "Benedictine monk who invented staff lines and solfège (Do-Re-Mi), allowing musicians to sight-read unfamiliar music for the first time.",
      significance: "Direct foundation of modern international music notation.",
    },
  },
  {
    id: "modern-polyphony",
    century: "XVII–XXI სს.",
    relatedNodeId: "bach",
    ka: {
      name: "5-ხაზიანი პარტიტურა და ქართული პოლიფონიის ჩაწერა",
      origin: "ბახი → ფილიმონ ქორიძე და წმ. ექვთიმე კერესელიძე",
      howItWorks: "XIX–XX საუკუნეებში წმ. ექვთიმე კერესელიძემ და ფილიმონ ქორიძემ 5,500-ზე მეტი უნიკალური ქართული საგალობელი 5-ხაზიან ნოტებზე გადაიტანეს და დაღუპვისგან იხსნეს.",
      significance: "2001 წელს UNESCO-მ ქართული პოლიფონია კაცობრიობის არამატერიალურ შედევრად აღიარა.",
    },
    en: {
      name: "5-Line Polyphonic Score & Preserving Georgian Chant",
      origin: "Bach → Philimon Koridze & St. Ekvtime Kereselidze",
      howItWorks: "In the late 19th–20th centuries, St. Ekvtime Kereselidze transcribed over 5,500 endangered Georgian chants onto 5-line notation, saving them for future generations.",
      significance: "Recognized by UNESCO in 2001 as a Masterpiece of Intangible Cultural Heritage.",
    },
  },
];

export const SILENCE_EXHIBITION_ROOMS: SilenceExhibitionRoom[] = [
  {
    roomNumber: "01",
    era: "~860 ძვ.წ.",
    image: "/plates/sinai-monastery.jpg",
    relatedNodeId: "isa-53",
    ka: {
      title: "დარბაზი I · „ნაზი სიოს სიჩუმე“",
      subtitle: "ელია წინასწარმეტყველი ხორების მთაზე (3 მეფ. 19:12)",
      curatorNote: "ქარიშხალში, მიწისძვრასა და ცეცხლში ღმერთი არ იყო — იგი ნაზი, მშვიდი სიოს სიჩუმეში გამოჩნდა. ძალადობრივი ხმაური სიმართლეს ვერასდროს ფარავს.",
      quote: "„და ცეცხლის შემდეგ იყო ხმა ნაზი სიოსი.“",
    },
    en: {
      title: "Room I · 'The Sound of Sheer Silence'",
      subtitle: "Prophet Elijah on Mount Horeb (1 Kings 19:12)",
      curatorNote: "God was not in the hurricane, earthquake, or fire — but in a gentle whisper of silence.",
      quote: "'And after the fire, a still small voice.'",
    },
  },
  {
    roomNumber: "02",
    era: "IV–VI სს.",
    image: "/plates/bolnisi-sioni.jpg",
    relatedNodeId: "evagrius",
    ka: {
      title: "დარბაზი II · ეგვიპტისა და დავით გარეჯის უდაბნო",
      subtitle: "ევაგრე პონტოელი და წმ. დავით გარეჯელი",
      curatorNote: "უდაბნოს მამები სიჩუმეში იმიტომ კი არ მიდიოდნენ, რომ ადამიანები სძულდათ — არამედ იმიტომ, რომ შინაგანი ხმაურისგან გათავისუფლებულიყვნენ და სუფთა გულით შეეყვარებინათ სამყარო.",
      quote: "„სიჩუმე მომავალი საუკუნის ენაა.“ (წმ. ისააკ ასური)",
    },
    en: {
      title: "Room II · Deserts of Egypt & David Gareja",
      subtitle: "Evagrius Ponticus & St. David of Gareja",
      curatorNote: "Desert monks sought silence not to flee humanity, but to quiet inner noise so they could love clearly.",
      quote: "'Silence is the language of the age to come.' (St. Isaac the Syrian)",
    },
  },
  {
    roomNumber: "03",
    era: "V–XIV სს.",
    image: "/plates/palamas-icon.jpg",
    relatedNodeId: "palamas",
    ka: {
      title: "დარბაზი III · აპოფატიკა და ისიქაზმი",
      subtitle: "ფსევდო-დიონისე და წმ. გრიგოლ პალამა",
      curatorNote: "სადაც ადამიანური სიტყვები და ფორმულები მთავრდება, იქ იწყება მდუმარე განცვიფრება — „ისიქია“ (შინაგანი სიწყნარე).",
      quote: "„სიტყვა გვაჩვენებს გზას, სიჩუმე კი გვაშვებინებს სახლში.“",
    },
    en: {
      title: "Room III · Apophatic Wonder & Hesychia",
      subtitle: "Pseudo-Dionysius & St. Gregory Palamas",
      curatorNote: "Where human labels reach their edge, reverent silence opens into living presence.",
      quote: "Words point the way; stillness lets us enter.",
    },
  },
  {
    roomNumber: "04",
    era: "XX ს.",
    image: "/plates/tarkovsky-portrait.jpg",
    relatedNodeId: "tarkovsky",
    ka: {
      title: "დარბაზი IV · წმინდა ყურადღება და კინოს პოეზია",
      subtitle: "სიმონა ვეილი და ანდრეი ტარკოვსკი",
      curatorNote: "ხმაურიან XX–XXI საუკუნეში სიმონა ვეილიმ სიჩუმეს „ყურადღება“ უწოდა, ანდრეი ტარკოვსკიმ კი კამერით გვაჩვენა, როგორ საუბრობს წყალი, წვიმა და პაუზა.",
      quote: "„ხელოვნება არის ლოცვა, რომელიც ადამიანს სიჩუმეს უბრუნებს.“",
    },
    en: {
      title: "Room IV · Pure Attention & Poetic Cinema",
      subtitle: "Simone Weil & Andrei Tarkovsky",
      curatorNote: "In a noisy modern century, Simone Weil named silence 'attention,' and Tarkovsky turned rain, light, and long pauses into visual prayer.",
      quote: "Art restores our capacity to listen in stillness.",
    },
  },
];
