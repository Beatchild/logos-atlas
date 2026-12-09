export interface CuratedJourney {
  id: string;
  nodes: string[];
  ka: { title: string; subtitle: string };
  en: { title: string; subtitle: string };
}

export const CURATED_JOURNEYS: CuratedJourney[] = [
  {
    id: "georgian-arc",
    nodes: ["st-nino", "grigol-khandzteli", "giorgi-mtatsmindeli", "petritsi", "rustaveli", "mamardashvili"],
    ka: {
      title: "ქართული ინტელექტუალური ხაზი",
      subtitle: "წმ. ნინო → ხანძთელი → ათონი → პეტრიწი → რუსთაველი → მამარდაშვილი",
    },
    en: {
      title: "The Georgian Intellectual Arc",
      subtitle: "St. Nino → Khandzta → Athos → Petritsi → Rustaveli → Mamardashvili",
    },
  },
  {
    id: "icon-to-simulacrum",
    nodes: ["gen-1", "john-damascus", "tarkovsky", "baudrillard"],
    ka: {
      title: "ხატიდან სიმულაკრამდე",
      subtitle: "დაბადება 1 → იოანე დამასკელი → ტარკოვსკი → ჟან ბოდრიარი",
    },
    en: {
      title: "From Icon to Simulacrum",
      subtitle: "Genesis 1 → John of Damascus → Tarkovsky → Jean Baudrillard",
    },
  },
  {
    id: "suffering-freedom",
    nodes: ["job", "kierkegaard", "dostoevsky", "levinas"],
    ka: {
      title: "ტანჯვა, თავისუფლება და სინდისი",
      subtitle: "იობი → კირკეგორი → დოსტოევსკი → ემანუელ ლევინასი",
    },
    en: {
      title: "Suffering, Freedom & Conscience",
      subtitle: "Book of Job → Kierkegaard → Dostoevsky → Emmanuel Levinas",
    },
  },
  {
    id: "logos-science",
    nodes: ["heraclitus", "john-1", "basil-great", "kepler", "lemaitre"],
    ka: {
      title: "ლოგოსიდან დიდ აფეთქებამდე",
      subtitle: "ჰერაკლიტე → იოანე 1 → ბასილი დიდი → კეპლერი → ჟორჟ ლემეტრი",
    },
    en: {
      title: "From Logos to the Big Bang",
      subtitle: "Heraclitus → John 1 → Basil the Great → Kepler → Georges Lemaître",
    },
  },
];
