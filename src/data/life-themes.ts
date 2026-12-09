import type { LifeTheme } from "@/domain/types";

export const LIFE_THEMES: LifeTheme[] = [
  { id: "all", ka: "თემა / ლინზა: ყველა", en: "Theme / Lens: All", nodes: [] },
  {
    id: "burnout",
    ka: "თემა · მარტოობა და გადაწვა",
    en: "Theme · Loneliness & Burnout",
    nodes: ["job", "ecclesiastes", "ps-110", "evagrius", "augustine", "pascal", "kierkegaard", "dostoevsky", "simone-weil"],
  },
  {
    id: "freedom",
    ka: "თემა · თავისუფლება და ღირსება",
    en: "Theme · Freedom & Human Dignity",
    nodes: ["gen-1", "exodus", "leviticus-jubilee", "amos", "isa-53", "matthew-sermon", "paul-athens", "gregory-nyssa", "chrysostom", "augustine", "maximus", "dostoevsky"],
  },
  {
    id: "logos",
    ka: "თემა · აზრი, ლოგოსი და მეცნიერება",
    en: "Theme · Meaning, Logos & Science",
    nodes: ["gen-1", "proverbs", "heraclitus", "plato", "aristotle", "wisdom-solomon", "philo", "john-1", "basil-great", "maximus", "petritsi", "aquinas", "kepler", "pascal", "cantor", "lemaitre"],
  },
  {
    id: "silence",
    ka: "თემა · საიდუმლო და სიჩუმე",
    en: "Theme · Mystery & Silence",
    nodes: ["job", "song-of-songs", "paul-athens", "gregory-nyssa", "evagrius", "dionysius", "palamas", "hildegard", "pascal", "tarkovsky"],
  },
  {
    id: "georgia",
    ka: "ხიდი · ქართული სკოლა (სინა · ათონი · გელათი)",
    en: "Bridge · Georgian School (Sinai · Athos · Gelati)",
    nodes: ["septuagint", "st-nino", "grigol-khandzteli", "ioane-zosime", "giorgi-mtatsmindeli", "ephrem-mtsire", "arsen-ikaltoeli", "petritsi", "rustaveli", "dionysius", "maximus"],
  },
  // #7 Speaker Graph — Old Testament passages explicitly quoted by Jesus
  {
    id: "speaker-jesus",
    ka: "მთქმელი · იესოს ციტირებული ძვ. აღთქმა",
    en: "Speaker · Old Testament Quoted by Jesus",
    nodes: ["gen-1", "exodus", "deuteronomy", "ps-110", "isa-53", "daniel", "jonah", "malachi", "matthew-sermon", "john-1"],
  },
  // #5 Symbol Trace — Light across 3,500 years
  {
    id: "trace-light",
    ka: "სიმბოლოს Trace · ნათელი (3,500 წ.)",
    en: "Symbol Trace · Light Across 3,500 Years",
    nodes: ["gen-1", "exodus", "ps-110", "isa-53", "wisdom-solomon", "plato", "john-1", "dionysius", "palamas", "dante", "tarkovsky"],
  },
  // #19 Literary Genre Filters
  {
    id: "genre-wisdom",
    ka: "ჟანრი · პოეზია და სიბრძნის ლიტერატურა",
    en: "Genre · Poetry & Wisdom Literature",
    nodes: ["job", "ps-110", "proverbs", "ecclesiastes", "song-of-songs", "wisdom-solomon", "hildegard", "dante", "rustaveli"],
  },
  {
    id: "genre-prophets",
    ka: "ჟანრი · წინასწარმეტყველები vs იმპერიები",
    en: "Genre · Prophets Against Empires",
    nodes: ["amos", "isa-53", "jeremiah", "ezekiel", "daniel", "jonah", "malachi", "chrysostom", "simone-weil"],
  },
];
