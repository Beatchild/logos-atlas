export interface NodeArtworkPlate {
  src: string;
  objectPosition?: string;
  titleKa: string;
  titleEn: string;
  creditKa: string;
  creditEn: string;
}

const SCHOOL_OF_ATHENS: NodeArtworkPlate = {
  src: "/plates/school-of-athens.jpg",
  objectPosition: "center 32%",
  titleKa: "ათენის სკოლა (რაფაელი, 1509–1511)",
  titleEn: "The School of Athens (Raphael, 1509–1511)",
  creditKa: "ვატიკანის მუზეუმები · Public Domain",
  creditEn: "Vatican Museums · Public Domain",
};

const KINTSVISI_ANGEL: NodeArtworkPlate = {
  src: "/plates/kintsvisi-archangel.jpg",
  objectPosition: "center 24%",
  titleKa: "ყინწვისის მთავარანგელოზი (XIII ს.)",
  titleEn: "Archangel of Kintsvisi (13th c.)",
  creditKa: "ყინწვისის მონასტერი, საქართველო · Public Domain",
  creditEn: "Kintsvisi Monastery, Georgia · Public Domain",
};

const GELATI_GOSPELS: NodeArtworkPlate = {
  src: "/plates/gelati-gospels.jpg",
  objectPosition: "center 30%",
  titleKa: "გელათის ოთხთავი — მინიატურა (XII ს.)",
  titleEn: "Gelati Gospels Illuminated Leaf (12th c.)",
  creditKa: "ხელნაწერთა ეროვნული ცენტრი · Public Domain",
  creditEn: "Georgian National Center of Manuscripts · Public Domain",
};

const SINAI_PALIMPSEST: NodeArtworkPlate = {
  src: "/plates/georgian-palimpsest.jpg",
  objectPosition: "center 35%",
  titleKa: "ქართული ხანმეტი პალიმფსესტი (V–VII სს.)",
  titleEn: "Georgian Khanmeti Palimpsest (5th–7th c.)",
  creditKa: "სინასა და იერუსალიმის კოლექცია · Public Domain",
  creditEn: "Sinai & Jerusalem Collection · Public Domain",
};

const PASCAL_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/pascal-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "ბლეზ პასკალის პორტრეტი (XVII ს.)",
  titleEn: "Portrait of Blaise Pascal (17th c.)",
  creditKa: "ფრანსუა კენელი (სკოლა) · Public Domain",
  creditEn: "After François Quesnel · Public Domain",
};

const DOSTOEVSKY_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/dostoevsky-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "ფიოდორ დოსტოევსკი (ვასილი პეროვი, 1872)",
  titleEn: "Fyodor Dostoevsky (Vasily Perov, 1872)",
  creditKa: "ტრეტიაკოვის გალერეა · Public Domain",
  creditEn: "Tretyakov Gallery · Public Domain",
};

const BACH_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/bach-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "იოჰან სებასტიან ბახი (ე. გ. ჰაუსმანი, 1746)",
  titleEn: "Johann Sebastian Bach (E. G. Haussmann, 1746)",
  creditKa: "ლაიფციგის მუზეუმი · Public Domain",
  creditEn: "Bach Archive Leipzig · Public Domain",
};

export const NODE_ARTWORKS: Record<string, NodeArtworkPlate> = {
  pascal: PASCAL_PORTRAIT,
  dostoevsky: DOSTOEVSKY_PORTRAIT,
  bach: BACH_PORTRAIT,
  plato: SCHOOL_OF_ATHENS,
  aristotle: SCHOOL_OF_ATHENS,
  socrates: SCHOOL_OF_ATHENS,
  heraclitus: SCHOOL_OF_ATHENS,
  stoics: SCHOOL_OF_ATHENS,
  plotinus: SCHOOL_OF_ATHENS,
  proclus: SCHOOL_OF_ATHENS,
  "st-nino": KINTSVISI_ANGEL,
  "john-damascus": KINTSVISI_ANGEL,
  "gregory-nyssa": KINTSVISI_ANGEL,
  "basil-great": KINTSVISI_ANGEL,
  "john-1": GELATI_GOSPELS,
  "matt-sermon": GELATI_GOSPELS,
  "giorgi-mtatsmindeli": GELATI_GOSPELS,
  petritsi: GELATI_GOSPELS,
  rustaveli: GELATI_GOSPELS,
  "gen-1": SINAI_PALIMPSEST,
  "ps-110": SINAI_PALIMPSEST,
  "isa-53": SINAI_PALIMPSEST,
  "job-38": SINAI_PALIMPSEST,
  "exod-3": SINAI_PALIMPSEST,
  septuagint: SINAI_PALIMPSEST,
  "dead-sea": SINAI_PALIMPSEST,
};
