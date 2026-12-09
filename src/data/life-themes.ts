import type { LifeTheme } from "@/domain/types";

export const LIFE_THEMES: LifeTheme[] = [
  { id: "all", ka: "თემა: ყველა", en: "Theme: All", nodes: [] },
  {
    id: "burnout",
    ka: "მარტოობა და გადაწვა",
    en: "Loneliness & Burnout",
    nodes: ["job", "ecclesiastes", "ps-110", "evagrius", "augustine", "pascal", "kierkegaard", "dostoevsky", "simone-weil"],
  },
  {
    id: "freedom",
    ka: "თავისუფლება და ღირსება",
    en: "Freedom & Human Dignity",
    nodes: ["gen-1", "exodus", "leviticus-jubilee", "amos", "isa-53", "matthew-sermon", "paul-athens", "gregory-nyssa", "chrysostom", "augustine", "maximus", "dostoevsky"],
  },
  {
    id: "logos",
    ka: "აზრი, ლოგოსი და მეცნიერება",
    en: "Meaning, Logos & Science",
    nodes: ["gen-1", "proverbs", "heraclitus", "plato", "aristotle", "wisdom-solomon", "philo", "john-1", "basil-great", "maximus", "petritsi", "aquinas", "kepler", "pascal", "cantor", "lemaitre"],
  },
  {
    id: "silence",
    ka: "საიდუმლო და სიჩუმე",
    en: "Mystery & Silence",
    nodes: ["job", "song-of-songs", "paul-athens", "gregory-nyssa", "evagrius", "dionysius", "palamas", "hildegard", "pascal", "tarkovsky"],
  },
  {
    id: "georgia",
    ka: "ქართული კულტურული ხიდი",
    en: "The Georgian Bridge",
    nodes: ["septuagint", "st-nino", "gregory-nyssa", "dionysius", "maximus", "giorgi-mtatsmindeli", "ephrem-mtsire", "petritsi", "rustaveli"],
  },
];
