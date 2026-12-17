import { EXPANSION_ARTWORKS } from "./nodes-expansion";

export interface NodeArtworkPlate {
  src: string;
  objectPosition?: string;
  titleKa: string;
  titleEn: string;
  creditKa: string;
  creditEn: string;
}

const CREATION_OF_ADAM: NodeArtworkPlate = {
  src: "/plates/creation-of-adam.jpg",
  objectPosition: "center 35%",
  titleKa: "ადამის შექმნა (მიქელანჯელო, 1512)",
  titleEn: "The Creation of Adam (Michelangelo, 1512)",
  creditKa: "სიქსტეს კაპელა · Public Domain",
  creditEn: "Sistine Chapel · Public Domain",
};

const SCHOOL_OF_ATHENS: NodeArtworkPlate = {
  src: "/plates/school-of-athens.jpg",
  objectPosition: "center 32%",
  titleKa: "ათენის სკოლა (რაფაელი, 1509–1511)",
  titleEn: "The School of Athens (Raphael, 1509–1511)",
  creditKa: "ვატიკანის მუზეუმები · Public Domain",
  creditEn: "Vatican Museums · Public Domain",
};

const SOCRATES_BUST: NodeArtworkPlate = {
  src: "/plates/socrates-bust.jpg",
  objectPosition: "center 34%",
  titleKa: "სოკრატეს მარმარილოს ბიუსტი (ანტიკური ასლი)",
  titleEn: "Marble Bust of Socrates (Roman copy)",
  creditKa: "ლუვრი · Public Domain",
  creditEn: "Louvre Museum · Public Domain",
};

const ARISTOTLE_BUST: NodeArtworkPlate = {
  src: "/plates/aristotle-bust.jpg",
  objectPosition: "center 20%",
  titleKa: "არისტოტელეს ბიუსტი (ლისიპეს მიხედვით)",
  titleEn: "Bust of Aristotle (after Lysippos)",
  creditKa: "პალაცო ალტემპსი, რომი · Public Domain",
  creditEn: "Palazzo Altemps, Rome · Public Domain",
};

const CICERO_BUST: NodeArtworkPlate = {
  src: "/plates/cicero-bust.jpg",
  objectPosition: "center 20%",
  titleKa: "მარკუს ტულიუს ციცერონი (I ს. ბიუსტი)",
  titleEn: "Marcus Tullius Cicero (1st c. Bust)",
  creditKa: "კაპიტოლიუმის მუზეუმი · Public Domain",
  creditEn: "Capitoline Museums · Public Domain",
};

const SERMON_MOUNT: NodeArtworkPlate = {
  src: "/plates/sermon-mount.jpg",
  objectPosition: "center 28%",
  titleKa: "მთაზე ქადაგება (კარლ ბლოხი, 1877)",
  titleEn: "The Sermon on the Mount (Carl Bloch, 1877)",
  creditKa: "ფრედერიკსბორგის მუზეუმი · Public Domain",
  creditEn: "Frederiksborg Museum · Public Domain",
};

const SOWER_PAINTING: NodeArtworkPlate = {
  src: "/plates/sower-painting.jpg",
  objectPosition: "center 30%",
  titleKa: "მთესველი (ჟან-ფრანსუა მილე, 1850)",
  titleEn: "The Sower (Jean-François Millet, 1850)",
  creditKa: "ბოსტონის მუზეუმი · Public Domain",
  creditEn: "Museum of Fine Arts, Boston · Public Domain",
};

const KINTSVISI_ANGEL: NodeArtworkPlate = {
  src: "/plates/kintsvisi-archangel.jpg",
  objectPosition: "center 24%",
  titleKa: "ყინწვისის მთავარანგელოზი (XIII ს.)",
  titleEn: "Archangel of Kintsvisi (13th c.)",
  creditKa: "ყინწვისის მონასტერი · Public Domain",
  creditEn: "Kintsvisi Monastery, Georgia · Public Domain",
};

const ST_NINO_ICON: NodeArtworkPlate = {
  src: "/plates/st-nino-icon.jpg",
  objectPosition: "center 22%",
  titleKa: "წმინდა ნინო — ქართლის განმანათლებელი",
  titleEn: "Saint Nino — Enlightener of Georgia",
  creditKa: "ქართული საკრალური ხელოვნება · Public Domain",
  creditEn: "Georgian Sacred Art · Public Domain",
};

const RUSTAVELI_FRESCO: NodeArtworkPlate = {
  src: "/plates/rustaveli-fresco.jpg",
  objectPosition: "center 24%",
  titleKa: "შოთა რუსთაველი — იერუსალიმის ჯვრის მონასტრის ფრესკა",
  titleEn: "Shota Rustaveli — Fresco at Monastery of the Cross, Jerusalem",
  creditKa: "იერუსალიმი · Public Domain",
  creditEn: "Jerusalem · Public Domain",
};

const SVETITSKHOVELI: NodeArtworkPlate = {
  src: "/plates/svetitskhoveli.jpg",
  objectPosition: "center 40%",
  titleKa: "სვეტიცხოვლის საკათედრო ტაძარი (XI ს.)",
  titleEn: "Svetitskhoveli Cathedral, Mtskheta (11th c.)",
  creditKa: "მცხეთა, UNESCO · Public Domain",
  creditEn: "Mtskheta, Georgia · UNESCO",
};

const GELATI_MONASTERY: NodeArtworkPlate = {
  src: "/plates/gelati-monastery.jpg",
  objectPosition: "center 40%",
  titleKa: "გელათის მონასტერი და აკადემია (1106 წ.)",
  titleEn: "Gelati Monastery & Academy (1106 AD)",
  creditKa: "ქუთაისი, UNESCO · Public Domain",
  creditEn: "Kutaisi, Georgia · UNESCO",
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

const HAGIA_SOPHIA: NodeArtworkPlate = {
  src: "/plates/hagia-sophia.jpg",
  objectPosition: "center 42%",
  titleKa: "აია-სოფია — წმინდა სიბრძნის ტაძარი (537 წ.)",
  titleEn: "Hagia Sophia — Holy Wisdom (537 AD)",
  creditKa: "კონსტანტინოპოლი · Public Domain",
  creditEn: "Constantinople · Public Domain",
};

const RUBLEV_TRINITY: NodeArtworkPlate = {
  src: "/plates/rublev-trinity.jpg",
  objectPosition: "center 26%",
  titleKa: "წმინდა სამება — ანდრეი რუბლიოვი (XV ს.)",
  titleEn: "The Holy Trinity — Andrei Rublev (15th c.)",
  creditKa: "აღმოსავლური ხატწერა · Public Domain",
  creditEn: "Eastern Iconography · Public Domain",
};

const BASIL_ICON: NodeArtworkPlate = {
  src: "/plates/basil-icon.jpg",
  objectPosition: "center 22%",
  titleKa: "წმინდა ბასილი დიდი (ბიზანტიური ხატი)",
  titleEn: "Saint Basil the Great (Byzantine Icon)",
  creditKa: "საკრალური არქივი · Public Domain",
  creditEn: "Sacred Archive · Public Domain",
};

const CHRYSOSTOM_ICON: NodeArtworkPlate = {
  src: "/plates/chrysostom-icon.jpg",
  objectPosition: "center 22%",
  titleKa: "წმინდა იოანე ოქროპირი (მოზაიკა / ხატი)",
  titleEn: "Saint John Chrysostom (Byzantine Mosaic/Icon)",
  creditKa: "კონსტანტინოპოლის ტრადიცია · Public Domain",
  creditEn: "Constantinople Tradition · Public Domain",
};

const DAMASCUS_ICON: NodeArtworkPlate = {
  src: "/plates/damascus-icon.jpg",
  objectPosition: "center 22%",
  titleKa: "წმინდა იოანე დამასკელი (ხატი)",
  titleEn: "Saint John of Damascus (Icon)",
  creditKa: "აღმოსავლური ტრადიცია · Public Domain",
  creditEn: "Eastern Tradition · Public Domain",
};

const PALAMAS_ICON: NodeArtworkPlate = {
  src: "/plates/palamas-icon.jpg",
  objectPosition: "center 22%",
  titleKa: "წმინდა გრიგოლ პალამა (XIV ს. ხატი)",
  titleEn: "Saint Gregory Palamas (14th c. Icon)",
  creditKa: "ათონის მთა · Public Domain",
  creditEn: "Mount Athos · Public Domain",
};

const HILDEGARD_MINIATURE: NodeArtworkPlate = {
  src: "/plates/hildegard-miniature.jpg",
  objectPosition: "center 24%",
  titleKa: "ჰილდეგარდ ბინგენელი — Scivias მინიატურა (XII ს.)",
  titleEn: "Hildegard of Bingen — Scivias Manuscript (12th c.)",
  creditKa: "შუა საუკუნეების ხელნაწერი · Public Domain",
  creditEn: "Medieval Illuminated Manuscript · Public Domain",
};

const REMBRANDT_PRODIGAL: NodeArtworkPlate = {
  src: "/plates/rembrandt-prodigal.jpg",
  objectPosition: "center 28%",
  titleKa: "უძღები შვილის დაბრუნება (რემბრანდტი, 1669)",
  titleEn: "Return of the Prodigal Son (Rembrandt, 1669)",
  creditKa: "ერმიტაჟი · Public Domain",
  creditEn: "Hermitage Museum · Public Domain",
};

const AUGUSTINE_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/augustine-portrait.jpg",
  objectPosition: "center 22%",
  titleKa: "წმინდა ავგუსტინე (სანდრო ბოტიჩელი, 1480)",
  titleEn: "Saint Augustine in His Study (Botticelli, 1480)",
  creditKa: "ფლორენცია · Public Domain",
  creditEn: "Florence · Public Domain",
};

const AQUINAS_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/aquinas-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "თომა აქვინელი (კარლო კრიველი, 1476)",
  titleEn: "Saint Thomas Aquinas (Carlo Crivelli, 1476)",
  creditKa: "ლონდონის ეროვნული გალერეა · Public Domain",
  creditEn: "National Gallery, London · Public Domain",
};

const DANTE_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/dante-portrait.jpg",
  objectPosition: "center 22%",
  titleKa: "დანტე ალიგიერი (სანდრო ბოტიჩელი, 1495)",
  titleEn: "Dante Alighieri (Sandro Botticelli, 1495)",
  creditKa: "რენესანსის პორტრეტი · Public Domain",
  creditEn: "Renaissance Portrait · Public Domain",
};

const KEPLER_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/kepler-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "იოჰანეს კეპლერი (XVII ს. პორტრეტი)",
  titleEn: "Johannes Kepler (17th c. Portrait)",
  creditKa: "სტრასბურგის კოლექცია · Public Domain",
  creditEn: "Strasbourg Collection · Public Domain",
};

const PASCAL_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/pascal-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "ბლეზ პასკალის პორტრეტი (XVII ს.)",
  titleEn: "Portrait of Blaise Pascal (17th c.)",
  creditKa: "ფრანსუა კენელი (სკოლა) · Public Domain",
  creditEn: "After François Quesnel · Public Domain",
};

const BACH_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/bach-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "იოჰან სებასტიან ბახი (ე. გ. ჰაუსმანი, 1746)",
  titleEn: "Johann Sebastian Bach (E. G. Haussmann, 1746)",
  creditKa: "ლაიფციგის მუზეუმი · Public Domain",
  creditEn: "Bach Archive Leipzig · Public Domain",
};

const KIERKEGAARD_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/kierkegaard-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "სიორენ კირკეგორი (ნ. ქ. კირკეგორი, 1840)",
  titleEn: "Søren Kierkegaard (N. C. Kierkegaard, 1840)",
  creditKa: "კოპენჰაგენი · Public Domain",
  creditEn: "Copenhagen · Public Domain",
};

const MENDEL_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/mendel-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "გრეგორ მენდელი (XIX ს. ფოტოპორტრეტი)",
  titleEn: "Gregor Mendel (19th c. Photograph)",
  creditKa: "ბრნოს მონასტრის არქივი · Public Domain",
  creditEn: "Brno Abbey Archive · Public Domain",
};

const DOSTOEVSKY_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/dostoevsky-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "ფიოდორ დოსტოევსკი (ვასილი პეროვი, 1872)",
  titleEn: "Fyodor Dostoevsky (Vasily Perov, 1872)",
  creditKa: "ტრეტიაკოვის გალერეა · Public Domain",
  creditEn: "Tretyakov Gallery · Public Domain",
};

const NIETZSCHE_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/nietzsche-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "ფრიდრიხ ნიცშე (XIX ს. ფოტოპორტრეტი)",
  titleEn: "Friedrich Nietzsche (19th c. Photograph)",
  creditKa: "ვაიმარის არქივი · Public Domain",
  creditEn: "Weimar Archive · Public Domain",
};

const CANTOR_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/cantor-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "გეორგ კანტორი — უსასრულობის მათემატიკოსი",
  titleEn: "Georg Cantor — Mathematician of Infinity",
  creditKa: "ჰალეს უნივერსიტეტი · Public Domain",
  creditEn: "University of Halle · Public Domain",
};

const LEMAITRE_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/lemaitre-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "ჟორჟ ლემეტრი — დიდი აფეთქების ავტორი",
  titleEn: "Georges Lemaître — Author of the Big Bang Theory",
  creditKa: "ლიუვენის არქივი · Public Domain",
  creditEn: "Louvain Archive · Public Domain",
};

const SIMONE_WEIL_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/simone-weil-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "სიმონა ვეილი (1909–1943)",
  titleEn: "Simone Weil (1909–1943)",
  creditKa: "საარქივო პორტრეტი · Public Domain",
  creditEn: "Archival Portrait · Public Domain",
};

const ARENDT_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/arendt-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "ჰანა არენდტი (1906–1975)",
  titleEn: "Hannah Arendt (1906–1975)",
  creditKa: "საარქივო ფოტო · Public Domain",
  creditEn: "Archival Photograph · Public Domain",
};

const HEIDEGGER_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/heidegger-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "მარტინ ჰაიდეგერი (1889–1976)",
  titleEn: "Martin Heidegger (1889–1976)",
  creditKa: "ფრაიბურგის არქივი · Public Domain",
  creditEn: "Freiburg Archive · Public Domain",
};

const TARKOVSKY_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/tarkovsky-portrait.jpg",
  objectPosition: "center 18%",
  titleKa: "ანდრეი ტარკოვსკი (1932–1986)",
  titleEn: "Andrei Tarkovsky (1932–1986)",
  creditKa: "კინოარქივი · Public Domain",
  creditEn: "Cinema Archive · Public Domain",
};

const TURING_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/turing-portrait.jpg",
  objectPosition: "center 20%",
  titleKa: "ალან ტიურინგი (1951 წ. ფოტოპორტრეტი)",
  titleEn: "Alan Turing (1951 Photograph)",
  creditKa: "სამეფო საზოგადოების არქივი · Public Domain",
  creditEn: "Royal Society Archive · Public Domain",
};

const JERUSALEM_CROSS: NodeArtworkPlate = {
  src: "/plates/jerusalem-cross.jpg",
  objectPosition: "center 38%",
  titleKa: "იერუსალიმის ჯვრის ქართული მონასტერი",
  titleEn: "Georgian Monastery of the Cross, Jerusalem",
  creditKa: "იერუსალიმი · Public Domain",
  creditEn: "Jerusalem · Public Domain",
};

const SULKHAN_SABA_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/sulkhan-saba.jpg",
  objectPosition: "center 20%",
  titleKa: "სულხან-საბა ორბელიანი (1658–1725)",
  titleEn: "Sulkhan-Saba Orbeliani (1658–1725)",
  creditKa: "ქართული საარქივო პორტრეტი · Public Domain",
  creditEn: "Georgian Archival Portrait · Public Domain",
};

const ILIA_PORTRAIT: NodeArtworkPlate = {
  src: "/plates/ilia-chavchavadze.jpg",
  objectPosition: "center 18%",
  titleKa: "ილია ჭავჭავაძე (1837–1907)",
  titleEn: "Ilia Chavchavadze (1837–1907)",
  creditKa: "XIX ს. საარქივო ფოტოპორტრეტი · Public Domain",
  creditEn: "19th c. Archival Photograph · Public Domain",
};

const SINAI_MONASTERY: NodeArtworkPlate = {
  src: "/plates/sinai-monastery.jpg",
  objectPosition: "center 40%",
  titleKa: "სინას მთის წმ. ეკატერინეს მონასტერი",
  titleEn: "St. Catherine's Monastery, Mount Sinai",
  creditKa: "სინას მთა · Public Domain",
  creditEn: "Mount Sinai · Public Domain",
};

export const NODE_ARTWORKS: Record<string, NodeArtworkPlate> = {
  // Exact Historical Portraits, Busts & Icons
  socrates: SOCRATES_BUST,
  plato: SCHOOL_OF_ATHENS,
  aristotle: ARISTOTLE_BUST,
  cicero: CICERO_BUST,
  heraclitus: SCHOOL_OF_ATHENS,
  stoics: SCHOOL_OF_ATHENS,
  philo: SCHOOL_OF_ATHENS,
  plotinus: SCHOOL_OF_ATHENS,
  proclus: SCHOOL_OF_ATHENS,

  // Old Testament & Second Temple
  "gen-1": CREATION_OF_ADAM,
  exodus: SINAI_PALIMPSEST,
  "leviticus-jubilee": SINAI_PALIMPSEST,
  deuteronomy: SINAI_PALIMPSEST,
  "ps-110": GELATI_GOSPELS,
  proverbs: SINAI_PALIMPSEST,
  job: REMBRANDT_PRODIGAL,
  ecclesiastes: SINAI_PALIMPSEST,
  "song-of-songs": KINTSVISI_ANGEL,
  amos: SINAI_PALIMPSEST,
  "isa-53": SINAI_PALIMPSEST,
  jeremiah: SINAI_PALIMPSEST,
  ezekiel: RUBLEV_TRINITY,
  daniel: SINAI_PALIMPSEST,
  jonah: SINAI_PALIMPSEST,
  malachi: SINAI_PALIMPSEST,
  septuagint: SINAI_PALIMPSEST,
  sirach: SINAI_PALIMPSEST,
  qumran: SINAI_PALIMPSEST,
  "maccabees-1": SINAI_PALIMPSEST,
  "wisdom-solomon": HAGIA_SOPHIA,

  // New Testament Gospels & Parables
  "john-1": GELATI_GOSPELS,
  "matthew-sermon": SERMON_MOUNT,
  mark: SOWER_PAINTING,
  luke: REMBRANDT_PRODIGAL,
  "paul-athens": SCHOOL_OF_ATHENS,
  "corinthians-13": REMBRANDT_PRODIGAL,
  "first-john": RUBLEV_TRINITY,
  romans: SERMON_MOUNT,
  "philippians-2": KINTSVISI_ANGEL,
  james: SOWER_PAINTING,
  hebrews: GELATI_GOSPELS,
  revelation: RUBLEV_TRINITY,

  // Church Fathers & Eastern Architecture
  "justin-martyr": SCHOOL_OF_ATHENS,
  irenaeus: HAGIA_SOPHIA,
  "clement-alexandria": SCHOOL_OF_ATHENS,
  tertullian: AUGUSTINE_PORTRAIT,
  origen: SINAI_PALIMPSEST,
  "nicaea-325": RUBLEV_TRINITY,
  athanasius: RUBLEV_TRINITY,
  "basil-great": BASIL_ICON,
  "st-macrina": BASIL_ICON,
  "gregory-nazianzus": BASIL_ICON,
  "gregory-nyssa": BASIL_ICON,
  evagrius: KINTSVISI_ANGEL,
  chrysostom: CHRYSOSTOM_ICON,
  augustine: AUGUSTINE_PORTRAIT,
  "chalcedon-451": HAGIA_SOPHIA,
  dionysius: HAGIA_SOPHIA,
  maximus: HAGIA_SOPHIA,
  "john-damascus": DAMASCUS_ICON,
  palamas: PALAMAS_ICON,

  // Georgian Heritage & Academies
  "st-nino": ST_NINO_ICON,
  "grigol-khandzteli": SVETITSKHOVELI,
  "ioane-zosime": SINAI_PALIMPSEST,
  "giorgi-mtatsmindeli": GELATI_GOSPELS,
  "ephrem-mtsire": GELATI_GOSPELS,
  petritsi: GELATI_MONASTERY,
  "arsen-ikaltoeli": GELATI_MONASTERY,
  rustaveli: RUSTAVELI_FRESCO,
  "peter-iberian": JERUSALEM_CROSS,
  "sulkhan-saba": SULKHAN_SABA_PORTRAIT,
  "ilia-chavchavadze": ILIA_PORTRAIT,
  "grigol-peradze": SINAI_MONASTERY,

  // Medieval & Modern Philosophy, Science, Art
  hildegard: HILDEGARD_MINIATURE,
  aquinas: AQUINAS_PORTRAIT,
  dante: DANTE_PORTRAIT,
  kepler: KEPLER_PORTRAIT,
  pascal: PASCAL_PORTRAIT,
  bach: BACH_PORTRAIT,
  kierkegaard: KIERKEGAARD_PORTRAIT,
  mendel: MENDEL_PORTRAIT,
  dostoevsky: DOSTOEVSKY_PORTRAIT,
  nietzsche: NIETZSCHE_PORTRAIT,
  cantor: CANTOR_PORTRAIT,
  lemaitre: LEMAITRE_PORTRAIT,
  "simone-weil": SIMONE_WEIL_PORTRAIT,
  tarkovsky: TARKOVSKY_PORTRAIT,
  heidegger: HEIDEGGER_PORTRAIT,
  arendt: ARENDT_PORTRAIT,
  levinas: REMBRANDT_PRODIGAL,
  mamardashvili: SOCRATES_BUST,
  baudrillard: TURING_PORTRAIT,
  ricoeur: PASCAL_PORTRAIT,
  turing: TURING_PORTRAIT,
  ...EXPANSION_ARTWORKS,
};
